const {test, expect} = require('@playwright/test')
const playwright = require('@playwright/test')
const POManager = require('../SauceLabs_PO/POManager')
const dataSet = JSON.parse(JSON.stringify(require('../Utils/SauceLabsDetails.json')))
let page

test.beforeEach(async ()=>
{
    const browser = await playwright.chromium.launch()
    const context = await browser.newContext()
    page = await context.newPage()
})

for(let data of dataSet)
{
    //if we are using for(let data in dataSet)-> we need to use index to first get the first array of JSON. So it goes like->
    //for(let index in dataSet)
    // {
    // const data = dataset[index]
    // test(code)
    // and then inside test, we can use the data to use particular keys=> data.Username
    // }
    test(`Swag Labs Automation for ${data.Product}`, async ()=>
    {
        
        const poManager = new POManager(page)

        const url = "https://www.saucedemo.com/"

        const landingPage = await poManager.loginUsingCreds()
        await landingPage.goToUrl(url)
        await landingPage.loginUsingCred(data.UserName, data.Password)

        const dashboardPage = await poManager.addProductToCart()
        await dashboardPage.addItemToCart(data.Product)

        const formPage = await poManager.fillCheckoutDetails()
        await formPage.fillForm(data.FirstName, data.LastName, data.Pincode)

        const checkoutPage = await poManager.confirmOrder()
        const checkoutMessage = await checkoutPage.finalCheckout(data.Product)
        await expect(checkoutMessage).toHaveText("Thank you for your order!")

        await page.pause()
    })

}
