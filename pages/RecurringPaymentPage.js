import {expect} from '@playwright/test';
class RecurringPaymentPage{
    constructor(page) {
        this.page = page;
        this.chargebutton=page.locator('button[name="Opportunity.Chgon__Charge"]');
        this.paymentgateway=page.getByRole('combobox', { name: 'Select Payment Gateway' });
        this.seletgateway= page.getByRole('option', { name: 'Shift4' });
        this.paymenttype=page.getByRole('heading', { name: 'Card Payment' });
        this.paymentmethod=page.getByRole('heading', { name: 'Subscription' });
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
        this.Billsevery=page.getByRole('combobox', { name: 'Bills Every' })
        this.billsrollpicklist=page.getByText('Biweekly', { exact: true });
        this.startdate=page.getByRole('textbox', { name: 'Start Date' });
        this.RecurringPaymentPagestatus=page.locator("div[data-target-selection-name='sfdc:RecordField.Chgon__RecurringPayment__c.Chgon__Status__c'] div[class='slds-form-element slds-hint-parent test-id__output-root slds-form-element_edit slds-form-element_readonly slds-form-element_stacked']");
        this.frequency=page.locator("div[data-target-selection-name='sfdc:RecordField.Chgon__RecurringPayment__c.Chgon__RecurringFrequency__c'] div[class='slds-form-element slds-hint-parent test-id__output-root slds-form-element_edit slds-form-element_readonly slds-form-element_stacked']");
        this.recurringamount=page.locator("div[data-target-selection-name='sfdc:RecordField.Chgon__RecurringPayment__c.Chgon__RecurringAmount__c'] div[class='slds-form-element slds-hint-parent test-id__output-root slds-form-element_edit slds-form-element_readonly slds-form-element_stacked']");
        this.paymentbutton=page.getByRole('button', { name:'Start Subscription'});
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
        await this.Billsevery.click();
        await this.billsrollpicklist.click();
        await this.startdate.fill("Dec 11, 2026");
        await this.paymentbutton.click();
    }
    async verifyPaymentSuccess() {
    await expect(this.RecurringPaymentPagestatus).toHaveText("StatusActiveEdit Status");
    await expect(this.frequency).toHaveText("Recurring FrequencyHelp Recurring FrequencyBiweeklyEdit Recurring Frequency");
    await expect(this.recurringamount).toHaveText("Recurring AmountHelp Recurring Amount$5,000.00Edit Recurring Amount");
    }

}

export default RecurringPaymentPage;