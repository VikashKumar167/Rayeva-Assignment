# Rayeva AI Systems Assignment

## Overview
This project implements AI-powered automation modules for sustainable commerce.

Implemented Modules:
1. AI Auto Category & Tag Generator
2. AI Impact Reporting Generator


---

## Tech Stack

Backend
Node.js
Express
MongoDB

AI Logic
Rule-based NLP + sustainability dataset

---

## Module 1 – AI Auto Category Generator

Automatically generates:

• product category
• subcategory
• SEO tags
• sustainability filters

Example Output:

{
category: "Personal Care",
subcategory: "Oral Care",
tags: ["eco-friendly","plastic-free"],
sustainability_filters:["biodegradable"]
}

---

## Module 3 – Impact Reporting Generator

Calculates sustainability impact:

• plastic saved
• carbon avoided
• impact summary

Example:

{
plastic_saved: 200,
carbon_avoided: 1,
impact_statement: "This order prevented 200g of plastic waste."
}

---

## AI Logging

All prompts and responses are logged for transparency and auditing.

---

## Project Structure

backend/
  controllers/
  models/
  routes/
  services/
  config/

README.md

---

## Run Locally

npm install
npm run dev