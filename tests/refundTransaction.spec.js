import {test,expect, _baseTest} from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import instant from '../pages/PaymentPage';
test("Refund Transaction Test", async ({ page }) => {
        const loginPage = new LoginPage(page);
    await loginPage.pageredirect();
    await loginPage.performLogin();
    let refund = new instant(page);
    await refund.openopportunity("Ayushkumar jangid","ayushjangid2121@gmail.com","123","4111111111111111");
    await refund.navigateToTransactionHistory();
    await refund.verifyrefund();
});
