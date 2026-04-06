# Client Approval App

A React + Vite app for document submission and admin approvals.

## Google Authentication Setup

This project now supports Google Sign-In using Firebase Authentication.

### 1) Create a Firebase project

- Go to Firebase Console and create/select a project.
- In **Authentication → Sign-in method**, enable **Google** provider.
- In **Project settings → General**, add a Web App and copy the Firebase config values.

### 2) Configure environment variables

1. Copy `.env.example` to `.env`.
2. Fill in your Firebase values:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Optional:

- `VITE_ADMIN_EMAILS` (comma-separated email list allowed to sign in as admin via Google)

Example:

`VITE_ADMIN_EMAILS=you@gmail.com,admin@yourcompany.com`

### 3) Authorized domain (for production)

In Firebase Authentication settings, add your deployed domain to **Authorized domains**.

## Local Development

- Install dependencies with `npm install`
- Start dev server with `npm run dev`

## Login Options

- Demo login (email/password) still works for local testing.
- Google login lets you sign in with your personal Gmail.
- If your Gmail is listed in `VITE_ADMIN_EMAILS`, you can access admin role.
