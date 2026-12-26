import { BasePage } from './Basepage.js';

export class SignupPage extends BasePage {
    constructor(page) {
        super(page);

        this.url = '/register?auth_context=login_page&redirect=https%3A%2F%2Fwww.ampkart.com';
        this.heading = page.getByRole('heading', { name: 'Create your account' });
        this.fullName = page.getByRole('textbox', { name: 'Full Name' });
        this.email = page.getByRole('textbox', { name: 'Email (optional)' });
        this.mobileNumber = page.getByRole('textbox', { name: 'Mobile Number' });
        this.sendOtpButton = page.getByRole('button', { name: 'Send Signup OTP' });
        this.backToLoginLink = page.getByRole('link', { name: 'Back to sign in' });
        this.otpInput = page.getByRole('textbox', { name: /otp|verification code|one-time code/i });
        this.verifyOtpButton = page.getByRole('button', { name: /verify/i });
    }

    async openSignupPage() {
        await this.navigate(this.url);
    }

    async clickSendOtp() {
        await this.click(this.sendOtpButton);
    }

    async clickBackToLogin() {
        await this.click(this.backToLoginLink);
    }
}
