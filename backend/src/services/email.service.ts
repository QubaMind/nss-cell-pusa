import nodemailer from 'nodemailer';

class EmailService {
    private transporter: any;

    constructor() {
        this.transporter = nodemailer.createTransport({
            service: 'gmail', // Use your email service
            auth: {
                user: process.env.EMAIL_USER, // Your email address
                pass: process.env.EMAIL_PASS, // Your email password
            },
        });
    }

    async sendEmail(to: string, subject: string, text: string): Promise<void> {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to,
            subject,
            text,
        };

        try {
            await this.transporter.sendMail(mailOptions);
            console.log('Email sent successfully to:', to);
        } catch (error) {
            console.error('Error sending email:', error);
        }
    }

    async sendWelcomeEmail(to: string, firstName: string): Promise<void> {
        const subject = 'Welcome to the Club!';
        const text = `Hello ${firstName},\n\nWelcome to our club! We're excited to have you on board.\n\nBest regards,\nThe Club Team`;
        await this.sendEmail(to, subject, text);
    }

    async sendEventReminder(to: string, eventName: string): Promise<void> {
        const subject = 'Event Reminder';
        const text = `Hi there,\n\nThis is a reminder for the upcoming event: ${eventName}.\n\nLooking forward to seeing you there!\n\nBest,\nThe Club Team`;
        await this.sendEmail(to, subject, text);
    }
}

export default new EmailService();