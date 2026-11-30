
import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { ProductSearchPage } from '../pages/ProductSearchPage';

test('shopper adds a product with quantity 2 and sees it in the cart', async ({ page }) => {
    const cartPage = new CartPage(page);

    await cartPage.gotoHomepage();

    const productName = await cartPage.readFirstInStockProductName();
    expect(productName.length).toBeGreaterThan(1);

    await cartPage.openFirstInStockProduct();
    await expect(cartPage.productHeading).toContainText(productName);

    await cartPage.setQuantity(2);
    await cartPage.addToCart();

    await expect(cartPage.addedConfirmation).toBeVisible();

    await cartPage.openCart();
    await expect(cartPage.cartProductRows).toHaveCount(1);
    await expect(cartPage.cartProductTitles).toContainText(productName);
    await expect(cartPage.cartQuantityInputs).toHaveValue('2');
});

test('cart line total matches the unit price for one Pliers item', async ({ page }) => {
    const productSearchPage = new ProductSearchPage(page);

    await productSearchPage.gotoProductSearchPage();
    await productSearchPage.searchForProduct('pliers');
    await expect(productSearchPage.resultsMessage('pliers'))
        .toHaveText("4 products found for 'pliers'");

    await page.getByRole('link', { name: /^ECO Pliers\b/ }).click();
    await expect(page).toHaveURL(/#\/product\/2$/);
    await expect(page.getByRole('heading', { name: 'Pliers', exact: true })).toBeVisible();
    await expect(page.getByText('$12.01', { exact: true })).toBeVisible();

    await page.getByRole('button', { name: 'Add to cart' }).click();
    const cartLink = page.getByRole('link', { name: 'cart' });
    await expect(cartLink).toContainText('1');

    await cartLink.click();
    const pliersCartRow = page.getByRole('row').filter({
        has: page.getByTestId('product-title'),
    });
    await expect(pliersCartRow).toHaveCount(1);
    await expect(pliersCartRow.getByTestId('product-title')).toHaveText('Pliers');
    await expect(pliersCartRow.getByTestId('product-quantity')).toHaveValue('1');
    await expect(pliersCartRow.getByTestId('product-price')).toHaveText('$12.01');
    await expect(pliersCartRow.getByTestId('line-price')).toHaveText('$12.01');
    await expect(page.getByTestId('cart-total')).toHaveText('$12.01');
});
