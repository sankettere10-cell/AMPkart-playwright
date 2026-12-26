export class CategoriesPage {
  constructor(page) {
    this.page = page;
    this.firstProduct = page.locator('a[href*="/p/"]').first();
  }

  async openHomePage() {
    await this.page.goto('/');
  }

  async clickModularSwitchBoard() {
    await this.page.locator('a[href$="/pc/modular-switch-board"]').first().click();
  }

  async clickCircuitBreakers() {
    await this.page.locator('a[href$="/pc/circuit-breakers"]').first().click();
  }

  async clickWiresAndCables() {
    await this.page.locator('a[href$="/pc/wires-cables"]').first().click();
  }

  async clickLedFittings() {
    await this.page.locator('a[href$="/pc/led-fitting"]').first().click();
  }

  async clickMeters() {
    await this.page.locator('a[href$="/pc/meters"]').first().click();
  }

  async clickHome() {
    await this.page.locator('header').getByRole('link', { name: 'Home', exact: true }).click();
  }
}
