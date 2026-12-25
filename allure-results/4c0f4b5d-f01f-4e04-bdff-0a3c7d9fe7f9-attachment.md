# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\opencart-flows.spec.ts >> Invalid customer login is rejected @master @sanity @regression @web
- Location: tests\web\opencart-flows.spec.ts:61:1

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - navigation [ref=f1e2]:
    - generic [ref=f1e3]:
      - button "$ Currency " [ref=f1e7] [cursor=pointer]:
        - strong [ref=f1e8]: $
        - text: Currency
        - generic [ref=f1e9]: 
      - list [ref=f1e11]:
        - listitem [ref=f1e12]:
          - link "" [ref=f1e13] [cursor=pointer]:
            - /url: index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f1e15]:
          - link " My Account" [ref=f1e16] [cursor=pointer]:
            - /url: index.php?route=account/account
            - generic [ref=f1e17]: 
            - text: My Account
        - listitem [ref=f1e19]:
          - link " Wish List (0)" [ref=f1e20] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
            - generic [ref=f1e21]: 
            - text: Wish List (0)
        - listitem [ref=f1e22]:
          - link " Shopping Cart" [ref=f1e23] [cursor=pointer]:
            - /url: index.php?route=checkout/cart
            - generic [ref=f1e24]: 
            - text: Shopping Cart
        - listitem [ref=f1e25]:
          - link " Checkout" [ref=f1e26] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout
            - generic [ref=f1e27]: 
            - text: Checkout
  - banner [ref=f1e28]:
    - generic [ref=f1e30]:
      - link [ref=f1e33] [cursor=pointer]:
        - /url: index.php?route=common/home
        - img "Your Store" [ref=f1e34]
      - generic [ref=f1e36]:
        - textbox "Search" [ref=f1e37]
        - button "" [ref=f1e39] [cursor=pointer]
      - button " 0 item(s) - $0.00" [ref=f1e43] [cursor=pointer]:
        - generic [ref=f1e44]: 
        - text: 0 item(s) - $0.00
  - navigation [ref=f1e46]:
    - generic: 
    - list [ref=f1e48]:
      - listitem [ref=f1e49]:
        - link "Desktops" [ref=f1e50] [cursor=pointer]:
          - /url: index.php?route=product/category&path=20
      - listitem [ref=f1e51]:
        - link "Laptops & Notebooks" [ref=f1e52] [cursor=pointer]:
          - /url: index.php?route=product/category&path=18
      - listitem [ref=f1e53]:
        - link "Components" [ref=f1e54] [cursor=pointer]:
          - /url: index.php?route=product/category&path=25
      - listitem [ref=f1e55]:
        - link "Tablets" [ref=f1e56] [cursor=pointer]:
          - /url: index.php?route=product/category&path=57
      - listitem [ref=f1e57]:
        - link "Software" [ref=f1e58] [cursor=pointer]:
          - /url: index.php?route=product/category&path=17
      - listitem [ref=f1e59]:
        - link "Phones & PDAs" [ref=f1e60] [cursor=pointer]:
          - /url: index.php?route=product/category&path=24
      - listitem [ref=f1e61]:
        - link "Cameras" [ref=f1e62] [cursor=pointer]:
          - /url: index.php?route=product/category&path=33
      - listitem [ref=f1e63]:
        - link "MP3 Players" [ref=f1e64] [cursor=pointer]:
          - /url: index.php?route=product/category&path=34
  - generic [ref=f1e65]:
    - list [ref=f1e66]:
      - listitem [ref=f1e67]:
        - link "" [ref=f1e68] [cursor=pointer]:
          - /url: index.php?route=common/home
      - listitem [ref=f1e70]:
        - link "Account" [ref=f1e71] [cursor=pointer]:
          - /url: index.php?route=account/account
      - listitem [ref=f1e72]:
        - link "Login" [ref=f1e73] [cursor=pointer]:
          - /url: index.php?route=account/login
    - generic [ref=f1e74]:
      - generic [ref=f1e76]:
        - generic [ref=f1e78]:
          - heading "New Customer" [level=2] [ref=f1e79]
          - paragraph [ref=f1e80]:
            - strong [ref=f1e81]: Register Account
          - paragraph [ref=f1e82]: By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
          - link "Continue" [ref=f1e83] [cursor=pointer]:
            - /url: index.php?route=account/register
        - generic [ref=f1e85]:
          - heading "Returning Customer" [level=2] [ref=f1e86]
          - paragraph [ref=f1e87]:
            - strong [ref=f1e88]: I am a returning customer
          - generic [ref=f1e89]:
            - generic [ref=f1e90]:
              - generic [ref=f1e91]: E-Mail Address
              - textbox "E-Mail Address" [ref=f1e92]
            - generic [ref=f1e93]:
              - generic [ref=f1e94]: Password
              - textbox "Password" [ref=f1e95]
              - link "Forgotten Password" [ref=f1e96] [cursor=pointer]:
                - /url: index.php?route=account/forgotten
            - button "Login" [ref=f1e97] [cursor=pointer]
      - complementary [ref=f1e98]:
        - generic [ref=f1e99]:
          - link "Login" [ref=f1e100] [cursor=pointer]:
            - /url: index.php?route=account/login
          - link "Register" [ref=f1e101] [cursor=pointer]:
            - /url: index.php?route=account/register
          - link "Forgotten Password" [ref=f1e102] [cursor=pointer]:
            - /url: index.php?route=account/forgotten
          - link "My Account" [ref=f1e103] [cursor=pointer]:
            - /url: index.php?route=account/account
          - link "Address Book" [ref=f1e104] [cursor=pointer]:
            - /url: index.php?route=account/address
          - link "Wish List" [ref=f1e105] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
          - link "Order History" [ref=f1e106] [cursor=pointer]:
            - /url: index.php?route=account/order
          - link "Downloads" [ref=f1e107] [cursor=pointer]:
            - /url: index.php?route=account/download
          - link "Recurring payments" [ref=f1e108] [cursor=pointer]:
            - /url: index.php?route=account/recurring
          - link "Reward Points" [ref=f1e109] [cursor=pointer]:
            - /url: index.php?route=account/reward
          - link "Returns" [ref=f1e110] [cursor=pointer]:
            - /url: index.php?route=account/return
          - link "Transactions" [ref=f1e111] [cursor=pointer]:
            - /url: index.php?route=account/transaction
          - link "Newsletter" [ref=f1e112] [cursor=pointer]:
            - /url: index.php?route=account/newsletter
  - contentinfo [ref=f1e113]:
    - generic [ref=f1e114]:
      - generic [ref=f1e115]:
        - generic [ref=f1e116]:
          - heading "Information" [level=5] [ref=f1e117]
          - list [ref=f1e118]:
            - listitem [ref=f1e119]:
              - link "About Us" [ref=f1e120] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=4
            - listitem [ref=f1e121]:
              - link "Delivery Information" [ref=f1e122] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=6
            - listitem [ref=f1e123]:
              - link "Privacy Policy" [ref=f1e124] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=3
            - listitem [ref=f1e125]:
              - link "Terms & Conditions" [ref=f1e126] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=5
        - generic [ref=f1e127]:
          - heading "Customer Service" [level=5] [ref=f1e128]
          - list [ref=f1e129]:
            - listitem [ref=f1e130]:
              - link "Contact Us" [ref=f1e131] [cursor=pointer]:
                - /url: index.php?route=information/contact
            - listitem [ref=f1e132]:
              - link "Returns" [ref=f1e133] [cursor=pointer]:
                - /url: index.php?route=account/return/add
            - listitem [ref=f1e134]:
              - link "Site Map" [ref=f1e135] [cursor=pointer]:
                - /url: index.php?route=information/sitemap
        - generic [ref=f1e136]:
          - heading "Extras" [level=5] [ref=f1e137]
          - list [ref=f1e138]:
            - listitem [ref=f1e139]:
              - link "Brands" [ref=f1e140] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer
            - listitem [ref=f1e141]:
              - link "Gift Certificates" [ref=f1e142] [cursor=pointer]:
                - /url: index.php?route=account/voucher
            - listitem [ref=f1e143]:
              - link "Affiliate" [ref=f1e144] [cursor=pointer]:
                - /url: index.php?route=affiliate/login
            - listitem [ref=f1e145]:
              - link "Specials" [ref=f1e146] [cursor=pointer]:
                - /url: index.php?route=product/special
        - generic [ref=f1e147]:
          - heading "My Account" [level=5] [ref=f1e148]
          - list [ref=f1e149]:
            - listitem [ref=f1e150]:
              - link "My Account" [ref=f1e151] [cursor=pointer]:
                - /url: index.php?route=account/account
            - listitem [ref=f1e152]:
              - link "Order History" [ref=f1e153] [cursor=pointer]:
                - /url: index.php?route=account/order
            - listitem [ref=f1e154]:
              - link "Wish List" [ref=f1e155] [cursor=pointer]:
                - /url: index.php?route=account/wishlist
            - listitem [ref=f1e156]:
              - link "Newsletter" [ref=f1e157] [cursor=pointer]:
                - /url: index.php?route=account/newsletter
      - separator [ref=f1e158]
      - paragraph [ref=f1e159]:
        - text: Powered By
        - link "OpenCart" [ref=f1e160] [cursor=pointer]:
          - /url: http://www.opencart.com/
        - text: Your Store © 2026
