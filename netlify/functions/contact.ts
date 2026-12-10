// Simple in-memory rate limiting
// In production, use Netlify's KV or Redis for distributed rate limiting
const rateLimit = new Map<string, { count: number; resetTime: number }>();

const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 5; // Max 5 requests per minute per IP

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimit.get(ip);

  if (!record || now > record.resetTime) {
    rateLimit.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  record.count++;
  return true;
}

// Sanitize input to prevent XSS attacks
function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '') // Remove < and >
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers like onclick=
    .trim()
    .substring(0, 500); // Limit length to 500 characters
}

// Validate email format
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export async function handler(event: any, context: any) {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  };

  // Handle OPTIONS request for CORS
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: corsHeaders,
      body: '',
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    // Get client IP
    const ip = event.headers['x-forwarded-for']?.split(',')[0] || 
              event.headers['x-real-ip'] || 
              event.headers['client-ip'] ||
              'unknown';

    // Rate limiting
    if (!checkRateLimit(ip)) {
      return {
        statusCode: 429,
        headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Retry-After': '60' },
        body: JSON.stringify({ error: 'Too many requests. Please try again later.' }),
      };
    }

    // Check request size limit
    const contentLength = event.headers['content-length'];
    if (contentLength && parseInt(contentLength) > 10000) {
      return {
        statusCode: 413,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Request too large' }),
      };
    }

    const body = JSON.parse(event.body);
    const { fullName, email, subject, projectType, budget, message, website } = body;

    // Honeypot field check - if filled, it's a bot
    if (website) {
      console.log('Bot detected via honeypot field');
      return {
        statusCode: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: 'Message sent successfully' }),
      };
    }

    // Validate required fields
    if (!fullName || !email || !subject || !message) {
      return {
        statusCode: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Missing required fields' }),
      };
    }

    // Sanitize inputs
    const sanitizedFullName = sanitizeInput(fullName);
    const sanitizedEmail = sanitizeInput(email);
    const sanitizedSubject = sanitizeInput(subject);
    const sanitizedMessage = sanitizeInput(message);
    const sanitizedProjectType = projectType ? sanitizeInput(projectType) : '';
    const sanitizedBudget = budget ? sanitizeInput(budget) : '';

    // Validate email format
    if (!isValidEmail(sanitizedEmail)) {
      return {
        statusCode: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Invalid email address' }),
      };
    }

    // Additional validation
    if (sanitizedFullName.length < 2 || sanitizedFullName.length > 100) {
      return {
        statusCode: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Name must be between 2 and 100 characters' }),
      };
    }

    if (sanitizedSubject.length < 5 || sanitizedSubject.length > 200) {
      return {
        statusCode: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Subject must be between 5 and 200 characters' }),
      };
    }

    if (sanitizedMessage.length < 20 || sanitizedMessage.length > 2000) {
      return {
        statusCode: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Message must be between 20 and 2000 characters' }),
      };
    }

    // Email service configuration
    const emailService = process.env.EMAIL_SERVICE || 'resend';
    
    if (emailService === 'resend') {
      const resendApiKey = process.env.RESEND_API_KEY;
      if (!resendApiKey) {
        throw new Error('RESEND_API_KEY not configured');
      }

      const emailData = {
        from: process.env.EMAIL_FROM || 'noreply@yourdomain.com',
        to: process.env.EMAIL_TO || 'sayednezamuddinhashimi@gmail.com',
        subject: `Portfolio Contact: ${sanitizedSubject}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${sanitizedFullName}</p>
          <p><strong>Email:</strong> ${sanitizedEmail}</p>
          <p><strong>Subject:</strong> ${sanitizedSubject}</p>
          ${sanitizedProjectType ? `<p><strong>Project Type:</strong> ${sanitizedProjectType}</p>` : ''}
          ${sanitizedBudget ? `<p><strong>Budget:</strong> ${sanitizedBudget}</p>` : ''}
          <h3>Message:</h3>
          <p>${sanitizedMessage}</p>
          <hr>
          <p><small>IP: ${ip}</small></p>
        `,
      };

      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to send email via Resend');
      }
    } else if (emailService === 'sendgrid') {
      const sendgridApiKey = process.env.SENDGRID_API_KEY;
      if (!sendgridApiKey) {
        throw new Error('SENDGRID_API_KEY not configured');
      }

      const emailData = {
        personalizations: [
          {
            to: [{ email: process.env.EMAIL_TO || 'sayednezamuddinhashimi@gmail.com' }],
          },
        ],
        from: { email: process.env.EMAIL_FROM || 'noreply@yourdomain.com' },
        subject: `Portfolio Contact: ${sanitizedSubject}`,
        content: [
          {
            type: 'text/html',
            value: `
              <h2>New Contact Form Submission</h2>
              <p><strong>Name:</strong> ${sanitizedFullName}</p>
              <p><strong>Email:</strong> ${sanitizedEmail}</p>
              <p><strong>Subject:</strong> ${sanitizedSubject}</p>
              ${sanitizedProjectType ? `<p><strong>Project Type:</strong> ${sanitizedProjectType}</p>` : ''}
              ${sanitizedBudget ? `<p><strong>Budget:</strong> ${sanitizedBudget}</p>` : ''}
              <h3>Message:</h3>
              <p>${sanitizedMessage}</p>
              <hr>
              <p><small>IP: ${ip}</small></p>
            `,
          },
        ],
      };

      const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${sendgridApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailData),
      });

      if (!response.ok) {
        throw new Error('Failed to send email via SendGrid');
      }
    }

    return {
      statusCode: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Email sent successfully' }),
    };

  } catch (error) {
    console.error('Contact form error:', error);
    return {
      statusCode: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: error instanceof Error ? error.message : 'Failed to send message' }),
    };
  }
}
