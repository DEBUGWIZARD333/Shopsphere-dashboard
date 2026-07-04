# Thunder Client - Baby Steps Guide (Copy-Paste Ready)

## STEP 1: Login to Get Token

### Request Details
- **Method:** POST
- **URL:** `http://localhost:5000/api/auth/login`
- **Headers:** 
  - Content-Type: application/json

### JSON Body (Copy & Paste)
```json
{
  "email": "admin@shopsphere.com",
  "password": "Admin@123"
}
```

### Expected Response
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NWI3YTg2MWQ4M2YyYTk2ZWZiOGNkNCIsImlhdCI6MTc2NzYxMDg3NiwiZXhwIjoxNzY4MjE1Njc2fQ.xNQOJ6wtN-xR6-sUq8IFYk3Sltxz5mzvD9xHYOTniLk",
  "user": {
    "id": "695b7a861d83f2a96efb8cd4",
    "name": "Admin User",
    "email": "admin@shopsphere.com",
    "role": "admin"
  }
}
```

**👉 COPY THE TOKEN VALUE** (the long string after "token": "...)

---

## STEP 2: Test Analytics - Total Revenue

### Request Details
- **Method:** GET
- **URL:** `http://localhost:5000/api/orders/analytics/revenue`
- **Headers:**
  - Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NWI3YTg2MWQ4M2YyYTk2ZWZiOGNkNCIsImlhdCI6MTc2NzYxMDg3NiwiZXhwIjoxNzY4MjE1Njc2fQ.xNQOJ6wtN-xR6-sUq8IFYk3Sltxz5mzvD9xHYOTniLk`

**Note:** Replace the token with YOUR token from Step 1

### Expected Response
```json
{
  "totalRevenue": 1750
}
```

---

## STEP 3: Test Analytics - Monthly Sales

### Request Details
- **Method:** GET
- **URL:** `http://localhost:5000/api/orders/analytics/monthly`
- **Headers:**
  - Authorization: `Bearer YOUR_TOKEN_HERE`

### Expected Response
```json
[
  {
    "_id": {
      "year": 2025,
      "month": 12
    },
    "total": 370
  },
  {
    "_id": {
      "year": 2026,
      "month": 1
    },
    "total": 1380
  }
]
```

---

## STEP 4: Test Analytics - Top Customers

### Request Details
- **Method:** GET
- **URL:** `http://localhost:5000/api/orders/analytics/top-customers`
- **Headers:**
  - Authorization: `Bearer YOUR_TOKEN_HERE`

### Expected Response
```json
[
  {
    "_id": "695bdc021d293ab06c56b618",
    "total": 1160
  },
  {
    "_id": "695bdc021d293ab06c56b619",
    "total": 440
  },
  {
    "_id": "695bdc021d293ab06c56b61a",
    "total": 150
  }
]
```

---

## STEP 5: Get All Orders

### Request Details
- **Method:** GET
- **URL:** `http://localhost:5000/api/orders`
- **Headers:**
  - Authorization: `Bearer YOUR_TOKEN_HERE`

### Expected Response (Array of 7 orders)
```json
[
  {
    "_id": "695bdc0e040afcee9793b137",
    "userId": "695bdc021d293ab06c56b618",
    "product": "Laptop",
    "amount": 250,
    "status": "completed",
    "createdAt": "2025-12-10T10:00:00.000Z",
    "updatedAt": "2025-12-10T10:00:00.000Z"
  },
  {
    "_id": "695bdc0e040afcee9793b138",
    "userId": "695bdc021d293ab06c56b619",
    "product": "Mouse",
    "amount": 120,
    "status": "completed",
    "createdAt": "2025-12-12T11:00:00.000Z",
    "updatedAt": "2025-12-12T11:00:00.000Z"
  }
  // ... 5 more orders
]
```

---

## STEP 6: Create a Single Order

### Request Details
- **Method:** POST
- **URL:** `http://localhost:5000/api/orders`
- **Headers:**
  - Content-Type: application/json
  - Authorization: `Bearer YOUR_TOKEN_HERE`

### JSON Body (Copy & Paste - Replace userId)
```json
{
  "product": "Wireless Keyboard",
  "amount": 99,
  "status": "completed",
  "userId": "695bdc021d293ab06c56b618"
}
```

### Expected Response
```json
{
  "_id": "695bdc5e040afcee9793b13f",
  "userId": "695bdc021d293ab06c56b618",
  "product": "Wireless Keyboard",
  "amount": 99,
  "status": "completed",
  "createdAt": "2026-01-05T20:30:00.000Z",
  "updatedAt": "2026-01-05T20:30:00.000Z"
}
```

---

## STEP 7: Create Multiple Orders (Bulk)

### Request Details
- **Method:** POST
- **URL:** `http://localhost:5000/api/orders/bulk`
- **Headers:**
  - Content-Type: application/json
  - Authorization: `Bearer YOUR_TOKEN_HERE`

### JSON Body (Copy & Paste - Replace userIds)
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
      "product": "Desk Organizer",
      "amount": 28,
      "status": "pending",
      "userId": "695bdc021d293ab06c56b618"
    }
  ]
}
```

### Expected Response
```json
{
  "count": 3
}
```

---

## Quick Customer IDs Reference

Use these IDs when creating orders (replace `userId` in JSON bodies):

```
Alice Johnson:  695bdc021d293ab06c56b618
Bob Smith:      695bdc021d293ab06c56b619
Carol Davis:    695bdc021d293ab06c56b61a
```

---

## In Thunder Client - Step by Step

1. **Click** + (New Request)
2. **Paste URL** in the URL field
3. **Select Method** (GET/POST) from dropdown
4. **Click Headers tab** → Add Authorization header (for GET requests)
5. **Click Body tab** → Paste JSON (for POST requests)
6. **Click Send** or press Ctrl+Enter
7. **See Response** at bottom

---

## Common Issues & Fixes

| Error | Fix |
|-------|-----|
| `401 Unauthorized` | Missing/wrong Authorization header. Copy correct token from Step 1 |
| `400 Bad Request` | Check JSON syntax. Use online JSON validator |
| `404 Not Found` | Check URL spelling. Backend must be running on port 5000 |
| `500 Server Error` | Check userId is correct. Must exist in database |

---

## Verify in Dashboard

After creating orders:
1. Open http://localhost:3000
2. Login with admin@shopsphere.com / Admin@123
3. You should see updated totals:
   - Total Revenue increases
   - Monthly chart updates
   - Top Customers updates
   - Recent Orders table shows new orders
