import {test,expect} from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import invoice from '../pages/InvoicePage';
test("INVOICE ASSERTION Payment Test", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.pageredirect();
    await loginPage.performLogin();
    let instantpayment = new invoice(page);
    await instantpayment.openopportunity("Ayushkumar jangid","ayushjangid2121@gmail.com","123","4111111111111111");
    await instantpayment.verifyPaymentSuccess();
    await expect(page.getByRole('gridcell', { name: 'Success' })).toBeVisible();
    await instantpayment.verifyinvoiceamount();
});