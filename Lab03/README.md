# Lab 3: Sequence Diagrams

**Modelling the ATM Cash Withdrawal and Online Ticket Reservation System in UML**

| | |
|---|---|
| **Course** | Software Construction & Development (Lab), SE-3102 |
| **Instructor** | Engr. Dr. Asma Javaid |
| **Department** | Software Engineering, University of Azad Jammu and Kashmir (UAJK) |
| **Semester** | Fall 2026 |
| **Submitted by** | Sheikh Haseeb-ur-Rehman (2024-SE-31) |
| **Date** | November 06, 2026 |
| **Tool** | Visual Paradigm Community Edition |

---

## Objective

Practise interaction modelling by identifying lifelines, drawing UML sequence diagrams, ordering synchronous and return messages in time, and writing a detailed specification for the main scenario in each system.

## Tasks

| Task | System | Interaction | Diagram |
|------|--------|-------------|---------|
| 1 | ATM Cash Withdrawal | ATM card and PIN interface | UML sequence diagram |
| 2 | Online Ticket Reservation System | Web user interface | UML sequence diagram |

---

## Task 1: ATM Cash Withdrawal

**Lifelines**
- **Customer (actor):** inserts the card, enters the PIN and amount, and receives the cash, card and receipt.
- **ATM (interface):** prompts for input, forwards verification requests to the bank, dispenses cash, ejects the card and prints the receipt.
- **Bank Server (backend):** verifies the PIN, checks that funds are sufficient and debits the account.

**Core messages:** `insertCard()`, `enterPIN(pin)`, `verifyPIN(pin)`, `enterAmount(amount)`, `checkBalance(amount)`, `debitAccount(amount)`, `dispenseCash(amount)`, `ejectCard()`, `printReceipt()`.

**Specification: SD-01 ATM Cash Withdrawal**

| Field | Details |
|-------|---------|
| Primary participant | Customer |
| Supporting participants | ATM, Bank Server |
| Pre-conditions | Customer holds a valid bank card; the ATM is operational and connected to the Bank Server |
| Main flow | 1. Customer inserts the card (`insertCard`) and ATM prompts for the PIN (`promptPIN`)<br>2. Customer enters the PIN (`enterPIN`); ATM calls `verifyPIN(pin)` on the Bank Server, which returns *pinValid*<br>3. ATM prompts for the amount (`promptAmount`); Customer enters it (`enterAmount`)<br>4. ATM calls `checkBalance(amount)`; Bank Server returns *sufficientFunds*<br>5. ATM calls `debitAccount(amount)`; Bank Server returns *transactionComplete*<br>6. ATM dispenses cash (`dispenseCash`), ejects the card (`ejectCard`) and prints the receipt (`printReceipt`) |
| Return messages | *pinValid*, *sufficientFunds*, *transactionComplete* (dashed reply arrows from Bank Server to ATM) |
| Post-conditions | Account debited by the withdrawn amount; cash dispensed, card returned and receipt printed |
| Exceptions | Not modelled in the diagram: an invalid PIN or insufficient funds would stop the flow before cash is dispensed |

## Task 2: Online Ticket Reservation System

**Lifelines**
- **Customer (actor):** searches for events, selects an event and seats, and submits payment details.
- **Reservation System (controller):** coordinates the booking, shows events, requests seat reservation, prompts for payment and sends the ticket confirmation.
- **Ticket Database (data):** reserves the selected seats and finalises the reservation after payment.
- **Payment Gateway (external):** processes the payment amount and returns the result.

**Core messages:** `searchEvents(date, venue)`, `selectEventAndSeats()`, `reserveSeats(seatDetails)`, `submitPayment(details)`, `processPayment(amount)`, `confirmReservation()`, `sendTicketConfirmation()`.

**Specification: SD-02 Online Ticket Reservation**

| Field | Details |
|-------|---------|
| Primary participant | Customer |
| Supporting participants | Reservation System, Ticket Database, Payment Gateway |
| Pre-conditions | Customer has access to the online reservation system and events with available seats exist |
| Main flow | 1. Customer searches events by date and venue (`searchEvents`); system returns *showAvailableEvents*<br>2. Customer selects an event and seats (`selectEventAndSeats`)<br>3. System calls `reserveSeats(seatDetails)` on the Ticket Database, which returns *seatsReserved*<br>4. System prompts for payment (`promptPaymentDetails`); Customer submits it (`submitPayment`)<br>5. System calls `processPayment(amount)` on the Payment Gateway, which returns *paymentSuccess*<br>6. System calls `confirmReservation()` on the Ticket Database and sends the ticket confirmation (`sendTicketConfirmation`) |
| Return messages | *showAvailableEvents*, *seatsReserved*, *paymentSuccess* (dashed reply arrows) |
| Post-conditions | Seats confirmed in the Ticket Database; payment completed; ticket confirmation delivered to the Customer |
| Exceptions | Not modelled in the diagram: if payment fails, the reserved seats would not be confirmed |

---

## Key Takeaways

- **Participants differ:** Task 1 is a hardware-driven interaction between three lifelines, where the ATM relays every check to a single Bank Server. Task 2 is a web-driven interaction between four lifelines, adding a separate Ticket Database and an external Payment Gateway.
- **Interaction pattern differs:** the ATM verifies the PIN and balance and debits the account before dispensing cash, whereas the ticket system reserves seats first and confirms the reservation only after *paymentSuccess* is received.
- Lifelines were identified, synchronous and return messages were ordered in time, and the main message flows were captured in concise specifications.

## Folder Contents

```
Lab-3-Sequence-Diagrams/
├── README.md
├── Lab-3-Report-2024-SE-31.docx    # Full lab report
└── diagrams/                       # Exported diagram images (optional)
    ├── atm-sequence.png
    └── ticket-reservation-sequence.png
```

## Viewing the Diagrams

The source diagrams were created in Visual Paradigm Community Edition. Open the report to see them in context, or export them from the project file if you include it.
