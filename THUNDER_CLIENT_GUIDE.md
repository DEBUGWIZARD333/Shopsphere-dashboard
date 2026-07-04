# Thunder Client - Step by Step Guide to Seed MongoDB

## Prerequisites
- Backend running on http://localhost:5000
- Thunder Client installed (VS Code extension)
- ThunderClient.json imported into collections

---

## STEP 1: Login and Get Admin Token

**Request:** Authentication → Login Admin

1. Open Thunder Client
2. Click **Collections** → **ShopSphere API** → **Authentication** → **Login Admin**
3. Click **Send** button (or Ctrl+Enter)
4. Response shows:
   ```json
   {
     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
     "user": { "id": "...", "name": "Admin User", "email": "admin@shopsphere.com", "role": "admin" }
   }
   ```
5. **Copy the entire token value** (long string starting with eyJ...)
6. **Save it** in a text editor temporarily

---

## STEP 2: Update Token in All Requests

Now replace `YOUR_TOKEN_HERE` with the copied token in these requests:

### For Analytics Requests (3 requests):
1. Go to **Collections** → **ShopSphere API** → **Analytics**
2. For each request below, click on it, then:
   - Click **Headers** tab
   - Find `Authorization` row
   - Replace value `Bearer YOUR_TOKEN_HERE` with `Bearer <YOUR_COPIED_TOKEN>`
   - Click **Save**

**Repeat for:**
- Total Revenue
- Monthly Sales
- Top Customers

### For Orders Requests (3 requests):
1. Go to **Collections** → **ShopSphere API** → **Orders**
2. For each request below, click on it:
   - Click **Headers** tab
   - Find `Authorization` row
   - Replace `Bearer YOUR_TOKEN_HERE` with `Bearer <YOUR_COPIED_TOKEN>`
   - Click **Save**

**Repeat for:**
- Get All Orders
- Create Order
- Bulk Create Orders

---

## STEP 3: Get Customer IDs (Already Seeded)

The database already has 3 customers from the seed script:
- Alice Johnson: `695bdc021d293ab06c56b618`
- Bob Smith: `695bdc021d293ab06c56b619`
- Carol Davis: `695bdc021d293ab06c56b61a`

*(Your IDs will differ; get them from the seed output or query the database)*

---

## STEP 4: Test Analytics (View Existing Data)

Now test that seeded data is visible:

1. **Total Revenue**
   - Click: Collections → ShopSphere API → Analytics → **Total Revenue**
   - Click **Send**
   - Expected response: `{ "totalRevenue": 1750 }`

2. **Monthly Sales**
   - Click: Collections → ShopSphere API → Analytics → **Monthly Sales**
   - Click **Send**
   - Expected response:
     ```json
     [
       { "_id": { "year": 2025, "month": 12 }, "total": 370 },
       { "_id": { "year": 2026, "month": 1 }, "total": 1380 }
     ]
     ```

3. **Top Customers**
   - Click: Collections → ShopSphere API → Analytics → **Top Customers**
   - Click **Send**
   - Expected response:
     ```json
     [
       { "_id": "695bdc021d293ab06c56b618", "total": 1160 },
       { "_id": "695bdc021d293ab06c56b619", "total": 440 },
       { "_id": "695bdc021d293ab06c56b61a", "total": 150 }
     ]
     ```

---

## STEP 5: Create a New Order (Optional)

To add more test data:

1. Click: Collections → ShopSphere API → Orders → **Create Order**
2. Click **Body** tab
3. Update the JSON:
   ```json
   {
     "product": "New Laptop",
     "amount": 1500,
     "status": "completed",
     "userId": "695bdc021d293ab06c56b618"
   }
   ```
   *(Replace userId with one of the customer IDs above)*
4. Click **Send**
5. Response shows created order with `_id`, `amount`, `status`, etc.

---

## STEP 6: Bulk Create Orders (Optional)

To add multiple orders at once:

1. Click: Collections → ShopSphere API → Orders → **Bulk Create Orders**
2. Click **Body** tab
3. Update the JSON with real customer IDs:
   ```json
   {
     "orders": [
       {
         "product": "Gaming Mouse",
         "amount": 80,
         "status": "completed",
         "userId": "695bdc021d293ab06c56b619"
       },
       {
         "product": "USB-C Hub",
         "amount": 45,
         "status": "completed",
         "userId": "695bdc021d293ab06c61a"
       }
     ]
   }
   ```
4. Click **Send**
5. Response: `{ "count": 2 }`

---

## STEP 7: Verify All Orders

1. Click: Collections → ShopSphere API → Orders → **Get All Orders**
2. Click **Send**
3. Response shows array of all orders (including newly created ones)

---

## STEP 8: Verify Dashboard Shows Data

1. Open http://localhost:3000
2. Login with:
   - Email: `admin@shopsphere.com`
   - Password: `Admin@123`
3. Dashboard shows:
   - ✅ **Total Revenue card**: $1,750+
   - ✅ **Monthly Sales chart**: Line graph showing Dec 2025 & Jan 2026
   - ✅ **Top Customers list**: Alice, Bob, Carol
   - ✅ **Recent Orders table**: All orders listed

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Invalid credentials" on login | Verify email/password are correct |
| "Authorization required" error | Check token is in Authorization header with `Bearer ` prefix |
| Request shows 404 error | Ensure backend is running on port 5000 |
| Orders not appearing | Verify `userId` exists in Users collection |
| Token expired | Re-run Step 1 to get a new token |

---

## Quick Reference: Customer IDs from Seed

From your seed output, save these IDs:

```
Alice:  695bdc021d293ab06c56b618
Bob:    695bdc021d293ab06c56b619
Carol:  695bdc021d293ab06c56b61a
```

Use these when creating new orders in Thunder Client.
