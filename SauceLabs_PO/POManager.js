const LandingPage = require('../SauceLabs_PO/LandingPage')
const DashboardPage = require('../SauceLabs_PO/DashboardPage')
const FormPage = require('../SauceLabs_PO/FormPage')
const CheckoutPage = require('../SauceLabs_PO/CheckoutPage')

module.exports = class POManager
{
    constructor(page)
    {
        this.page = page
        this.landingPage = new LandingPage(this.page)
        this.dashboardPage = new DashboardPage(this.page)
        this.checkoutPage = new CheckoutPage(this.page)
        this.formPage = new FormPage(this.page)
    }

    async loginUsingCreds()
    {
        return this.landingPage
    }

    async addProductToCart()
    {
        return this.dashboardPage
    }

    async fillCheckoutDetails()
    {
        return this.formPage
    }

    async confirmOrder()
    {
        return this.checkoutPage
    }
}