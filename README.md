# 🔐 Forgot & Reset Password with Session Tracking (Supabase + TypeScript)

## 📌 Overview

This project implements a Forgot Password & Reset Password feature using Supabase Authentication with Session Tracking.

It is built using:

- React (Vite)
- TypeScript
- Supabase (Authentication + PostgreSQL)
- Supabase Session Management

---

## 🚀 Features

### ✅ Forgot Password
- Accepts user email
- Sends password reset link using:
  supabase.auth.resetPasswordForEmail()
- Handles success & error responses
- Basic email validation

### ✅ Reset Password
- Captures reset token from URL
- Updates password using:
  supabase.auth.updateUser()
- Handles expired/invalid token
- Password validation (minimum length)

### ✅ Session Tracking
- Uses:
  supabase.auth.onAuthStateChange()
- Tracks:
  - Session Start Time
  - Session End Time
  - Session Duration (seconds)
- Stores:
  - sessionStart in localStorage
  - userId in localStorage
- Logs session data into Supabase session_logs table

### ✅ Security Considerations
- Environment variables for Supabase keys
- Email validation
- Password validation
- Session expiration handling
- Row Level Security (RLS) enabled
- Database insert error handling

---

## 🗂 Project Structure

src/
│
├── lib/
│   └── supabase.ts
│
├── services/
│   └── authService.ts
│
├── hooks/
│   └── useSessionTracker.ts
│
├── pages/
│   ├── ForgotPassword.tsx
│   └── ResetPassword.tsx
│
├── types/
│   └── session.ts
│
├── App.tsx
└── main.tsx

---

## 🛠 Setup Instructions

### 1️⃣ Clone the Repository

git clone <your-repo-url>
cd project-folder

---

### 2️⃣ Install Dependencies

npm install

---

### 3️⃣ Setup Environment Variables

Create a `.env` file in the root directory:

VITE_SUPABASE_URL=your_project_url  
VITE_SUPABASE_ANON_KEY=your_publishable_key  

⚠ Restart server after adding `.env`.

---

### 4️⃣ Run Development Server

npm run dev

App will run on:

http://localhost:5173

---

## 🗄 Database Setup

Create table in Supabase SQL Editor:

create extension if not exists "uuid-ossp";

create table session_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid,
  session_start timestamptz,
  session_end timestamptz,
  duration_seconds integer,
  created_at timestamptz default now()
);

Enable Row Level Security:

alter table session_logs enable row level security;

create policy "Users can insert their own session logs"
on session_logs
for insert
with check (auth.uid() = user_id);

---

## 🧪 How To Test

### 🔹 Test Forgot Password

1. Create a user in Supabase → Authentication → Users
2. Enter registered email
3. Click "Send Reset Link"
4. Check email inbox (or Mailinator)

---

### 🔹 Test Reset Password

1. Click reset link from email
2. Redirects to /reset-password
3. Enter new password
4. Submit

---

### 🔹 Test Session Tracking

1. Sign in
2. Sign out
3. Check session_logs table
4. Verify:
   - session_start
   - session_end
   - duration_seconds

---

## 🎁 Bonus Implementations

- Basic rate limiting for forgot password
- Session history stored in database
- Error logging
- Typed database insert using SessionLog interface

---

## 📊 Evaluation Coverage

Forgot Password – ✅  
Reset Password – ✅  
Session Tracking – ✅  
TypeScript Usage – ✅  
Environment Variables – ✅  
Security Handling – ✅  

---

## 👨‍💻 Author

Amit  
Machine Task Submission – MERN Stack Developer Position