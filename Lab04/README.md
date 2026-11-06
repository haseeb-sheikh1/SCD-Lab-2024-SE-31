# Lab 4: Class Diagrams & Inheritance

**Modelling the Online Doctor Appointment System, Animal Hierarchy and Shape Hierarchy in UML and C++**

| | |
|---|---|
| **Course** | Software Construction & Development (Lab), SE-3102 |
| **Instructor** | Engr. Dr. Asma Javaid |
| **Department** | Software Engineering, University of Azad Jammu and Kashmir (UAJK) |
| **Semester** | Fall 2026 |
| **Submitted by** | Sheikh Haseeb-ur-Rehman (2024-SE-31) |
| **Date** | November 06, 2026 |
| **Tools** | Visual Paradigm Community Edition, C++ (g++) |

---

## Objective

Practise object-oriented modelling by identifying classes from a real-world problem, drawing UML class diagrams with attributes, operations and relationships, and implementing inheritance hierarchies in C++.

## Tasks

| Task | System | Concept | Deliverable |
|------|--------|---------|-------------|
| 1 | Online Doctor Appointment System | Class identification and relationships | UML class diagram |
| 2 | Animal Hierarchy (Animal, Cat, Dog) | Single inheritance | UML class diagram and C++ code |
| 3 | Shape Hierarchy (Shape, Triangle, Rectangle) | Inheritance and method overriding | UML class diagram and C++ code |

---

## Task 1: Online Doctor Appointment System

**Classes**
- **User (base class):** common account data and the register and login behaviour.
- **Patient (subclass of User):** applies for an appointment and views the confirmation.
- **Doctor (subclass of User):** views appointment requests and accepts or rejects them.
- **Appointment:** a single request from a patient to a doctor, with date, time slot and status.
- **Schedule:** the doctor's free time slots, used to check availability.

**Relationships**

| Relationship | Type | Multiplicity |
|--------------|------|--------------|
| Patient to User | Generalization | n/a |
| Doctor to User | Generalization | n/a |
| Patient and Appointment | Association | 1 to 0..* |
| Doctor and Appointment | Association | 1 to 0..* |
| Doctor and Schedule | Composition | 1 to 1 |

**Workflow: Appointment Request**

| Field | Details |
|-------|---------|
| Primary actors | Patient, Doctor |
| Pre-conditions | Patient and doctor have registered accounts and are logged in |
| Main flow | 1. Patient calls `requestAppointment(docId, date)`; an Appointment is created with status *Pending*<br>2. Doctor calls `viewAppointmentRequests()` and checks the Schedule with `checkAvailability(slot)`<br>3. If the slot is free, doctor calls `acceptAppointment(appId)`; `updateSlot(slot)` and `updateStatus("Confirmed")` run<br>4. `sendConfirmation()` notifies the patient, who reads it with `viewConfirmation()` |
| Post-conditions | Appointment status is *Confirmed* and the slot is no longer available |
| Exceptions | Doctor is busy with no empty slots: `rejectAppointment(appId)` sets the status to *Rejected* |

## Task 2: Animal Hierarchy

**Classes**
- **Animal (superclass):** `eat()` and `sleep()`.
- **Cat (subclass):** inherits from Animal and adds `meow()`.
- **Dog (subclass):** inherits from Animal and adds `bark()`.

**Sample output**

```
--- Cat ---
The animal is eating.
The animal is sleeping.
The cat says: Meow!

--- Dog ---
The animal is eating.
The animal is sleeping.
The dog says: Woof! Woof!
```

## Task 3: Shape Hierarchy

**Classes**
- **Shape (superclass):** protected `width` and `height`, `getInput()` and a virtual `calculateArea()`.
- **Triangle (subclass):** overrides `calculateArea()`, area = 1/2 x base x height.
- **Rectangle (subclass):** overrides `calculateArea()`, area = width x height.

**Sample run**

```
--- Triangle ---
Enter base/width: 10
Enter height: 5
Area of Triangle = 25

--- Rectangle ---
Enter base/width: 8
Enter height: 4.5
Area of Rectangle = 36
```

---

## Key Takeaways

- **Modelling differs:** Task 1 combines generalization, association and composition to model a real-world workflow, while Tasks 2 and 3 focus on a single inheritance relationship implemented in code.
- **Reuse and overriding:** in Task 2 subclasses extend the superclass with new behaviour (`meow`, `bark`); in Task 3 they override `calculateArea()` while reusing `getInput()`.
- Classes, attributes, operations and relationships were identified, and both hierarchies were implemented and tested in C++.

## Folder Contents

```
Lab-4-Class-Diagrams/
├── README.md
├── Lab-4-Report-2024-SE-31.docx    # Full lab report
└── diagrams/                      # Exported diagram images
    ├── doctor-appointment-class.png
    ├── animal-hierarchy-class.png
    └── shape-hierarchy-class.png
```

## Viewing the Diagrams

The source diagrams were created in Visual Paradigm Community Edition. Open the report to see them in context, or export them from the project file if you include it.
