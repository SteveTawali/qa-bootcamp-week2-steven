
import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly inStockCards: Locator;
    readonly productHeading: Locator;
    readonly quantityInput: Locator;
    readonly addToCartButton: Locator;
    readonly addedConfirmation: Locator;
    readonly cartLink: Locator;
    readonly cartProductRows: Locator;
    readonly cartProductTitles: Locator;
    readonly cartQuantityInputs: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inStockCards = page
            .getByRole('link')
            .filter({ has: page.getByTestId('product-name') })
            .filter({ hasNotText: 'Out of stock' });
        this.productHeading = page.getByRole('heading', { level: 1 });
        this.quantityInput = page.getByTestId('quantity');
        this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
        this.addedConfirmation = page.getByRole('alert', {
            name: 'Product added to shopping cart.',
        });
        this.cartLink = page.getByRole('link', { name: 'cart' });
        this.cartProductRows = page.getByRole('row').filter({
            has: page.getByTestId('product-title'),
        });
        this.cartProductTitles = this.cartProductRows.getByTestId('product-title');
        this.cartQuantityInputs = this.cartProductRows.getByTestId('product-quantity');
    }

    async gotoHomepage() {
        await this.page.goto('/');
    }

    async readFirstInStockProductName(): Promise<string> {
        const name = this.inStockCards.first().getByTestId('product-name');
        return ((await name.textContent()) ?? '').trim();
    }

    async openFirstInStockProduct() {
        await this.inStockCards.first().click();
    }

    async setQuantity(quantity: number) {
        await this.quantityInput.fill(String(quantity));
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async openCart() {
        await this.cartLink.click();
    }
}
