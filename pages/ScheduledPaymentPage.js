import {expect} from '@playwright/test';
class Schedule{
    constructor(page) {
        this.page = page;
        this.chargebutton=page.locator('button[name="Opportunity.Chgon__Charge"]');
        this.paymentgateway=page.getByRole('combobox', { name: 'Select Payment Gateway' });
        this.paymenttype=page.getByRole('heading', { name: 'Card Payment' });
        this.paymentmethod=page.getByRole('heading', { name: 'Schedule Payment' });
        this.payername=page.getByRole('textbox', { name: 'Payer Name' });
        this.email=page.getByRole('textbox', { name: 'Email' });
        this.cvv=page.getByRole('textbox', { name: 'CVV' });
        this.cardnumber=page.getByRole('textbox', { name: 'Card Number' });
        this.expirymonthdropdown=page.getByRole('combobox', { name: 'Expiry Month' });
        this.expiryyeardropdown=page.getByRole('combobox', { name: 'Expiry Year' })
        this.street=page.getByRole('textbox', { name: 'Street' });
        this.postalcode=page.getByRole('textbox', { name: 'Postal Code' });
        this.country=page.getByRole('textbox', { name: 'Country' });
        this.state=page.getByRole('textbox', { name: 'State / Province' });
        this.city=page.getByRole('textbox', { name: 'City' });
        this.Scheduledate=page.getByRole('textbox', { name: 'Schedule date' })
        this.paymentbutton=page.getByRole('button', { name: 'Schedule Payment' });
        this.paymentschedule=page.locator("span[title='Payment Schedules']")
        this.paymentschedulerecord=page.getByRole('rowheader', { name: /SI/ }).nth(0);
        this.paymentscedulestatusdate=page.locator('//span[text()="Schedule Date"]/../following-sibling::div');
        this.paymentscedulestatus=page.locator('//span[text()="Status"]/../following-sibling::div');
        this.paymentscheduleamount=page.locator('//span[text()="Amount"]/../following-sibling::div')
        this.openlatestschedulerecord=page.getByRole('link', { name: /SI/i }).first();
        this.abortbutton=page.locator('[name="Chgon__PaymentSchedule__c.Chgon__Abort"]')
        this.status=page.locator("div[data-target-selection-name='sfdc:RecordField.Chgon__PaymentSchedule__c.Chgon__Status__c'] div[class='slds-form-element slds-hint-parent test-id__output-root slds-form-element_edit slds-form-element_readonly slds-form-element_stacked']");
        this.abourtconfirmationbutton=page.locator(".slds-button.slds-button_destructive");
    }
    async openopportunity(paymentData) {
        const { payerName, email, cvv, cardNumber, gateway, expiryMonth, expiryYear, billingAddress, scheduleDate } = paymentData;
        await this.chargebutton.click();
        await this.paymentgateway.click();
        await this.page.getByRole('option', { name: gateway }).click();
        await this.paymenttype.click();
        await this.paymentmethod.click();
        await this.payername.fill(payerName);
        await this.email.fill(email);
        await this.cvv.fill(cvv);
        await this.cardnumber.fill(cardNumber);
        await this.expirymonthdropdown.click();
        await this.page.locator('lightning-base-combobox-item').filter({ hasText: expiryMonth }).first().click();
        await this.expiryyeardropdown.click();
        await this.page.getByText(expiryYear, { exact: true }).click();
        await this.street.fill(billingAddress.street);
        await this.postalcode.fill(billingAddress.postalCode);
        await this.country.fill(billingAddress.country);
        await this.state.fill(billingAddress.state);
        await this.city.fill(billingAddress.city);
        await this.Scheduledate.fill(scheduleDate);
        await this.paymentbutton.click();
    }
    async verifyPaymentSuccess(paymentData) {
        await this.page.goto("https://business-app-4455-dev-ed.scratch.lightning.force.com/lightning/o/Chgon__PaymentSchedule__c/list?filterName=__Recent")
        await this.openlatestschedulerecord.click();
        await expect(this.paymentscedulestatus).toHaveText("ActiveEdit Status");
        
        await expect(this.paymentscheduleamount).toHaveText(`${paymentData.paymentAmountText}Edit Amount`);
        await expect(this.paymentscedulestatusdate).toHaveText(`${paymentData.scheduleDateText}Edit Schedule Date`);


    }
    async abortPayment() {
       await  this.page.goto("https://business-app-4455-dev-ed.scratch.lightning.force.com/lightning/o/Chgon__PaymentSchedule__c/list?filterName=__Recent")
        await this.openlatestschedulerecord.click();
        await this.abortbutton.click();
        await this.abourtconfirmationbutton.click();
        await expect(this.status).toHaveText("StatusHelp StatusAbortedEdit Status");
    };
}

export default Schedule;