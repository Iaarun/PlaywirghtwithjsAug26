# PlaywirghtwithjsAug26

A JavaScript learning and Playwright practice repository. It includes JavaScript exercises, browser automation examples, a page-object-model web test framework, API tests, and Bruno API collections.

## Project flow

1. Learn JavaScript fundamentals and object-oriented concepts from the examples in `jscode/` and `revise/`.
2. Practise browser automation patterns and Playwright features in `playwrightscripts/`.
3. Use the page-object-model framework in `playwrightwebframework/` to run reusable UI tests against the Demo Web Shop.
4. Run API tests in `playwrightapiscripts/` against a local mock API served from the employee JSON data file.
5. Explore or send API requests from the Bruno collections in `brunoapitestcollection/`.
6. Review Playwright HTML reports and failure artifacts generated in the relevant project folders.

## Folder structure

```text
.
|-- README.md
|-- package.json                   # Root JavaScript dependencies; no root test script
|-- jscode/                        # JavaScript fundamentals, practice programs, JSON and Excel data
|-- revise/                        # Additional JavaScript and OOP practice examples
|-- brunoapitestcollection/        # Bruno collections, local API JSON data, and request definitions
|   `-- localapiserver/
|-- playwrightscripts/             # Playwright learning tests and examples
|   `-- tests/
|-- playwrightapiscripts/          # Playwright API tests, config, and GitHub Actions workflow
|   `-- tests/
|-- playwrightwebframework/        # Demo Web Shop UI automation using page objects and fixtures
|   |-- data/                      # Product test data
|   |-- fixtures/                  # Extended Playwright fixtures
|   |-- pages/                     # Shop, product, and cart page objects
|   `-- tests/                     # Search and cart tests
|-- playwright-report/             # Generated HTML report output (when created)
`-- test-results/                  # Generated test results, traces, and failure artifacts
```

Each Playwright subproject has its own `package.json`, lockfile, and configuration. Install and run each one from its own directory. The root `package.json` provides shared/root dependencies but does not define a test command.

## Requirements and packages

- Node.js (LTS recommended) and npm
- Playwright's Chromium browser for the UI test projects
- Optional: Bruno desktop app to import and run the `.yml` API collections
- Optional: `json-server` to serve the local employee API for the API tests

Packages declared in the repository:

| Location | Packages |
|---|---|
| Root | `playwright`, `@faker-js/faker` |
| `playwrightscripts/` | `@playwright/test`, `@types/node` |
| `playwrightapiscripts/` | `@playwright/test`, `@types/node` |
| `playwrightwebframework/` | `@playwright/test`, `@types/node` |

Install the root dependencies if you need the root JavaScript examples or dependencies:

```powershell
npm ci
```

Then install dependencies separately for the Playwright project you want to run:

```powershell
cd .\playwrightscripts
npm ci
npx playwright install chromium
```

Repeat `npm ci` in `playwrightwebframework/` or `playwrightapiscripts/` before running that project. Install Chromium in the UI projects (`playwrightscripts/` and `playwrightwebframework/`); the API tests do not require a browser.

## How to execute

Run JavaScript examples from the repository root with Node.js. For example:

```powershell
node .\jscode\_001basic.js
```

### Playwright learning examples

From `playwrightscripts/`:

```powershell
cd .\playwrightscripts
npm ci
npx playwright install chromium
npm test
```

To run a specific spec, for example:

```powershell
npx playwright test tests\basictest.spec.js
```

This folder is a collection of learning exercises against several public demo sites, rather than a single end-to-end suite. `tests/randomdata.spec.js` currently uses `test.only`, which filters the run to that focused test. Remove `.only` when you intend to run the other specs; after doing so, note that some practice tests may need their demo-site setup or placeholder values adjusted.

### Demo Web Shop page-object tests

From `playwrightwebframework/`:

```powershell
cd .\playwrightwebframework
npm ci
npx playwright install chromium
npx playwright test
```

Run one test file or only the smoke-tagged test:

```powershell
npx playwright test tests\search.spec.js
npx playwright test --grep @smoke
```

The configured base URL is `https://demowebshop.tricentis.com/`. The browser is configured to run visibly (not headless), so the test opens Chromium.

### API tests and local mock server

The API tests use `http://localhost:3000` and employee records from `brunoapitestcollection/employee.json`. Start the mock server from the repository root in one PowerShell window:

```powershell
npx --yes json-server@0.17.4 --watch .\brunoapitestcollection\employee.json --port 3000
```

