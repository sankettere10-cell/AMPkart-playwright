export class BulkEnquiryPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Bulk Enquiry', exact: true }).last();
    this.name = page.getByRole('textbox', { name: 'Your Name *' });
    this.buyerType = page.getByRole('combobox', { name: 'You are *' });
    this.phone = page.getByRole('textbox', { name: 'Phone Number *' });
    this.email = page.getByRole('textbox', { name: 'Email Address' });
    this.deliveryLocation = page.getByRole('textbox', { name: 'Delivery in which City, State? *' });
    this.requirement = page.getByRole('textbox', { name: 'Requirement Description *' });
    this.submitButton = page.getByRole('button', { name: 'Submit', exact: true });
  }

  async openEnquiryPage() {
    await this.page.goto('/enquiry', { waitUntil: 'domcontentloaded' });
  }
}
