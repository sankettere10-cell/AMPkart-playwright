export class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Checkout', exact: true });
    this.proceedToCheckoutButton = page.getByRole('button', { name: /proceed to checkout/i });
    this.fullName = page.getByRole('textbox', { name: /full name|customer name/i });
    this.mobileNumber = page.getByRole('textbox', { name: /mobile number|phone number/i }).last();
    this.addressLine = page.getByRole('textbox', { name: /address line 1|street address|address/i }).first();
    this.pinCode = page.getByRole('textbox', { name: /pin code|pincode|postal code/i });
    this.addAddressButton = page.getByRole('button', { name: /add.*address/i });
    this.saveAddressButton = page.getByRole('button', { name: /save address|add address/i });
    this.shippingRow = page.getByText(/shipping/i).first().locator('..');
    this.orderTotalRow = page.getByText(/order total/i).first().locator('..');
    this.placeOrderButton = page.getByRole('button', { name: /place order/i });
    this.orderConfirmation = page.getByText(/order placed|order confirmed|thank you for your order/i).first();
  }

  async openCheckout() {
    await this.page.goto('/checkout', { waitUntil: 'domcontentloaded' });
  }
}
