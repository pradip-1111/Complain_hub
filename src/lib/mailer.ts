import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || '');

const isEmailConfigured = () => {
    return !!(process.env.RESEND_API_KEY && process.env.ADMIN_EMAIL);
};

export const sendNewComplaintEmail = async (complaint: any) => {
    const adminEmail = process.env.ADMIN_EMAIL;
    if (!adminEmail || !isEmailConfigured()) {
        console.warn('Skipping email notification: RESEND_API_KEY or ADMIN_EMAIL missing');
        return;
    }

    try {
        await resend.emails.send({
            from: 'ComplaintHub <onboarding@resend.dev>', // Resend default domain for testing
            to: adminEmail,
            subject: `New Complaint: ${complaint.title}`,
            html: `
        <div style="font-family: sans-serif; color: #333; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
          <h2 style="color: #6366f1;">New Complaint Submitted</h2>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
          <p><strong>Title:</strong> ${complaint.title}</p>
          <p><strong>Category:</strong> ${complaint.category}</p>
          <p><strong>Priority:</strong> <span style="color: ${complaint.priority === 'High' ? '#ef4444' : complaint.priority === 'Medium' ? '#f59e0b' : '#22c55e'}; font-weight: bold;">${complaint.priority}</span></p>
          <p><strong>Description:</strong></p>
          <div style="background: #f9fafb; padding: 15px; border-radius: 5px;">${complaint.description}</div>
          <p style="font-size: 0.8rem; color: #999; margin-top: 20px;">Submitted on ${new Date(complaint.dateSubmitted).toLocaleString()}</p>
        </div>
      `,
        });
        console.log('Resend: New complaint email sent');
    } catch (error) {
        console.error('Resend: Error sending email:', error);
    }
};

export const sendStatusUpdateEmail = async (complaint: any) => {
    const adminEmail = process.env.ADMIN_EMAIL;
    if (!adminEmail || !isEmailConfigured()) {
        console.warn('Skipping email notification: RESEND_API_KEY or ADMIN_EMAIL missing');
        return;
    }

    try {
        await resend.emails.send({
            from: 'ComplaintHub <onboarding@resend.dev>',
            to: adminEmail,
            subject: `Status Update: ${complaint.title}`,
            html: `
        <div style="font-family: sans-serif; color: #333; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
          <h2 style="color: #6366f1;">Complaint Status Updated</h2>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
          <p><strong>Title:</strong> ${complaint.title}</p>
          <p><strong>New Status:</strong> <span style="color: #6366f1; font-weight: bold;">${complaint.status}</span></p>
          <p><strong>Date Updated:</strong> ${new Date().toLocaleString()}</p>
          <p style="font-size: 0.8rem; color: #999; margin-top: 20px;">Automated notification from ComplaintHub.</p>
        </div>
      `,
        });
        console.log('Resend: Status update email sent');
    } catch (error) {
        console.error('Resend: Error sending status update email:', error);
    }
};
