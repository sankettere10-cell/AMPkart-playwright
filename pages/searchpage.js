export class SearchPage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.getByRole('searchbox', { name: 'Search products' });
    this.searchButton = page.getByRole('button', { name: 'Search catalog' });
    this.firstProduct = page.locator('a[href*="/p/"]').first();
  }

  async openHomePage() {
    await this.page.goto('/');
  }

  async searchFor(searchText) {
    await this.searchInput.fill(searchText);
    await this.searchButton.click();
  }
}
