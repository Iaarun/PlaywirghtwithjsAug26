# PlaywirghtwithjsAug26

# Javascript practice programms
https://www.w3schools.com/practice/practice_javascript.php
 # star pattern programms
 https://jsstarpattern.onrender.com/

 # functional programm practice
 https://gist.github.com/bigsergey/b57c566494d0263da1721425e2846d65

# Javascript array programs
https://www.geeksforgeeks.org/javascript/javascript-array-exercise/

# Hackerrank
https://www.hackerrank.com/domains/tutorials/10-days-of-javascript

https://code-basics.com/languages/javascript/lessons/hello-world



ques1- deisgn program for the calculating the student grade
 marks 90-100 grade A
 60-90 B
 50-70 C
 35- 50 D 
 leass than 35 fail

 Write a program to converet the sting in the title 
 case  
 "Sachin tEnDulkar" ===>  Sachin Tendulkar

 create a class named circle, define constrcutor to accept the radius value and calculate the area of circle

## Automated Test Cases

Application URL: https://demowebshop.tricentis.com/

Total test cases: 6 (5 positive/functional and 1 negative)

| Test Case ID | Module | Test Type | Priority | Test Case Title / Objective |
|---|---|---|---|---|
| TC_REG_001 | Registration | Positive / Functional | High | Verify successful user registration with valid mandatory and optional details |
| TC_LOG_002 | Authentication | Negative | High | Verify user login fails with invalid or unregistered credentials |
| TC_SRCH_003 | Search | Positive / Functional | Medium | Verify search returns accurate results for a valid product name |
| TC_CART_004 | Shopping Cart | Positive / Functional | High | Verify adding a product updates the cart count and total |
| TC_CHK_005 | Checkout & Orders | Positive / End-to-End | Critical | Verify end-to-end checkout using Cash on Delivery (COD) |
| TC_SRCH_NEG_001 | Search | Negative | Medium | Verify search handles invalid special characters and non-existent keywords |

### TC_REG_001 - User Registration

**Pre-conditions:** The user is on the home page and is not logged in.

**Test data:** Gender: `Male`, First Name: `John`, Last Name: `Doe`, Email: `johndoe_test123@example.com`, Password: `Test@1234`, Confirm Password: `Test@1234`.

1. Click the **Register** link in the top navigation header.
2. Select the **Male** gender radio button.
3. Enter the first name, last name, and a unique email address.
4. Enter the password and confirm password.
5. Click the **Register** button.

**Expected result:** The registration form opens with all fields. The registration is successful and displays `Your registration completed`; the user's email appears in the header.

### TC_LOG_002 - Invalid Login

**Pre-conditions:** The user is on the Login page.

**Test data:** Email: `invalid_user_999@test.com`, Password: `WrongPass123`.

1. Click the **Log in** link in the header.
2. Enter the invalid email.
3. Enter the invalid password.
4. Click the **Log in** button.

**Expected result:** Login is rejected and the error `Login was unsuccessful. Please correct the errors and try again. No customer account found` is displayed.

### TC_SRCH_003 - Valid Product Search

**Pre-conditions:** The user is on any store page with the search bar visible.

**Test data:** Search Keyword: `Computing and Internet`.

1. Click into the top search input box.
2. Enter `Computing and Internet`.
3. Click **Search** or press Enter.

**Expected result:** The search results display the `Computing and Internet` product with the correct thumbnail, price, and rating.

### TC_CART_004 - Shopping Cart Quantity

**Pre-conditions:** The user is on the `Fiction` product details page. The cart is initially empty.

**Test data:** Product: `Fiction`, Item Price: `$24.00`, Quantity: `2`.

1. Open the **Books** category and click **Fiction**.
2. Change the quantity from `1` to `2`.
3. Click **Add to cart**.
4. Click the **Shopping cart** link in the header.

**Expected result:** A notification confirms that the product was added. The header shows `Shopping cart (2)`. The cart displays Fiction with quantity `2`, unit price `$24.00`, and sub-total `$48.00`.

### TC_CHK_005 - COD Checkout

**Pre-conditions:** The user is logged in and has at least one item in the shopping cart.

**Test data:** Billing country: `United States`, State: `New York`, City: `Albany`, Address: `123 Demo St`, Zip: `12201`, Phone: `1234567890`, Shipping: `Ground (0.00)`, Payment: `Cash On Delivery (COD)`.

1. Open the Shopping cart page.
2. Accept the terms of service and click **Checkout**.
3. Select or enter the billing address and click **Continue**.
4. Select the shipping address and click **Continue**.
5. Select **Ground** shipping and click **Continue**.
6. Select **Cash On Delivery (COD)** and click **Continue**.
7. Review the COD payment information and click **Continue**.
8. Review the order summary and click **Confirm**.

**Expected result:** Each checkout step expands and completes in sequence. The order is placed successfully with a confirmation banner and generated order number.

### TC_SRCH_NEG_001 - Invalid Product Search

**Pre-conditions:** The user is on the home page or catalog page with the search bar visible.

**Test data:** Search Keyword: `!@#$%^&*()_xyznonexistent`.

1. Click into the top search input box.
2. Enter `!@#$%^&*()_xyznonexistent`.
3. Click **Search** or press Enter.
4. Inspect the search results.

**Expected result:** The application handles the request without an exception or HTTP 500 error and shows `No products were found that matched your criteria.`.
