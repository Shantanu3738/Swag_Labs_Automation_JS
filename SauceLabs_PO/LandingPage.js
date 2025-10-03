module.exports = class LandingPage_PO
{
    constructor(page)
    {
        this.page = page
        this.userName = page.locator('#user-name')
        this.password = page.getByPlaceholder('Password')
        this.login = page.locator("[class*='submit']")
    }

    async goToUrl(url)
    {
        await this.page.goto(url)
    }

    async loginUsingCred(userName, password)
    {
        await this.userName.fill(userName)
        await this.password.fill(password)
        await this.login.click()
        await this.page.locator("div[class*='item_description']").first().waitFor()
    }
}