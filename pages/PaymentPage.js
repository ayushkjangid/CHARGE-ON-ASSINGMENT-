import {expect} from '@playwright/test';
class instant{
     
    constructor(page) {
        this.iamount = null;
        this.page = page;
        this.chargebutton=page.locator('button[name="Opportunity.Chgon__Charge"]');
        this.paymentgateway=page.getByRole('combobox', { name: 'Select Payment Gateway' });
        this.seletgateway= page.getByRole('option', { name: 'Shift4' });
        this.paymenttype=page.getByRole('heading', { name: 'Card Payment' });
        this.paymentmethod=page.getByRole('heading', { name: 'Instant Payment' });
        this.payername=page.getByRole('textbox', { name: 'Payer Name' });
        this.email=page.getByRole('textbox', { name: 'Email' });
        this.cvv=page.getByRole('textbox', { name: 'CVV' });
        this.cardnumber=page.getByRole('textbox', { name: 'Card Number' });
        this.expirymonthdropdown=page.getByRole('combobox', { name: 'Expiry Month' });
        this.month=page.locator('lightning-base-combobox-item').filter({ hasText: '01' }).first();
        this.expiryyeardropdown=page.getByRole('combobox', { name: 'Expiry Year' })
        this.expiryyear=page.getByText('2027', { exact: true });
        this.street=page.getByRole('textbox', { name: 'Street' });
        this.postalcode=page.getByRole('textbox', { name: 'Postal Code' });
        this.country=page.getByRole('textbox', { name: 'Country' });
        this.state=page.getByRole('textbox', { name: 'State / Province' });
        this.city=page.getByRole('textbox', { name: 'City' });
        this.charge=page.getByText('Charge', { exact: true }).nth(1);
        this.transactionHistory=page.locator("span[title='Transaction Histories']");
        this.transactionrecord=page.getByRole('rowheader', { name: /TX/ });
        this.recentrecordselection=page.getByRole('link', { name: /TX/i }).first();
        this.refundbutton=page.getByRole('button', { name: 'Refund' });
        this.refundnotes=page.getByRole('textbox', { name: 'Notes' });
        this.refundreasoncombobox=page.getByRole('combobox', { name: 'Refund Reason' });
        this.reason=page.getByRole('option', {name:"Duplicate Transaction"});
        this.refundbuttononeditpage=page.locator("button[type='submit']");
        this.transactionstatus=page.locator('div.slds-form-element.slds-hint-parent.test-id__output-root.slds-form-element_edit.slds-form-element_readonly.slds-form-element_stacked').nth(10);
        this.transactionamount=page.locator("//span[text()='Amount']/../following-sibling::div");
        this.invoicegrandamount=page.locator('//span[text()="Grand Total"]/../following-sibling::div')
    }

    async openopportunity(payername, email,cvv, cardnumber) {
        await this.chargebutton.click();
        await this.paymentgateway.click();
        await this.seletgateway.click();
        await this.paymenttype.click();
        await this.paymentmethod.click();
        await this.payername.fill(payername);
        await this.email.fill(email);
        await this.cvv.fill(cvv);
        await this.cardnumber.fill(cardnumber);
        await this.expirymonthdropdown.click();
        await this.month.click();
        await this.expiryyeardropdown.click();
        await this.expiryyear.click();
        await this.street.fill("TEST");
        await this.postalcode.fill("TEST");
        await this.country.fill("TEST");
        await this.state.fill("TEST");
        await this.city.fill("INDIA");
        await this.charge.click();
        this.iamount=await this.invoicegrandamount.textContent()
    }
    async verifyPaymentSuccess() {
        await this.transactionHistory.click();
        await this.transactionrecord.click();
    }   
    async navigateToTransactionHistory() {
        await this.page.goto("https://flow-flow-43412-dev-ed.scratch.lightning.force.com/lightning/o/Chgon__TransactionHistory__c/list?filterName=__Recent");
        await this.recentrecordselection.click();
        await this.refundbutton.click();
        await this.refundreasoncombobox.click();
        await this.reason.click();
        await this.refundnotes.fill("Duplicate Transaction");
        await this.refundbuttononeditpage.click();
    }
    async verifyrefund(){
        await this.page.waitForTimeout(3000);
        await expect(this.transactionstatus).toHaveText("Transaction StatusHelp Transaction StatusSuccessEdit Transaction Status");
    }
    async verifyinvoiceamount(){
        await expect(this.transactionamount).toHaveText("$5,000.00Edit Amount");

    }
}

export default instant;