```

# Test source

```ts
  1   | /**
  2   |  * Test Case: OpenCart customer and shopping flows
  3   |  *
  4   |  * Tags: @master @sanity @regression @web
  5   |  *
  6   |  * Steps:
  7   |  * 1) Validate registration
  8   |  * 2) Validate login success and failure
  9   |  * 3) Validate logout
  10  |  * 4) Validate product search and cart
  11  |  * 5) Run an end-to-end shopping journey
  12  |  */
  13  | 
  14  | import { test, expect } from '../../fixtures/pageFixtures';
  15  | import { RandomDataUtil } from '../../utils/dataGenerator';
  16  | import { Helper } from '../../utils/helper';
  17  | 
  18  | test('Customer registration completes successfully @master @sanity @regression @web', async ({ homePage, registerPage }) => {
  19  |     const email = `playwright.${Date.now()}@example.com`;
  20  |     const password = 'Test@123';
  21  | 
  22  |     await test.step('1) Navigate to the registration page', async () => {
  23  |         await homePage.clickRegister();
  24  |         expect(await registerPage.isRegistrationPageVisible()).toBeTruthy();
  25  |     });
  26  | 
  27  |     await test.step('2) Complete registration with unique data', async () => {
  28  |         await registerPage.completeRegistration({
  29  |             firstName: RandomDataUtil.getFirstName(),
  30  |             lastName: RandomDataUtil.getLastName(),
  31  |             email,
  32  |             telephone: '1234567890',
  33  |             password,
  34  |         });
  35  |     });
  36  | 
  37  |     await test.step('3) Verify registration success and account navigation', async () => {
  38  |         expect(await registerPage.isSuccessVisible()).toBeTruthy();
  39  |         expect(await registerPage.isAccountNavigationVisible()).toBeTruthy();
  40  |         console.log(`✅ Registered customer: ${email}`);
  41  |     });
  42  | });
  43  | 
  44  | test('Valid customer login reaches My Account @master @sanity @regression @web', async ({ homePage, loginPage, accountPage }) => {
  45  |     const { email, password } = Helper.getLoginDetails();
  46  | 
  47  |     await test.step('1) Navigate to the login page', async () => {
  48  |         await homePage.clickLogin();
  49  |         expect(await loginPage.isLoginPageVisible()).toBeTruthy();
  50  |     });
  51  | 
  52  |     await test.step('2) Submit valid credentials', async () => {
  53  |         await loginPage.login(email, password);
  54  |     });
  55  | 
  56  |     await test.step('3) Verify the My Account dashboard', async () => {
  57  |         expect(await accountPage.isMyAccountPageVisible()).toBeTruthy();
  58  |     });
  59  | });
  60  | 
  61  | test('Invalid customer login is rejected @master @sanity @regression @web', async ({ homePage, loginPage }) => {
  62  |     await test.step('1) Navigate to the login page', async () => {
  63  |         await homePage.clickLogin();
> 64  |         expect(await loginPage.isLoginPageVisible()).toBeTruthy();
      |                                                      ^ Error: expect(received).toBeTruthy()
  65  |     });
  66  | 
  67  |     await test.step('2) Submit invalid credentials', async () => {
  68  |         await loginPage.login(`invalid.${Date.now()}@example.com`, 'Invalid@123');
  69  |     });
  70  | 
  71  |     await test.step('3) Verify the warning and unsuccessful authentication', async () => {
  72  |         const warning = await loginPage.getWarningText();
  73  |         expect(warning).toContain('Warning: No match for E-Mail Address and/or Password.');
  74  |         expect(await loginPage.isLoginPageVisible()).toBeTruthy();
  75  |     });
  76  | });
  77  | 
  78  | test('Customer logout completes successfully @master @sanity @regression @web', async ({ homePage, loginPage, accountPage, logoutPage }) => {
  79  |     const { email, password } = Helper.getLoginDetails();
  80  | 
  81  |     await test.step('1) Log in with valid credentials', async () => {
  82  |         await homePage.clickLogin();
  83  |         await loginPage.login(email, password);
  84  |         expect(await accountPage.isMyAccountPageVisible()).toBeTruthy();
  85  |     });
  86  | 
  87  |     await test.step('2) Open the logout option', async () => {
  88  |         await accountPage.clickLogout();
  89  |         expect(await logoutPage.isLogoutPageVisible()).toBeTruthy();
  90  |     });
  91  | 
  92  |     await test.step('3) Continue and verify authenticated options are gone', async () => {
  93  |         await logoutPage.clickContinue();
  94  |         expect(await homePage.isLogoutVisible()).toBeFalsy();
  95  |     });
  96  | });
  97  | 
  98  | test('Product search returns the expected product @master @sanity @regression @web', async ({ homePage, searchPage }) => {
  99  |     const productName = 'MacBook';
  100 | 
  101 |     await test.step('1) Search for a known product', async () => {
  102 |         await homePage.search(productName);
  103 |     });
  104 | 
  105 |     await test.step('2) Verify search results and product name', async () => {
  106 |         expect(await searchPage.isSearchResultsVisible()).toBeTruthy();
  107 |         expect(await searchPage.hasProduct(productName)).toBeTruthy();
  108 |     });
  109 | });
  110 | 
  111 | test('Selected product is added to the cart with the expected quantity @master @sanity @regression @web', async ({ homePage, searchPage, productPage, cartPage }) => {
  112 |     const productName = 'MacBook';
  113 |     const quantity = 2;
  114 | 
  115 |     await test.step('1) Search and open the product', async () => {
  116 |         await homePage.search(productName);
  117 |         await searchPage.openProduct(productName);
  118 |         expect(await productPage.isProductDetailsVisible(productName)).toBeTruthy();
  119 |     });
  120 | 
  121 |     await test.step('2) Set quantity and add to cart', async () => {
  122 |         await productPage.setQuantity(quantity);
  123 |         await productPage.addToCart();
  124 |         expect(await productPage.isSuccessVisible()).toBeTruthy();
  125 |     });
  126 | 
  127 |     await test.step('3) Open cart and verify product, quantity, and price', async () => {
  128 |         await productPage.openCart();
  129 |         expect(await cartPage.isCartVisible()).toBeTruthy();
  130 |         expect(await cartPage.hasProduct(productName)).toBeTruthy();
  131 |         expect(await cartPage.getQuantity()).toBe(String(quantity));
  132 |         expect(await cartPage.getUnitPrice()).toBe('$602.00');
  133 |         expect(await cartPage.getLineTotal()).toBe('$1,204.00');
  134 |         expect(await cartPage.getTotalsText()).toContain('Total: $1,204.00');
  135 |     });
  136 | });
  137 | 
  138 | test('Complete registration, re-login, search, and cart journey succeeds @master @sanity @regression @end-to-end @web', async ({ homePage, registerPage, accountPage, loginPage, logoutPage, searchPage, productPage, cartPage }) => {
  139 |     const email = `e2e.${Date.now()}@example.com`;
  140 |     const password = 'Test@123';
  141 |     const productName = 'MacBook';
  142 |     const quantity = 2;
  143 | 
  144 |     await test.step('1) Register a unique customer', async () => {
  145 |         await homePage.clickRegister();
  146 |         await registerPage.completeRegistration({
  147 |             firstName: RandomDataUtil.getFirstName(),
  148 |             lastName: RandomDataUtil.getLastName(),
  149 |             email,
  150 |             telephone: '1234567890',
  151 |             password,
  152 |         });
  153 |         expect(await registerPage.isSuccessVisible()).toBeTruthy();
  154 |     });
  155 | 
  156 |     await test.step('2) Log out and log back in', async () => {
  157 |         await accountPage.clickLogout();
  158 |         expect(await logoutPage.isLogoutPageVisible()).toBeTruthy();
  159 |         await logoutPage.clickContinue();
  160 |         await homePage.clickLogin();
  161 |         await loginPage.login(email, password);
  162 |         expect(await accountPage.isMyAccountPageVisible()).toBeTruthy();
  163 |     });
  164 | 
```