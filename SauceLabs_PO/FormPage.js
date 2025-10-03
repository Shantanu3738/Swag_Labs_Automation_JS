module.exports = class FormPage
{
    constructor(page)
    {
        this.page = page
        this.firstName = this.page.locator("input[placeholder='First Name']")
        this.lastName = this.page.locator("[placeholder='Last Name']")
        this.postCode = this.page.locator("input[data-test='postalCode']")
        this.submit = this.page.locator("[class*='submit']")
    }

    async fillForm(firstName, lastName, postCode)
    {
        await this.firstName.fill(firstName)
        await this.lastName.fill(lastName)
        await this.postCode.fill(postCode)
        await this.submit.click()

        await this.page.locator("[class='cart_item']").first().waitFor()

    }
}