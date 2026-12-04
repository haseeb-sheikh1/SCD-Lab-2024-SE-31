LAB 5 - LOGIN AND REGISTRATION
==============================

University        : The University of Azad Jammu and Kashmir
Department        : Software Engineering
Course            : Software Construction & Development (Lab)
Course Code       : SE-3102
Semester          : Fall 2026
Instructor        : Engr. Dr. Asma Javaid
Submitted By      : Sheikh Haseeb-ur-Rehman
Roll Number       : 2024-SE-31
Tool Used         : HTML, CSS, and JavaScript


DESCRIPTION
-----------
A single web page with two tabs:

1. Login        - CNIC and password form checked against hardcoded credentials.
2. Registration - profile form with names, gender, date of birth and hobbies.

Both forms show their result in an Information message box.


FILES
-----
index.html   Page structure: tabs, both forms and the message box
styles.css   Styling: card layout, tabs, gender control, hobby chips, dialog
script.js    Validation, login check, message boxes and reset logic
README.txt   This file


HOW TO RUN
----------
1. Keep index.html, styles.css and script.js in the same folder.
2. Double-click index.html (or open it in any modern web browser).
No installation, server or internet connection is needed.


LOGIN (Q1)
----------
Hardcoded credentials:
  CNIC     : 12345-1234567-1
  Password : Admin@123

- The CNIC accepts digits only and adds the hyphens automatically.
- The password can be shown or hidden with the Show/Hide button.
- Correct credentials open the message box "Login successful. Welcome back!".
- Wrong credentials show a red error message; empty or short fields show an
  error under the field.


REGISTRATION (Q2)
-----------------
- First name and Last name are required (letters, spaces, hyphens and
  apostrophes only).
- Gender: Male (default) or Female.
- Date of birth: from 1 October 1950 up to today; the default is today.
- Hobbies: Playing Cricket, Watching TV, Reading Books, Listening Music,
  Travelling to New Places (any number can be ticked).
- Submit shows the message box "Welcome <First name> <Last name>".
- Reset clears the entries and restores the defaults.
