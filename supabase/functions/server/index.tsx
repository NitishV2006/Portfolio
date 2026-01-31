import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2.39.3";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Middleware
app.use("*", cors({
  origin: "*",
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization"],
}));

app.use("*", logger(console.log));

// Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// Portfolio Analytics Routes
app.post("/make-server-e4b4d3e9/analytics/visit", async (c) => {
  try {
    const body = await c.req.json();
    const { page, userAgent, timestamp } = body;

    // Store visit data
    const visitId = `visit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    await kv.set(visitId, {
      page: page || 'home',
      userAgent: userAgent || 'unknown',
      timestamp: timestamp || new Date().toISOString(),
      type: 'page_visit'
    });

    // Update total visit counter
    const totalVisits = await kv.get('total_visits') || { count: 0 };
    await kv.set('total_visits', { count: totalVisits.count + 1 });

    // Update page-specific counter
    const pageKey = `visits_${page || 'home'}`;
    const pageVisits = await kv.get(pageKey) || { count: 0 };
    await kv.set(pageKey, { count: pageVisits.count + 1 });

    return c.json({ 
      success: true, 
      message: 'Visit tracked successfully',
      totalVisits: totalVisits.count + 1
    });
  } catch (error) {
    console.log('Error tracking visit:', error);
    return c.json({ success: false, error: 'Failed to track visit' }, 500);
  }
});

// Email sending function
async function sendEmail(to: string, subject: string, html: string, replyTo?: string) {
  const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
  
  if (!RESEND_API_KEY) {
    console.log('RESEND_API_KEY not found, skipping email send');
    return { success: false, error: 'Email service not configured' };
  }

  try {
    // Use Resend's verified domain for sending
    const emailPayload = {
      from: 'Nitish Portfolio <onboarding@resend.dev>',
      to: [to],
      subject: subject,
      html: html,
      ...(replyTo && { reply_to: [replyTo] }) // Add reply-to if provided
    };

    console.log('Sending email with payload:', {
      from: emailPayload.from,
      to: emailPayload.to,
      subject: emailPayload.subject,
      hasReplyTo: !!replyTo
    });

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailPayload),
    });

    const data = await response.json();
    
    if (!response.ok) {
      console.error('Resend API Error Response:', {
        status: response.status,
        statusText: response.statusText,
        data: data
      });
      throw new Error(data.message || `Failed to send email: ${response.status} - ${response.statusText}`);
    }

    console.log('Email sent successfully:', data);
    return { success: true, data };
  } catch (error) {
    console.error('Email sending error details:', {
      message: error.message,
      stack: error.stack,
      apiKey: RESEND_API_KEY ? 'Present' : 'Missing'
    });
    return { success: false, error: error.message };
  }
}

// Contact Form Routes
app.post("/make-server-e4b4d3e9/contact/submit", async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, message, heroName, mission } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return c.json({ 
        success: false, 
        error: 'Name, email, and message are required' 
      }, 400);
    }

    // Store contact submission
    const contactId = `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const contactData = {
      id: contactId,
      name,
      email,
      message,
      heroName: heroName || 'Unknown Hero',
      mission: mission || 'General Inquiry',
      timestamp: new Date().toISOString(),
      status: 'new',
      type: 'contact_form'
    };

    await kv.set(contactId, contactData);

    // Update contact counter
    const totalContacts = await kv.get('total_contacts') || { count: 0 };
    await kv.set('total_contacts', { count: totalContacts.count + 1 });

    // Send email notification to Nitish
    const emailSubject = `🦸‍♂️ New Hero Mission Brief from ${name}`;
    const emailHtml = `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%); color: #ffffff;">
          <div style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); border: 3px solid #dc143c; border-radius: 10px; padding: 30px; position: relative;">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #ffd700; font-family: Arial, sans-serif; text-transform: uppercase; margin: 0; font-size: 24px; text-shadow: 0 0 10px #ffd700;">
                ⚡ NEW HERO MISSION BRIEF ⚡
              </h1>
              <div style="width: 100px; height: 4px; background: linear-gradient(to right, #dc143c, #ffd700, #1976d2); margin: 15px auto; border-radius: 2px;"></div>
            </div>

            <div style="background: rgba(255, 215, 0, 0.1); border: 1px solid rgba(255, 215, 0, 0.3); border-radius: 8px; padding: 20px; margin-bottom: 25px;">
              <h2 style="color: #dc143c; margin-top: 0; font-size: 18px;">AGENT INFORMATION</h2>
              <p style="margin: 5px 0; color: #ffffff;"><strong style="color: #ffd700;">Hero Name:</strong> ${heroName || name}</p>
              <p style="margin: 5px 0; color: #ffffff;"><strong style="color: #ffd700;">Communication Frequency:</strong> ${email}</p>
              <p style="margin: 5px 0; color: #ffffff;"><strong style="color: #ffd700;">Mission Type:</strong> ${mission || 'General Inquiry'}</p>
              <p style="margin: 5px 0; color: #ffffff;"><strong style="color: #ffd700;">Transmission Time:</strong> ${new Date().toLocaleString()}</p>
            </div>

            <div style="background: rgba(25, 118, 210, 0.1); border: 1px solid rgba(25, 118, 210, 0.3); border-radius: 8px; padding: 20px; margin-bottom: 25px;">
              <h2 style="color: #1976d2; margin-top: 0; font-size: 18px;">MISSION DETAILS</h2>
              <div style="background: rgba(0, 0, 0, 0.3); padding: 15px; border-radius: 5px; border-left: 4px solid #ffd700;">
                <p style="margin: 0; line-height: 1.6; white-space: pre-wrap; color: #ffffff;">${message}</p>
              </div>
            </div>

            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #a8b2d1; font-size: 14px; margin: 0;">
                🛡️ Secure transmission received by superhero-grade protocols<br>
                📧 Reply directly to this email to respond to ${name}
              </p>
            </div>
          </div>

          <div style="text-align: center; margin-top: 20px; color: #666;">
            <p style="font-size: 12px; margin: 0;">
              Sent from your Marvel-themed Portfolio at ${new Date().toLocaleString()}
            </p>
          </div>
        </body>
      </html>
    `;

    // Send email to Nitish with reply-to set to the contact's email
    const emailResult = await sendEmail('nitishvellanki@gmail.com', emailSubject, emailHtml, email);
    
    if (emailResult.success) {
      console.log(`✅ Email sent successfully for contact from ${name} (${email}) - Email ID:`, emailResult.data?.id);
    } else {
      console.error(`❌ Failed to send email for contact from ${name}:`, emailResult.error);
    }

    console.log(`📝 New contact form submission from ${name} (${email}): ${message.substring(0, 100)}...`);

    // Always return success for form submission, regardless of email status
    return c.json({ 
      success: true, 
      message: emailResult.success 
        ? 'Mission brief transmitted successfully! Your message has been securely delivered to Hero Command. Nitish will respond within 24 hours.'
        : 'Mission brief received successfully! Your message has been stored securely. Nitish will respond within 24 hours.',
      contactId,
      emailSent: emailResult.success,
      ...(emailResult.success && { emailId: emailResult.data?.id })
    });
  } catch (error) {
    console.log('Error submitting contact form:', error);
    return c.json({ success: false, error: 'Failed to submit contact form' }, 500);
  }
});