In a second PowerShell window, run the tests:

```powershell
cd .\playwrightapiscripts
npm ci
npx playwright test
```

The API spec checks that `GET /employees` succeeds with HTTP 200 and sends a `POST /employees` request. The POST test currently prints the response but does not assert its status or response body. The local JSON file is updated by successful POST requests, so test data may accumulate between runs.

### Reports

Playwright creates reports and test artifacts in the project where the tests run. In `playwrightscripts/`, use:

```powershell
npm run test:report
npm run show:report
```

For the API and web-framework projects, generate and open the HTML report with:

```powershell
npx playwright test --reporter=html
npx playwright show-report
```

Failure screenshots, videos, and traces depend on each project's `playwright.config.js` settings. Test results are written under `test-results/` and HTML reports under `playwright-report/`.

## Demo Web Shop testcase catalog

The following six cases document the functional scenarios for https://demowebshop.tricentis.com/. They are a manual testcase catalog in this README; they are **not all implemented as executable Playwright tests**. The executable page-object suite currently covers laptop search and adding a laptop to the cart; see `playwrightwebframework/tests/`.

| Test Case ID | Module | Test Type | Priority | Objective |
|---|---|---|---|---|
| TC_REG_001 | Registration | Positive / Functional | High | Register a user with valid details |
| TC_LOG_002 | Authentication | Negative | High | Reject invalid or unregistered login credentials |
| TC_SRCH_003 | Search | Positive / Functional | Medium | Find a valid product by name |
| TC_CART_004 | Shopping Cart | Positive / Functional | High | Add two products and verify cart quantity and subtotal |
| TC_CHK_005 | Checkout & Orders | Positive / End-to-End | Critical | Complete checkout using Cash On Delivery |
| TC_SRCH_NEG_001 | Search | Negative | Medium | Handle special characters and a non-existent search term |

### TC_REG_001 - User Registration

**Preconditions:** The user is on the home page and is not logged in.

**Test data:** Gender: `Male`; First Name: `John`; Last Name: `Doe`; Email: `johndoe_test123@example.com`; Password and Confirm Password: `Test@1234`.

1. Click **Register** in the top navigation.
2. Select the **Male** radio button.
3. Enter first name, last name, and a unique email address.
4. Enter and confirm the password.
5. Click **Register**.

**Expected result:** Registration succeeds and displays `Your registration completed`; the user's email appears in the header. Use a new email address when repeating this case.

### TC_LOG_002 - Invalid Login

**Preconditions:** The user can open the Login page.

**Test data:** Email: `invalid_user_999@test.com`; Password: `WrongPass123`.

1. Click **Log in** in the header.
2. Enter the invalid email and password.
3. Click **Log in**.

**Expected result:** Login is rejected with `Login was unsuccessful. Please correct the errors and try again. No customer account found`.

### TC_SRCH_003 - Valid Product Search

**Preconditions:** The user is on a store page with the search bar visible.

**Test data:** Search keyword: `Computing and Internet`.

1. Enter `Computing and Internet` in the search box.
2. Click **Search** or press Enter.

**Expected result:** The results include the matching product with its thumbnail, price, and rating.

### TC_CART_004 - Shopping Cart Quantity

**Preconditions:** The user is on the `Fiction` product page and the cart is empty.

**Test data:** Product: `Fiction`; Unit price: `$24.00`; Quantity: `2`.

1. Open **Books**, then select **Fiction**.
2. Change quantity from `1` to `2`.
3. Click **Add to cart**.
4. Open the **Shopping cart**.

**Expected result:** A success notification appears, the header shows `Shopping cart (2)`, and the cart shows quantity `2`, unit price `$24.00`, and subtotal `$48.00`.

### TC_CHK_005 - COD Checkout

**Preconditions:** The user is logged in and has at least one item in the cart.

**Test data:** Country: `United States`; State: `New York`; City: `Albany`; Address: `123 Demo St`; ZIP: `12201`; Phone: `1234567890`; Shipping: `Ground (0.00)`; Payment: `Cash On Delivery (COD)`.

1. Open the Shopping cart and accept the terms of service.
2. Click **Checkout**.
3. Select or enter the billing address and click **Continue**.
4. Select the shipping address and click **Continue**.
5. Select **Ground** shipping and click **Continue**.
6. Select **Cash On Delivery (COD)** and click **Continue**.
7. Review payment information and click **Continue**.
8. Review the order and click **Confirm**.

