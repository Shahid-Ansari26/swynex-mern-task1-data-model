# Service Marketplace - Data Model Design

## 1. Project Overview

This project focuses on designing a data model for a simulated service marketplace.

The purpose is to define listing fields and apply validation rules using Mongoose.

## 2. Technologies Used

- Node.js
- JavaScript
- MongoDB
- Mongoose

## 3. Listing Fields

| Field | Data Type | Description |
|---|---|---|
| listing_id | String | Unique ID for each listing |
| provider | String | Name of the service provider |
| category | String | Category of the listing |
| price | Number | Price of the listing |
| status | String | Current listing status |

## 4. Validation Rules

- listing_id is required and must follow the format LISTING-0000.
- provider is required.
- category is required and must be Electronics, Office, Home, or Accessories.
- price is required and must be zero or greater.
- status is required and must be open, pending, or closed.
- listing_id is marked as unique.

## 5. Assumptions

- The allowed categories are based on the values found in the practice dataset.
- The allowed statuses are based on the values found in the practice dataset.
- Price must be zero or greater.
- The currency or unit of price was not specified in the provided data dictionary.
- Additional test records are synthetic and created only for validation.

## 6. Validation Testing

Five test cases were created:

1. Normal input
2. Missing provider
3. Negative price
4. Invalid category
5. Invalid listing ID format

The tests check whether valid listings are accepted and invalid listings are rejected.

## 7. How to Run

1. Open the project folder in VS Code.
2. Open the terminal.
3. Run:

   node src/validate.js

4. Check the terminal output for the validation results.

## 8. Project Limitations

- The tests validate Mongoose schema rules without connecting to a MongoDB database.
- The unique listing ID rule requires a database unique index to enforce uniqueness. It is not verified by these validation tests.
- The allowed categories and statuses are assumptions based on the practice dataset.