// Resume Download Tracking
app.post("/make-server-e4b4d3e9/resume/download", async (c) => {
  try {
    const body = await c.req.json();
    const { userAgent, timestamp } = body;

    // Track resume download
    const downloadId = `download_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    await kv.set(downloadId, {
      userAgent: userAgent || 'unknown',
      timestamp: timestamp || new Date().toISOString(),
      type: 'resume_download'
    });

    // Update download counter
    const totalDownloads = await kv.get('resume_downloads') || { count: 0 };
    await kv.set('resume_downloads', { count: totalDownloads.count + 1 });

    return c.json({ 
      success: true, 
      message: 'Resume download tracked',
      totalDownloads: totalDownloads.count + 1
    });
  } catch (error) {
    console.log('Error tracking resume download:', error);
    return c.json({ success: false, error: 'Failed to track download' }, 500);
  }
});

// Skills Interaction Tracking
app.post("/make-server-e4b4d3e9/skills/interact", async (c) => {
  try {
    const body = await c.req.json();
    const { skillName, action, timestamp } = body;

    // Track skill interaction
    const interactionId = `skill_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    await kv.set(interactionId, {
      skillName: skillName || 'unknown',
      action: action || 'view', // view, hover, click
      timestamp: timestamp || new Date().toISOString(),
      type: 'skill_interaction'
    });

    // Update skill-specific counter
    const skillKey = `skill_${skillName?.toLowerCase().replace(/\s+/g, '_') || 'unknown'}`;
    const skillInteractions = await kv.get(skillKey) || { count: 0, interactions: [] };
    await kv.set(skillKey, { 
      count: skillInteractions.count + 1,
      interactions: [...(skillInteractions.interactions || []), action].slice(-10) // Keep last 10
    });

    return c.json({ 
      success: true, 
      message: 'Skill interaction tracked'
    });
  } catch (error) {
    console.log('Error tracking skill interaction:', error);
    return c.json({ success: false, error: 'Failed to track interaction' }, 500);
  }
});

