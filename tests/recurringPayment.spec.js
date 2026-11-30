import {test,expect} from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import Recurring from '../pages/RecurringPaymentPage';
test("Recurring Payment Test", async ({ page }) => {
        const loginPage = new LoginPage(page);
    await loginPage.pageredirect();
    await loginPage.performLogin();
    let recurringpayment = new Recurring(page);
    await recurringpayment.openopportunity("Ayushkumar jangid","ayushjangid2121@gmail.com","123","4111111111111111");
    await recurringpayment.verifyPaymentSuccess();
    
});