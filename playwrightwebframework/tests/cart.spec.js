const {test, expect}= require('../fixtures/shop.fixtures')
const{laptop} =  require('../data/products')

test("TC-02: Guest can add laptop to the cart",{tag: "@smoke"} ,async({shop,product,cart})=>{
    await product.open(laptop.path)
    await expect(product.title).toHaveText(laptop.name)
    await product.addtoCart()
    await expect(product.notification).toContainText('The product has been added to your')
    await shop.openCart()
    await expect(cart.productRow(laptop.name)).toBeVisible();
  //  await expect(cart.quantityFor(laptop.name)).toContainText('1');
})
//Add test to remove the product