// Analytics Dashboard (Admin)
app.get("/make-server-e4b4d3e9/analytics/dashboard", async (c) => {
  try {
    // Get various analytics data
    const totalVisits = await kv.get('total_visits') || { count: 0 };
    const totalContacts = await kv.get('total_contacts') || { count: 0 };
    const resumeDownloads = await kv.get('resume_downloads') || { count: 0 };

    // Get recent visits
    const recentVisitsKeys = await kv.getByPrefix('visit_');
    const recentVisits = recentVisitsKeys.slice(-10); // Last 10 visits

    // Get recent contacts
    const recentContactsKeys = await kv.getByPrefix('contact_');
    const recentContacts = recentContactsKeys.slice(-5); // Last 5 contacts

    const analytics = {
      overview: {
        totalVisits: totalVisits.count,
        totalContacts: totalContacts.count,
        resumeDownloads: resumeDownloads.count,
      },
      recentActivity: {
        visits: recentVisits,
        contacts: recentContacts.map(contact => ({
          ...contact,
          email: contact.email.replace(/(.{3}).*(@.*)/, '$1***$2'), // Mask email for privacy
        }))
      }
    };

    return c.json({ success: true, data: analytics });
  } catch (error) {
    console.log('Error fetching analytics:', error);
    return c.json({ success: false, error: 'Failed to fetch analytics' }, 500);
  }
});

// Health check
app.get("/make-server-e4b4d3e9/health", (c) => {
  return c.json({ 
    status: "OK", 
    service: "Nitish Portfolio Backend",
    timestamp: new Date().toISOString()
  });
});

// Test email configuration
app.get("/make-server-e4b4d3e9/test-email", async (c) => {
  const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
  
  return c.json({
    emailConfigured: !!RESEND_API_KEY,
    apiKeyLength: RESEND_API_KEY ? RESEND_API_KEY.length : 0,
    timestamp: new Date().toISOString(),
    message: RESEND_API_KEY ? "Email service is configured" : "RESEND_API_KEY not found"
  });
});

// Default route
app.get("/make-server-e4b4d3e9/", (c) => {
  return c.json({ 
    message: "🦸‍♂️ Nitish Portfolio API - The Hero's Backend is Online!",
    endpoints: [
      "POST /analytics/visit - Track page visits",
      "POST /contact/submit - Submit contact form & send email notification",
      "POST /resume/download - Track resume downloads",
      "POST /skills/interact - Track skill interactions",
      "GET /analytics/dashboard - View analytics",
      "GET /health - Health check",
      "GET /test-email - Test email configuration"
    ]
  });
});

Deno.serve(app.fetch);