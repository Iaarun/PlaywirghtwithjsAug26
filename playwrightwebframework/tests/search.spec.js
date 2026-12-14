const {test,expect} = require('../fixtures/shop.fixtures')
const{laptop}= require('../data/products')


test("TC-01: search the laptop and open its product page",{tag: "@regression"},async({shop,product})=>{
    await shop.open();
    await shop.searchForItem(laptop.searchTerm)
    const result =  await  shop.productResult(laptop.name)
    await expect(result).toBeVisible()
    await result.click()
    await expect(product.title).toHaveText(laptop.name)

})