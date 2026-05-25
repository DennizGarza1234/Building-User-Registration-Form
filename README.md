# User Registration Form (React Hook Form)

## Overview

This project is a high-performance user registration form built using React Hook Form. It demonstrates modern form handling techniques including uncontrolled inputs, structured validation rules, async submission handling, and persistent draft caching using localStorage.

The goal of this project is to optimize form performance by avoiding unnecessary re-renders while implementing real-world validation and lifecycle patterns.

---

## Features

- React Hook Form-based architecture (uncontrolled inputs)
- Real-time validation without useState
- Cross-field validation (Password and Confirm Password)
- Auto-focus on Full Name field on mount
- Role selection via dropdown menu
- Terms and Conditions checkbox validation
- Async form submission with loading state
- Simulated API delay (2 seconds)
- Form reset after successful submission
- LocalStorage draft persistence (auto-save)
- Draft restoration on page reload

---

## Tech Stack

- React (Vite)
- React Hook Form
- JavaScript (ES6+)
- HTML5
- CSS3

---

## Form Fields and Validation Rules

### Full Name
- Required
- Minimum 3 characters

### Email
- Required
- Must match valid email regex pattern

### Password
- Required
- Minimum 8 characters
- Must contain at least:
  - One uppercase letter
  - One lowercase letter
  - One number

### Confirm Password
- Required
- Must match Password field exactly

### Role
- Required
- Options:
  - Developer
  - Designer
  - Product Manager

### Terms and Conditions
- Must be checked

---

## Installation and Setup

### 1. Clone the repository
```bash
git clone https://github.com/your-username/registration-form.git
```

2. Navigate to project folder
```bash

cd registration-form
```

3. Install dependencies
```bash
npm install
```

4. Run development server
```bash
npm run dev
```

---

## How It Works
1. User fills out the registration form
2. React Hook Form validates inputs in real time
3. Errors are displayed under each field
4. Form state is automatically saved to localStorage
5. On page reload, saved draft is restored
6. On submission:
 * Button shows "Registering..."
 * Simulated API delay of 2 seconds
 * Form resets
 * localStorage is cleared

---

## Youtube
https://www.youtube.com/watch?v=nraFo8TR0mI