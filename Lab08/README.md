# Lab 8: Custom Exception Handling

**The University of Azad Jammu and Kashmir**
Department of Software Engineering

| | |
|---|---|
| **Course** | Software Construction & Development (Lab) |
| **Course Code** | SE-3102 |
| **Semester** | Fall 2026 |
| **Instructor** | Engr. Dr. Asma Javaid |
| **Submitted By** | Sheikh Haseeb-ur-Rehman |
| **Roll Number** | 2024-SE-31 |
| **Tools Used** | HTML5, CSS3, JavaScript, Web Browser |

## Overview

This lab shows how to design, throw and catch **custom exceptions** in JavaScript. It has two small web pages. In both, an abnormal value is reported by throwing a user-defined exception, which is then caught and displayed on the page.

## Files

| File | Task | Description |
|---|---|---|
| `Q1_CoffeeShop.html` | Task 1 | Coffee Shop Temperature Check |
| `Q2_HemoglobinChecker.html` | Task 2 | Hemoglobin (Hb) Level Check |
| `README.md` | n/a | This file |

Each page is self-contained: the HTML, CSS and JavaScript are in a single file.

## How to Run

1. Keep both `.html` files in the same folder (or anywhere you like).
2. Double-click a file, or open it in any modern web browser.

No installation, server or internet connection is needed.

## Task 1: Coffee Shop Temperature Check

A cup of coffee is served only when its temperature is in the standard range.

| Temperature (°C) | Condition | Outcome |
|---|---|---|
| 85 or above | Too hot | `TooHotCoffeeCupException` is thrown |
| 66 to 84 | Standard | Coffee is served |
| 65 or below | Too cold | `TooColdCoffeeCupException` is thrown |

**Classes**

- `CoffeeTemperatureException` extends `Error` and stores the message and the measured temperature.
- `TooHotCoffeeCupException` extends `CoffeeTemperatureException` and is thrown when the cup is too hot.
- `TooColdCoffeeCupException` extends `CoffeeTemperatureException` and is thrown when the cup is too cold.
- `CoffeeCup` holds the temperature of one cup.
- `CoffeeShop` has `serveCoffee(cup)`, which returns a confirmation message or throws an exception.

**Usage:** enter a temperature and press **Serve Coffee**. An empty or non-numeric entry shows *Invalid Input* before any cup is created.

| Input | Result |
|---|---|
| `75` | Coffee Served (green) |
| `90` | Too Hot Coffee Cup exception (red) |
| `60` | Too Cold Coffee Cup exception (blue) |
| *(empty)* | Invalid Input |

## Task 2: Hemoglobin (Hb) Level Check

Checks a hemoglobin result against the normal range for the chosen patient category.

| Category | Normal range (g/dL) |
|---|---|
| Men | 13.5 to 17.5 |
| Women | 12.0 to 15.5 |
| Children | 11.0 to 14.0 |

**Exceptions**

- `AbnormalHemoglobinException` extends `Error` and is the base class.
- `LowHemoglobinException` is thrown when the value is below the minimum for the category.
- `HighHemoglobinException` is thrown when the value is above the maximum for the category.
- A built-in `TypeError` is thrown for an empty field, and a `RangeError` for a value that is not a positive number. Both are shown as *Invalid Input*.

**Usage:** choose a patient category, enter the result and press **Check Level**. **Clear** empties the field and hides the result.

| Category | Input | Result |
|---|---|---|
| Men | `14.2` | Normal Hemoglobin Level (green) |
| Men | `12.0` | `LowHemoglobinException` (red) |
| Women | `16.0` | `HighHemoglobinException` (red) |
| Children | `-1` | Invalid Input (amber) |
| Any | *(empty)* | Invalid Input (amber) |

## Concepts Covered

- Extending the built-in `Error` class to create custom exceptions
- An exception hierarchy (base class and specific subclasses)
- `throw`, `try` and `catch`
- Using `instanceof` to handle each exception type differently
- Input validation with built-in `TypeError` and `RangeError`
