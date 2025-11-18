# Subscription Tracker API

A lightweight, efficient, and secure **RESTful API** designed to help users track and manage their subscriptions in one place. The **Subscription Tracker API** enables developers to integrate subscription management features into their apps, dashboards, or automation tools.
<img width="1910" height="1025" alt="Screenshot 2025-11-12 160703" src="https://github.com/user-attachments/assets/2b6285a6-0eb0-48bc-97be-161bc64e5ebe" />
<img width="1912" height="1058" alt="Screenshot 2025-11-12 162416" src="https://github.com/user-attachments/assets/9dca68a5-b596-44af-ae9f-3f5ba5d00f89" />
<img width="1900" height="988" alt="Screenshot 2025-11-11 145329 - Copy" src="https://github.com/user-attachments/assets/c5f361eb-c7f1-44cf-86d5-5e391fa8889b" />
<img width="1918" height="1073" alt="Screenshot 2025-11-11 131330" src="https://github.com/user-attachments/assets/341bfd0c-7db2-450f-9f0a-2ff7a4e39d4e" />




## 📌 Overview

This API allows users to:

* Add and manage subscriptions
* Track renewal dates
* Get alerts for upcoming renewals
* Calculate total monthly and yearly costs
* Categorize subscriptions by type (Entertainment, Utilities, SaaS, etc.)
* Manage user accounts securely

## 🚀 Features

* **CRUD operations** for subscriptions
* **User authentication** (JWT-based)
* **Cost analysis** (monthly & annual)
* **Renewal reminders support**
* **Category-based filtering**
* **RESTful endpoints** for easy integration
* **MongoDB Atlas** database support
* **Error handling & validation** built-in

## 🏗️ Tech Stack

* **Backend:** Node.js / Express
* **Database:** MongoDB / MongoDB Atlas
* **Auth:** JWT, bcrypt
* **Tools:** Postman / Supertest for testing



## 🔌 API Endpoints

### Auth

| Method | Endpoint             | Description             |
| ------ | -------------------- | ----------------------- |
| POST   | `/api/auth/register` | Register a new user     |
| POST   | `/api/auth/login`    | Log in user & get token |

### Subscriptions

| Method | Endpoint                 | Description                    |
| ------ | ------------------------ | ------------------------------ |
| GET    | `/api/subscriptions`     | Get all subscriptions for user |
| POST   | `/api/subscriptions`     | Add new subscription           |
| GET    | `/api/subscriptions/:id` | Get subscription by ID         |
| PUT    | `/api/subscriptions/:id` | Update subscription            |
| DELETE | `/api/subscriptions/:id` | Delete subscription            |

## ⚙️ Installation

1. Clone the repo:

```bash
git clone https://github.com/your-username/subscription-tracker-api.git
```

2. Install dependencies:

```bash
npm install
```

3. Add your environment variables in `.env`:

```
MONGO_URI=your-mongodb-atlas-uri
JWT_SECRET=your-secret
PORT=5000
```

4. Start server:

```bash
npm run dev
```

## 🧪 Testing

To run automated tests:

```bash
npm test
```

##charlesmarxist2@gmail.com

Clean. Simple. Reliable. Your all-in-one subscription management API.
