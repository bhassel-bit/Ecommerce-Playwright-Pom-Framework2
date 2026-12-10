function credentials() {
    const { TEST_EMAIL, TEST_PASSWORD } = process.env;
    if (!TEST_EMAIL || !TEST_PASSWORD) {
        throw new Error('Set TEST_EMAIL and TEST_PASSWORD for your authorized training account.');
    }
    return { username: TEST_EMAIL, password: TEST_PASSWORD };
}
module.exports = { credentials };
