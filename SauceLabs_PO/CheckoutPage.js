module.exports = class CheckoutPage
{
    constructor(page)
    {
        this.page = page
        this.checkoutItems = this.page.locator("div[class='cart_item_label']")
    }

    async finalCheckout(productName)
    {
        let count = 0

        for(let i=0; i< await this.checkoutItems.count(); i++)
        {
            count++
            console.log(await this.checkoutItems.nth(i).locator("div[class*='name']").textContent())
            if(await this.checkoutItems.nth(i).locator("div[class*='name']").textContent() === productName)
            {
                await this.page.locator("#finish").click()
                break
            }
            else if(count == await this.checkoutItems.count()){
                throw new Error("Item is not in the checkout list")
            }
        }
        await this.page.locator("h2").waitFor()
        return await this.page.locator("h2")
    }
}