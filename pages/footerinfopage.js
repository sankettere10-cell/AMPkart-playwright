export class FooterInfoPage {
  constructor(page) {
    this.page = page;
    this.footer = page.getByRole('contentinfo', { name: 'Store footer' });
    this.aboutUsLink = this.footer.getByRole('link', { name: 'About Us', exact: true });
    this.contactUsLink = this.footer.getByRole('link', { name: 'Contact Us', exact: true });
    this.faqsLink = this.footer.getByRole('link', { name: 'FAQs', exact: true });
    this.shippingPolicyLink = this.footer.getByRole('link', {
      name: 'Shipping & Delivery Policy',
      exact: true,
    });
    this.cancellationPolicyLink = this.footer.getByRole('link', {
      name: 'Cancellation & Refund Policy',
      exact: true,
    });
  }

  async openHomePage() {
    await this.page.goto('/');
  }
}
