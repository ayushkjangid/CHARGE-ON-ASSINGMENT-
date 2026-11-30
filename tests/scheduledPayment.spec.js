import {test,expect} from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import Schedule from '../pages/ScheduledPaymentPage';
const paymentDataSet = require('../test-data/paymentData.json');

for (const paymentData of paymentDataSet) {
    test.only(`Scheduled Payment - ${paymentData.name}`, async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.pageredirect();
        await loginPage.performLogin();
        const scheduledPayment = new Schedule(page);
        await scheduledPayment.openopportunity(paymentData);
        await expect(page).toHaveURL(/Chgon__Invoice__c\/.*/);
        await scheduledPayment.verifyPaymentSuccess(paymentData);
    });
}
