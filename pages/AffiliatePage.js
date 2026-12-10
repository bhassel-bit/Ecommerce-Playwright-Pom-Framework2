class AffiliatePage {
    constructor(page) {
        this.company = page.getByRole('textbox', { name: 'Company' });
        this.website = page.getByRole('textbox', { name: 'Web Site' });
        this.taxId = page.getByRole('textbox', { name: 'Tax ID' });
        this.payee = page.getByRole('textbox', { name: '* Cheque Payee Name' });
        this.continueButton = page.getByRole('button', { name: 'Continue' });
        this.success = page.getByText('Success: Your affiliate');
    }
    async submit({ company, website, taxId, payee }) {
        await this.company.fill(company);
        await this.website.fill(website);
        await this.taxId.fill(taxId);
        await this.payee.fill(payee);
        await this.continueButton.click();
    }
}
module.exports = { AffiliatePage };
