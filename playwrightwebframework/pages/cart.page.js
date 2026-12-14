class CartPage{
    constructor(page){
        this.page = page
        this.heading = page.getByRole(this.heading,{name: 'Shopping cart',exact: true})
        this.updateCartButton = page.getByRole('button',{name:'Update shopping cart',exact:true})
        this.emptyMessage =page.getByText('Your Shopping Cart is empty!',{exact:true})

    }

    productRow(name){
     return   this.page.locator('tr.cart-item-row').filter({
            has: this.page.getByRole('link',{name,exact:true})
        });

    }

    async quantityFor(name){
        await this.productRow(name).locator("input.qty-input")
    }

    async removeProduct(name){
        await this.productRow(name).getByRole('checkbox').click()
        await this.updateCartButton.click()
    }
}

module.exports={CartPage}