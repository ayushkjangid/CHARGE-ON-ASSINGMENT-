// class Opprecordcreation{
//     constructor(page) {
//         this.page = page;
//         this.newbutton = page.getByText('New', { exact: true });
//         this.opportunityname = page.locator('#input-493')
//         this.amount = page.locator("#input-649");
//         this.closeDate = page.locator("#input-657");
//         this.stage = page.locator("#combobox-button-669");
//         this.savebutton = page.getByText('Save', { exact: true });
//         this.accountname = page.getByLabel('Account Name');
//         this.dropdown = page.locator(".slds-listbox__option-text");
//     }

//     async opportunitycreation1( accountnamet) {
//         await this.newbutton.click();
//         // await this.opportunityname.fill(opportunitynamet);
//         // await this.amount.fill(amountt);
//         // await this.closeDate.fill(closeDatet);
//         // await this.stage.click();
//         // await this.page.getByRole('option', { name: staget }).click();
//         await this.accountname.fill(accountnamet);
//         await this.accountnameautosuggestion();
//         await this.savebutton.click();
//     }
//     async accountnameautosuggestion() {
//         const suggestion = this.dropdown.first();
//         await suggestion.click();
//     }
// }   
// export default Opprecordcreation;