**Expected result:** Checkout advances through each step and places the order. A success confirmation and generated order number are displayed.

### TC_SRCH_NEG_001 - Invalid Product Search

**Preconditions:** The user is on the home or catalog page with the search bar visible.

**Test data:** Search keyword: `!@#$%^&*()_xyznonexistent`.

1. Enter the keyword in the search box.
2. Click **Search** or press Enter.
3. Inspect the results.

**Expected result:** The application does not return an HTTP 500 error or crash; no products are listed, and the message `No products were found that matched your criteria.` is displayed.

## JavaScript practice resources

- [W3Schools JavaScript practice](https://www.w3schools.com/practice/practice_javascript.php)
- [JavaScript star pattern programs](https://jsstarpattern.onrender.com/)
- [Functional programming practice](https://gist.github.com/bigsergey/b57c566494d0263da1721425e2846d65)
- [JavaScript array exercises](https://www.geeksforgeeks.org/javascript/javascript-array-exercise/)
- [HackerRank: 10 Days of JavaScript](https://www.hackerrank.com/domains/tutorials/10-days-of-javascript)
- [Code Basics JavaScript](https://code-basics.com/languages/javascript/lessons/hello-world)

Practice prompts also included in the repository:

- Write a program to calculate a student's grade based on marks.
- Convert `"Sachin tEnDulkar"` to title case: `"Sachin Tendulkar"`.
- Create a `Circle` class that accepts a radius and calculates the circle's area.


# 60 JavaScript Array and String Interview Questions

## Array Questions

1. Find the maximum value in an array. - Easy
2. Find the minimum value in an array. - Easy
3. Calculate the sum of array elements. - Easy
4. Calculate the average of array elements. - Easy
5. Reverse an array. - Easy
6. Remove duplicate values from an array. - Easy
7. Count the frequency of each array element. - Easy
8. Find the second largest value in an array. - Easy
9. Find the second smallest value in an array. - Easy
10. Move all zeroes to the end of an array. - Easy
11. Find two elements whose sum equals a target value. - Easy
12. Merge two sorted arrays. - Easy
13. Find the intersection of two arrays. - Easy
14. Find the union of two arrays. - Easy
15. Flatten a nested array. - Easy
16. Rotate an array to the right by a given number of positions. - Medium
17. Find the missing number in an array containing 0 to n. - Easy
18. Find duplicate values in an array. - Easy
19. Find the first non-repeating element in an array. - Easy
20. Split an array into chunks of a given size. - Easy
21. Find the longest consecutive sequence in an array. - Medium
22. Sort an array of strings by their length. - Easy
23. Return an array containing the product of every element except itself. - Medium
24. Check whether an array is sorted in ascending order. - Easy
25. Remove falsy values from an array. - Easy
26. Find the difference between two arrays. - Easy
27. Partition an array based on a given condition. - Medium
28. Transpose a two-dimensional matrix. - Medium
29. Find the subarray with the maximum sum. - Medium
30. Find the most frequently occurring element in an array. - Easy

## String Questions

31. Reverse a string. - Easy
32. Check whether a string is a palindrome. - Easy
33. Count the vowels in a string. - Easy
34. Count the words in a string. - Easy
35. Count the frequency of each character in a string. - Easy
36. Remove duplicate characters from a string. - Easy
37. Reverse the words in a string. - Easy
38. Convert a string to title case. - Easy
39. Check whether two strings are anagrams. - Easy
40. Find the first non-repeating character in a string. - Easy
41. Find the longest word in a string. - Easy
42. Check whether a string is a rotation of another string. - Easy
43. Remove spaces from a string. - Easy
44. Check whether a string contains only letters and numbers. - Easy
45. Convert a string to upper snake case. - Easy
46. Count occurrences of a substring. - Easy
47. Compress a string using run-length encoding. - Easy
48. Decompress a run-length encoded string. - Easy
49. Check whether brackets in a string are balanced. - Easy
50. Find the length of the longest substring without repeating characters. - Medium
51. Extract numbers from a string. - Easy
52. Replace digits in a string with asterisks. - Easy
53. Convert a string to camel case. - Easy
54. Find the longest palindromic substring. - Medium
55. Convert a string to alternating upper and lower case. - Medium
56. Remove all vowels from a string. - Easy
57. Count the frequency of each word in a string. - Easy
58. Find the most frequently occurring character in a string. - Medium
59. Find the longest common prefix among an array of strings. - Medium
60. Convert a string using the Atbash cipher. - Medium

