export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartHeading = page.getByRole('heading', { name: 'My Cart', exact: true });
    this.emptyCartMessage = page.getByRole('heading', { name: 'Your cart is empty' });
    this.siemensProductName = 'Siemens Betagard Isolator 5TL1 - 63A, 4 Pole';
    this.honeywellProductName = 'Honeywell MK EVO Modular False Blank Plate 1M White EW441WHI';
    this.quantityInput = page.getByRole('spinbutton').first();
    this.increaseQuantityButton = page.getByRole('button', { name: 'Increase quantity' }).first();
    this.decreaseQuantityButton = page.getByRole('button', { name: 'Decrease quantity' }).first();
    this.removeProductButton = page.getByRole('button', { name: 'Remove item' });
    this.cartSubtotal = page.locator('#cart-summary-subtotal-value');
  }

  async addProduct(productUrl) {
    await this.page.goto(productUrl, { waitUntil: 'domcontentloaded' });
    await this.page.getByRole('button', { name: 'Add to Cart', exact: true }).first().click();
    await this.page.getByRole('link', { name: /Cart has items/ }).waitFor();
  }

  async openCart() {
    await this.page.goto('/cart', { waitUntil: 'domcontentloaded' });
  }
}
