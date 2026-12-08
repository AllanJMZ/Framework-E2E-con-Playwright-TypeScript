import { PRODUCTS } from '../../src/data/testData';
import { expect, test } from '../../src/fixtures/pomFixtures';

test.describe('Carrito de Compras (Cart)', () => {
  test('agrega múltiples productos y los verifica en el carrito', async ({
    authenticatedInventoryPage: inventoryPage,
    cartPage,
    page,
  }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack.slug);
    await inventoryPage.addProductToCart(PRODUCTS.bikeLight.slug);
    expect(await inventoryPage.header.getCartCount()).toBe(2);

    await inventoryPage.header.openCart();

    await expect(page).toHaveURL(/.*cart\.html/);
    await expect(cartPage.header.pageTitle).toHaveText('Your Cart');
    await expect(cartPage.cartItems).toHaveCount(2);

    const names = await cartPage.getCartItemNames();
    expect(names).toEqual([PRODUCTS.backpack.name, PRODUCTS.bikeLight.name]);
  });

  test('elimina un producto desde el carrito y regresa al catálogo', async ({
    authenticatedInventoryPage: inventoryPage,
    cartPage,
    page,
  }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack.slug);
    await inventoryPage.addProductToCart(PRODUCTS.boltTShirt.slug);
    await inventoryPage.header.openCart();

    await cartPage.removeItem(PRODUCTS.backpack.slug);

    await expect(cartPage.cartItems).toHaveCount(1);
    expect(await cartPage.getCartItemNames()).toEqual([
      PRODUCTS.boltTShirt.name,
    ]);
    expect(await cartPage.header.getCartCount()).toBe(1);

    await cartPage.continueShopping();
    await expect(page).toHaveURL(/.*inventory\.html/);
  });
});
