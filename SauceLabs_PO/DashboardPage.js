module.exports = class DashboardPage
{
    constructor(page)
    {
        this.page = page
        this.itemBox = this.page.locator("div[class*='item_description']")
        this.cartIcon = this.page.locator("a[class*='cart']")
        this.checkoutButton = this.page.locator("#checkout")
    }

    async addItemToCart(productName)
    {
        for(let i = 0; i<await this.itemBox.count(); i++)
        {
            // console.log(await itemBox.nth(i).locator("div[class*='item_name']").textContent())
            let productNameDashboard = await this.itemBox.nth(i).locator("div[class*='item_name']").textContent()
            if(productNameDashboard === productName)
            {
                await this.itemBox.nth(i).locator("button").click()
                break
            }
        }
        await this.cartIcon.click()

        await this.page.locator("div[class='cart_item']").first().waitFor()
        await this.checkoutButton.click()
    }
}