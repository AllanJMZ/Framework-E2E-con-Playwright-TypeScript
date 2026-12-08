import { PRODUCTS, SORT_OPTIONS } from '../../src/data/testData';
import { expect, test } from '../../src/fixtures/pomFixtures';

test.describe('Catálogo de Productos (Inventory)', () => {
  test('ordena productos por nombre de A a Z y de Z a A', async ({
    authenticatedInventoryPage: inventoryPage,
  }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.nameAsc);
    const ascNames = await inventoryPage.getProductNames();
    const expectedAsc = [...ascNames].sort((a, b) => a.localeCompare(b));
    expect(ascNames).toEqual(expectedAsc);

    await inventoryPage.sortBy(SORT_OPTIONS.nameDesc);
    const descNames = await inventoryPage.getProductNames();
    const expectedDesc = [...descNames].sort((a, b) => b.localeCompare(a));
    expect(descNames).toEqual(expectedDesc);
  });

  test('ordena productos por precio ascendente y descendente', async ({
    authenticatedInventoryPage: inventoryPage,
  }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.priceLowToHigh);
    const lowToHigh = await inventoryPage.getProductPrices();
    expect(lowToHigh).toEqual([...lowToHigh].sort((a, b) => a - b));

    await inventoryPage.sortBy(SORT_OPTIONS.priceHighToLow);
    const highToLow = await inventoryPage.getProductPrices();
    expect(highToLow).toEqual([...highToLow].sort((a, b) => b - a));
  });

  test('navega al detalle de un producto y permite agregarlo al carrito', async ({
    authenticatedInventoryPage: inventoryPage,
    productDetailPage,
    page,
  }) => {
    await inventoryPage.openProductDetail(PRODUCTS.backpack.name);

    await expect(page).toHaveURL(/.*inventory-item\.html/);
    await expect(productDetailPage.productName).toHaveText(
      PRODUCTS.backpack.name
    );
    await expect(productDetailPage.productPrice).toHaveText(
      `$${PRODUCTS.backpack.price.toFixed(2)}`
    );

    await productDetailPage.addToCart();
    expect(await productDetailPage.header.getCartCount()).toBe(1);

    await productDetailPage.goBackToProducts();
    await expect(page).toHaveURL(/.*inventory\.html/);
  });
});
