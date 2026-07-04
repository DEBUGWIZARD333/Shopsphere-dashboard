# Thunder Client - POST Methods for Dashboard

## POST Request 1: Create Single Order

**Step 1: Open Thunder Client**
- Click **+ New Request**
- Name it: `Create Single Order`

**Step 2: Fill Request Details**
- **URL:** `http://localhost:5000/api/orders`
- **Method:** SELECT `POST` from dropdown

**Step 3: Add Headers**
- Click **Headers** tab
- Add two rows:
  
  | Key | Value |
  |-----|-------|
  | Content-Type | application/json |
  | Authorization | Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... |

**Step 4: Add Body**
- Click **Body** tab
- Select **Raw** (or **JSON** option if available)
- Paste this JSON and replace `REPLACE_USER_ID` with actual user ID:

```json
{
  "product": "Gaming Mouse",
  "amount": 89,
  "status": "completed",
  "userId": "695bdc021d293ab06c56b618"
}
```

**Step 5: Click Send**
- Response will show created order with `_id`, timestamp, etc.

---

## POST Request 2: Bulk Create Multiple Orders

**Step 1: Open Thunder Client**
- Click **+ New Request**
- Name it: `Bulk Create Orders`

**Step 2: Fill Request Details**
- **URL:** `http://localhost:5000/api/orders/bulk`
- **Method:** SELECT `POST` from dropdown

**Step 3: Add Headers**
- Click **Headers** tab
- Add two rows:

  | Key | Value |
  |-----|-------|
  | Content-Type | application/json |
  | Authorization | Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... |

**Step 4: Add Body**
- Click **Body** tab
- Select **Raw** (or **JSON** option)
- Paste this JSON (replace user IDs with real ones):

```json
{
  "orders": [
    {
      "product": "USB-C Cable",
      "amount": 35,
      "status": "completed",
      "userId": "695bdc021d293ab06c56b619"
    },
    {
      "product": "Monitor Stand",
      "amount": 55,
      "status": "completed",
      "userId": "695bdc021d293ab06c56b61a"
    },
    {
      "product": "Desk Lamp",
      "amount": 42,
      "status": "completed",
      "userId": "695bdc021d293ab06c56b618"
    }
  ]
}
```

**Step 5: Click Send**
- Response: `{ "count": 3 }`
- All 3 orders created in database

---

## Quick Reference: Valid Status Values

When creating orders, use one of these **status** values:
- `"completed"` — Order finished
- `"pending"` — Order waiting
- `"cancelled"` — Order cancelled

---

## Quick Reference: Customer User IDs

Copy these IDs when filling `userId` field:

```
Alice Johnson:  695bdc021d293ab06c56b618
Bob Smith:      695bdc021d293ab06c56b619
Carol Davis:    695bdc021d293ab06c56b61a
```

---

## Example: Step-by-Step Screenshots

### Create Single Order Flow:
1. **URL field:** Paste `http://localhost:5000/api/orders`
2. **Method:** Click dropdown → Select `POST`
3. **Headers tab:** Add Authorization and Content-Type
4. **Body tab:** Paste single order JSON (see above)
5. **Send:** Click Send button (or Ctrl+Enter)
6. **Result:** New order created, shows in response

### Bulk Create Orders Flow:
1. **URL field:** Paste `http://localhost:5000/api/orders/bulk`
2. **Method:** Click dropdown → Select `POST`
3. **Headers tab:** Add Authorization and Content-Type
4. **Body tab:** Paste bulk orders JSON (see above)
5. **Send:** Click Send button
6. **Result:** Multiple orders created, response shows `{ "count": X }`

---

## Verification After Creating Orders

Run these GET requests to verify:

**GET All Orders:**
- URL: `http://localhost:5000/api/orders`
- Method: `GET`
- Headers: `Authorization: Bearer YOUR_TOKEN`
- See all orders including newly created ones

**GET Total Revenue:**
- URL: `http://localhost:5000/api/orders/analytics/revenue`
- Method: `GET`
- Headers: `Authorization: Bearer YOUR_TOKEN`
- Total should increase after creating completed orders

**GET Top Customers:**
- URL: `http://localhost:5000/api/orders/analytics/top-customers`
- Method: `GET`
- Headers: `Authorization: Bearer YOUR_TOKEN`
- Top customers totals updated

---

## Dashboard Auto-Updates

After creating orders via Thunder Client:
1. Dashboard at http://localhost:3000 auto-refreshes
2. **Total Revenue card** shows updated amount
3. **Monthly Sales chart** updates with new data
4. **Top Customers list** recalculates
5. **Recent Orders table** shows new orders

---

## Common Errors & Solutions

| Error | Cause | Fix |
|-------|-------|-----|
| `401 Unauthorized` | Missing/wrong Authorization header | Copy fresh token from Login POST request |
| `400 Bad Request` | Invalid JSON syntax | Validate JSON at jsonlint.com |
| `500 Internal Server Error` | Invalid userId | Verify userId exists in database |
| `Cannot POST /api/orders` | Backend not running | Start backend: `node server.js` in backend folder |

---

## Save Orders Template

Save this JSON template for quick reuse:

```json
{
  "product": "PRODUCT_NAME",
  "amount": 0,
  "status": "completed",
  "userId": "REPLACE_WITH_USER_ID"
}
```

Just replace:
- `PRODUCT_NAME` with item name
- `0` with price
- `REPLACE_WITH_USER_ID` with actual user ID
