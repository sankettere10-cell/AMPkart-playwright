export class HomePage {
    constructor(page) {
        this.page = page;

        this.homeLink = page.getByRole('link', { name: 'Home', exact: true });
        this.shopLink = page.getByRole('link', { name: 'Shop', exact: true });
        this.blogLink = page.getByRole('link', { name: 'Blog', exact: true });
        this.priceListsButton = page.getByRole('button', { name: 'Price Lists', exact: true });
        this.categoriesButton = page.getByRole('button', { name: 'Categories', exact: true });
        this.brandsButton = page.getByRole('button', { name: 'Brands', exact: true });
        this.loginLink = page.getByRole('link', { name: 'Login', exact: true });
    }

    async openHomePage() {
        await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    }

    async clickHome() {
        await this.homeLink.click();
    }

    async clickShop() {
        await this.shopLink.click();
    }

    async clickBlog() {
        await this.blogLink.click();
    }

    async clickPriceListAnchor() {
        await this.priceListsButton.hover();
        await this.page.getByRole('link', { name: 'Anchor', exact: true }).click();
    }

    async clickPriceListElectron() {
        await this.priceListsButton.hover();
        await this.page.getByRole('link', { name: 'Electron', exact: true }).click();
    }

    async clickAccessoriesCategory() {
        await this.categoriesButton.hover();
        await this.page.getByRole('link', { name: 'View all Accessories' }).click();
    }

    async clickPlugTopsCategory() {
        await this.categoriesButton.hover();
        await this.page.getByRole('link', { name: 'Plug Tops', exact: true }).click();
    }

    async clickAllBrands() {
        await this.brandsButton.hover();
        await this.page.getByRole('link', { name: 'View all Brands' }).click();
    }

    async clickAbbBrand() {
        await this.brandsButton.hover();
        await this.page.getByRole('link', { name: 'ABB', exact: true }).click();
    }

    async clickLogin() {
        await this.loginLink.click();
    }
}