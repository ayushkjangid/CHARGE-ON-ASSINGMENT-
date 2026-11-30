class loginPage{
    constructor(page){
        this.page=page;
        this.username = page.locator("#username");
        this.password = page.locator("#password");
        this.button=page.locator("#Login");
    }
    async pageredirect(){
    await this.page.goto("https://business-app-4455-dev-ed.scratch.my.salesforce.com/");
}
async performLogin(username = process.env.SF_USERNAME, password = process.env.SF_PASSWORD) {
        if (!username || !password) {
            throw new Error('Missing Salesforce credentials. Set SF_USERNAME and SF_PASSWORD in .env.');
        }
        await this.username.fill(username);
        await this.button.click();
        await this.password.fill(password);
        await this.button.click();
        await this.page.goto("https://business-app-4455-dev-ed.scratch.lightning.force.com/lightning/r/Opportunity/006Rt00000X0FNYIA3/view");
    }
}
export default loginPage;