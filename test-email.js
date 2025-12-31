const path = require('path');
const dotenv = require('dotenv');

// Load env vars explicitly from .env.local
const result = dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

if (result.error) {
    console.error('Error loading .env.local:', result.error);
    process.exit(1);
}

const { Resend } = require('resend');

const key = process.env.RESEND_API_KEY;
const email = process.env.ADMIN_EMAIL;

console.log('Checking keys...');
if (!key) {
    console.error('Missing RESEND_API_KEY');
    process.exit(1);
} else {
    console.log('RESEND_API_KEY is found');
}

if (!email) {
    console.error('Missing ADMIN_EMAIL');
    process.exit(1);
} else {
    console.log('ADMIN_EMAIL is found:', email);
}

const resend = new Resend(key);

(async () => {
    try {
        console.log('Attempting to send email...');
        const data = await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: email,
            subject: 'Configuration Test',
            html: '<p>Your Resend API key and Admin Email are working!</p>'
        });

        if (data.error) {
            console.error('Failed to send email:', data.error);
        } else {
            console.log('Email sent successfully:', data);
        }
    } catch (err) {
        console.error('Exception while sending email:', err);
    }
})();
