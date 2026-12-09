class loginPage{
    constructor(page){
        this.page=page;
        this.username = page.locator("#username");
        this.password = page.locator("#password");
        this.button=page.locator("#Login");
    }
    async pageredirect(){
    await this.page.goto("https://test.salesforce.com/?login=1");
}
async performLogin(username = process.env.SF_USERNAME, password = process.env.SF_PASSWORD) {
        if (!username || !password) {
            throw new Error('Missing Salesforce credentials. Set SF_USERNAME and SF_PASSWORD in .env.');
        }
        await this.username.fill(username);
        await this.button.click();
        await this.password.fill(password);
        await this.button.click();
        await this.page.goto("https://flow-flow-43412-dev-ed.scratch.lightning.force.com/lightning/r/Opportunity/006hP00000HPI0PQAX/view");
    }
}
export default loginPage;