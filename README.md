# Merchant Churn Dashboard

A simple AI-inspired dashboard that identifies merchants at risk of churning and recommends the next best action based on business health indicators.

## Overview

This project helps customer success teams quickly identify merchants who may be at risk of leaving the platform by analyzing key business signals such as revenue trends, login activity, and support ticket volume.

Each merchant is automatically classified into a risk category (High, Medium, or Low) and is provided with a recommended action.

## Features

- Dashboard summary cards
  - Total Merchants
  - High Risk
  - Medium Risk
  - Low Risk

- Merchant table displaying:
  - Merchant Name
  - Revenue
  - Revenue Change
  - Last Login
  - Support Tickets
  - Risk Level
  - Recommended Action

- Automatic churn risk classification

- Responsive and clean UI

## Churn Risk Logic

### High Risk
A merchant is classified as High Risk when multiple strong churn indicators are present, such as:

- Significant revenue decline
- Long inactivity
- High number of support tickets

**Recommended Action**
- Assign a Customer Success Manager
- Schedule an immediate call

### Medium Risk

Merchants showing early warning signs such as:

- Moderate revenue decline
- Reduced activity
- Increasing support tickets

**Recommended Action**
- Send an engagement email with a promotional offer.

### Low Risk

Healthy merchants with stable activity.

**Recommended Action**
- Continue monitoring.

## Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript

## Project Structure

```
src/
├── components/
├── data/
├── App.jsx
├── main.jsx
```

## Installation

Clone the repository:

```bash
git clone https://github.com/parthmishra-dev/merchant-churn-dashboard.git
```

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build production version:

```bash
npm run build
```

Deploy:

```bash
npm run deploy
```

## Live Demo

GitHub Pages:

https://parthmishra-dev.github.io/merchant-churn-dashboard/

## Author

Parth Mishra

---

This project was created as part of a CX AI-Proficiency Build Round to demonstrate product thinking, requirement analysis, and frontend development skills.
