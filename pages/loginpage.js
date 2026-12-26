import { BasePage } from './Basepage.js';

export class LoginPage extends BasePage {
    constructor(page) {
        super(page);

        this.heading = page.getByRole('heading', { name: 'Login or Signup' });
        this.mobileOrEmail = page.getByRole('textbox', { name: 'Mobile number or Email' });
        this.continueButton = page.getByRole('button', { name: 'Continue' });
        this.createAccountLink = page.getByRole('link', { name: 'Create account' });
        this.otpInput = page.getByRole('textbox', { name: /otp|verification code|one-time code/i });
        this.verifyOtpButton = page.getByRole('button', { name: /verify/i });
    }

    async openLoginPage() {
        await this.navigate('/login');
    }

    async clickContinue() {
        await this.click(this.continueButton);
    }

    async clickCreateAccount() {
        await this.click(this.createAccountLink);
    }
}