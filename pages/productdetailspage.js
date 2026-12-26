export class ProductDetailsPage {
  constructor(page) {
    this.page = page;
    this.productName = 'Siemens Betagard Isolator 5TL1 - 63A, 4 Pole';
    this.productHeading = page.getByRole('heading', { name: this.productName, exact: true });
    this.quantityGroup = page.getByRole('group', { name: 'Update quantity' });
    this.quantityInput = this.quantityGroup.getByRole('spinbutton', { name: 'Update quantity' });
    this.increaseQuantityButton = this.quantityGroup.getByRole('button', { name: 'Increase quantity' });
    this.currentRatingGroup = page.getByRole('group', { name: 'Rated Current (A)' });
    this.addToCartButton = page.getByRole('button', { name: 'Add to Cart', exact: true }).first();
    this.productImage = page.getByRole('img', { name: this.productName }).first();
    this.bulkEnquiryLink = page.getByRole('link', { name: /bulk enquiry/i });
  }

  async openProductDetails() {
    await this.page.goto('/p/siemens-betagard-isolator-5tl1?variant=1115', {
      waitUntil: 'domcontentloaded',
    });
  }
}
