export class ProductListingPage {
  constructor(page) {
    this.page = page;
    this.bestSellers = page.locator('section').filter({ hasText: 'Best sellers' });
    this.newArrivals = page.locator('section').filter({ hasText: 'New arrivals' });
    this.firstBestSeller = this.bestSellers.locator('a[href*="/p/"]').first();
    this.firstNewArrival = this.newArrivals.locator('a[href*="/p/"]').first();
    this.outOfStockProduct = this.newArrivals.getByRole('link', {
      name: /Siemens Betagard Isolator 5TL1 - 125A, 4 Pole/,
    });
  }

  async openHomePage() {
    await this.page.goto('/');
  }
}
