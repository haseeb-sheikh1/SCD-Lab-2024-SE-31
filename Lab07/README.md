# Lab 7: Carpet Cost Estimator

**University of Azad Jammu & Kashmir — Department of Software Engineering**

| | |
|---|---|
| **Course** | Software Construction & Development (Lab), SE-3102 |
| **Semester** | Fall 2026 |
| **Instructor** | Engr. Dr. Asma Javaid |
| **Student** | Sheikh Haseeb-ur-Rehman |
| **Roll No.** | 2024-SE-31 |
| **Tools** | HTML5, CSS3, JavaScript, Web Browser |

## Overview

A single-page web form for a carpet shop ("Royal Carpet House"). The user enters the room size and picks a carpet type; the page calculates the cost with tax and generates a printable invoice slip, all without reloading.

## Features

- Inputs: room length and width (feet), carpet type (drop-down), optional customer name.
- Fixed rate per sq.ft for each carpet type, stored in the drop-down options.
- Conditional tax: 10% below Rs. 30,000, otherwise 15%.
- Invoice slip with invoice number, date, customer, carpet type, rate, dimensions, area, subtotal, tax and final total.
- Input validation, Reset button, Print Invoice button, and a layout that adapts to small screens.

## Carpet Rates

| Carpet Type | Name on Invoice | Rate (Rs. / sq.ft) |
|---|---|---|
| Standard Nylon | Standard Nylon Carpet | 120 |
| Plush Polyester | Plush Polyester Carpet | 200 |
| Premium Wool | Premium Wool Carpet | 350 |
| Luxury Persian | Luxury Persian Carpet | 550 |

## Calculation Logic

| Step | Formula |
|---|---|
| 1 | Area = Length × Width |
| 2 | Base Cost = Area × Rate |
| 3 | Tax Rate = 10% if Base Cost < 30,000, else 15% |
| 4 | Tax Amount = Base Cost × Tax Rate / 100 |
| 5 | Final Cost = Base Cost + Tax Amount |

The tax slab is chosen from the base cost (before tax). Because the test is "less than", a base cost of exactly Rs. 30,000 is taxed at 15%.

## How to Run

The whole solution is one file, `Lab_07.html` (HTML structure, CSS styling and JavaScript logic). Open it in any web browser. No installation or server is needed.

## Usage

1. Optionally enter a customer name (left blank, it shows as "Walk-in Customer").
2. Enter the room length and width.
3. Select a carpet type.
4. Click **Generate Invoice** to see the slip.
5. Click **Print Invoice** to print it (the print layout shows only the slip), or **Reset** to start over.

## Validation

| Action | Result |
|---|---|
| Length or width empty | Invoice not generated; browser asks for the field |
| Length or width zero or negative | Invoice not generated; value must be at least 0.1 |
| No carpet type selected | Invoice not generated; browser asks to select an item |
| Reset clicked after an invoice | Form cleared, invoice hidden, placeholder shown again |

The inputs use `required` and `min="0.1"`, and the submit handler repeats the check with `isNaN()`, a value of zero or less, and an empty selection.

## Test Results

All six cases were checked against hand calculations and matched (amounts in Rs.).

| # | Input | Area (sq.ft) | Base Cost | Tax | Final Total |
|---|---|---|---|---|---|
| 1 | Ali Khan, 15 × 12, Plush Polyester | 180.00 | 36,000.00 | 15%: 5,400.00 | 41,400.00 |
| 2 | Walk-in, 10 × 10, Standard Nylon | 100.00 | 12,000.00 | 10%: 1,200.00 | 13,200.00 |
| 3 | Sara Ahmed, 25 × 10, Standard Nylon | 250.00 | 30,000.00 | 15%: 4,500.00 | 34,500.00 |
| 4 | Bilal Raza, 24.99 × 10, Standard Nylon | 249.90 | 29,988.00 | 10%: 2,998.80 | 32,986.80 |
| 5 | Hina Malik, 20 × 10, Premium Wool | 200.00 | 70,000.00 | 15%: 10,500.00 | 80,500.00 |
| 6 | Walk-in, 8 × 6, Luxury Persian | 48.00 | 26,400.00 | 10%: 2,640.00 | 29,040.00 |

Cases 3 and 4 test the Rs. 30,000 boundary: exactly 30,000 gets 15% tax, while 29,988 gets 10%.

## Implementation Notes

- **Rates in the markup:** each `<option>` holds its price and invoice name in `data-price` and `data-name`, so the script needs no separate price table.
- **Money formatting:** `formatPKR()` prints amounts as `Rs. 36,000.00` using `toLocaleString('en-PK')`.
- **Invoice number:** `INV-` followed by six random digits; the date is the current date.
- **Layout:** a two-column CSS grid (form and invoice) that becomes one column below 768 px.
- **Printing:** a `@media print` rule hides the form, placeholder and print button so only the slip prints.

## Files

| File | Description |
|---|---|
| `Lab_07.html` | The complete application |
| `Lab-7-Report-2024-SE-31.docx` | Full lab report (analysis, screenshots, code listings, test cases) |
| `README.md` | This file |

## Conclusion

The lab turns a form into a working invoice generator: the inputs are validated, processed with a single tax-slab comparison, and shown as a formatted, printable slip. The boundary test cases confirm the tax rule behaves as specified.
