
# 📄 Product Requirements Document (PRD)

## 🧭 Product Title
**Cashflow Tracker App**

## 📝 Overview
A cross-platform personal finance tracking app that enables users to monitor their cash movement by importing transactions from MAE, Touch 'n Go (TNG), and UOB TMRW MY accounts. The app provides categorized breakdowns, customizable tagging, and visual summaries of income and spending across devices.

---

## 🎯 Goals
- Help users understand their monthly cash inflows and outflows
- Allow manual data import while maintaining a clear and intuitive experience
- Provide insightful summaries of financial activity by category and time

---

## 👥 Target Users
- General consumers interested in basic personal finance tracking
- Users in Malaysia, especially those using MAE, TNG, and UOB TMRW MY
- Users concerned with security and preferring manual uploads initially

---

## 🛠️ Core Features

### 1. **Account & Sync**
- User registration (email + password)
- Cloud-based data syncing across devices
- Encrypted storage for all user data (in transit and at rest)

### 2. **Data Import**
- Users manually upload statements monthly from:
  - **MAE** (bank app)
  - **Touch 'n Go eWallet**
  - **UOB TMRW MY** (credit card)
- Supported formats: CSV and PDF (future OCR optional)

### 3. **Categorization**
- Predefined categories:
  - Food, Entertainment, Games, Insurance, Loan Payment, Internal Transfers, Clothing, Grocery & Households, Petrol, Repairs & Maintenance
- Users can:
  - Create custom categories
  - Rename/delete existing categories

### 4. **Dashboard**
- **Category breakdown list** with totals and percentages
- **Visual summary** via pie/donut chart
- **Full transaction list**, sortable by:
  - Date (asc/desc)
  - Category
  - Amount

### 5. **Transaction Management**
- Income and expenses are both tracked
- Users can:
  - Edit description
  - Change category
  - Add notes
  - Tag transactions (future)
- Inflows are marked distinctly from outflows
- Internal transfers can be excluded from net cashflow

### 6. **Filtering**
- Filter transactions by:
  - Date range (e.g., last 30 days, custom)
  - Category

### 7. **Notifications**
- Monthly reminder to upload latest statements
- Daily notifications until upload is complete

---

## 📱 Platforms
- **Mobile**: iOS and Android (built with React Native or Flutter)
- **Web**: Responsive web dashboard (React.js or similar)

---

## 🔐 Security & Privacy
- No third-party account credentials are stored
- Manual uploads only (no auto-sync)
- End-to-end encryption
- No data shared without user consent

---

## 🔄 Non-Functional Requirements
- Fast load time on mobile and web
- Offline access to previously synced data
- Scalable backend to handle growth

---

## 🚫 Out of Scope (for V1)
- Automatic account integration (e.g., via Plaid or Open Banking)
- Budgeting tools
- AI spending suggestions
- Currency conversion
- PDF or CSV data export
- Admin panel

---

## ✅ Success Criteria
- User can complete setup and upload within 5 minutes
- User sees clear summary of cashflow within dashboard
- At least 80% of users return monthly for updates

---

## **Step 1: Firebase Project Setup & Data Model**

### **A. Firebase Setup**
1. **Create a Firebase project** at https://console.firebase.google.com/
2. **Enable:**
   - Authentication (Email/Password)
   - Firestore Database
   - Cloud Functions (for notifications)
   - Cloud Messaging (for push notifications)
3. **Download service account credentials** for local development (if needed).

---

### **B. Firestore Data Model (Collections & Example Documents)**

#### **users**
```json
{
  "uid": "firebase-uid",
  "email": "user@example.com",
  "settings": {
    "notificationsEnabled": true
  },
  "encryptionSalt": "base64string"
}
```

#### **categories**
```json
{
  "categoryId": "uuid",
  "userId": "firebase-uid",
  "name": "Food",
  "type": "default", // or "custom"
  "parentId": null, // or another categoryId if merged
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

#### **transactions**
```json
{
  "transactionId": "uuid",
  "userId": "firebase-uid",
  "encryptedData": "base64string",
  "categoryId": "uuid",
  "date": "timestamp",
  "amount": 123.45,
  "type": "inflow", // or "outflow"
  "isInternalTransfer": false,
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

---

## **Step 2: Monorepo/Repo Structure**

**Recommended structure:**
```
Cashflow/
  backend/         # Cloud Functions, shared logic
  mobile/          # React Native app
  web/             # React.js app
  shared/          # CSV parsing, encryption, business logic (JS/TS)
  cashflow_tracker_prd.md
```

---

## **Step 3: Initial Code Scaffolding**

### **A. Shared Logic (CSV Parsing & Encryption)**
- Use TypeScript for type safety and code sharing.
- Implement:
  - Flexible CSV parser (e.g., using `papaparse`)
  - Encryption utilities (e.g., using `crypto-js` or Web Crypto API)

### **B. Mobile App (React Native + Expo)**
- Scaffold with `npx create-expo-app mobile`
- Install Firebase SDK, navigation, and charting libraries
- Implement:
  - Auth screens (email/password)
  - CSV import (using DocumentPicker)
  - Dashboard (charts, lists)
  - Push notification setup

### **C. Web App (React.js)**
- Scaffold with `npx create-react-app web --template typescript`
- Install Firebase SDK, Material UI, charting libraries
- Implement:
  - Auth screens
  - CSV import
  - Dashboard

### **D. Backend (Cloud Functions)**
- Scaffold with `firebase init functions`
- Implement:
  - Scheduled function to check for missing uploads
  - Trigger push notifications via FCM

---

## **Step 4: Coding Order**

1. **Shared:**
   - CSV parser (with column mapping)
   - Encryption/decryption utilities

2. **Mobile/Web:**
   - Auth flow (register/login)
   - CSV import & mapping UI
   - Transaction upload (with encryption)
   - Dashboard (fetch, decrypt, visualize)
   - Category management (CRUD, merge)
   - Notification opt-in/out

3. **Backend:**
   - Cloud Function for reminders
   - FCM integration

---

## **Step 5: Testing**
- Unit tests for CSV parsing and encryption logic (in `shared/`)
- Integration tests for auth and data flows

---

### **Would you like to start with:**
- The **shared CSV parsing and encryption utilities** (recommended first step)?
- The **mobile/web app scaffolding**?
- Or another area?

**Let me know your preferred starting point, and I’ll provide focused, high-quality code and explanations!**
