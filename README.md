# Student Enrollment Form (JSONPowerDB Micro Project)

## Description
This project is a Student Enrollment Form built using HTML, CSS, JavaScript, and JSONPowerDB (JPDB).  
It demonstrates how to perform Create, Read, and Update operations directly from the browser using JPDB APIs.

The application stores student details in **SCHOOL-DB** under **STUDENT-TABLE**, where **Roll-No** is the primary key.  
The form intelligently enables/disables fields and buttons based on whether the Roll-No exists in the database.

This project follows the official JSONPowerDB Micro Project guidelines.

---

## Benefits of Using JSONPowerDB
- Simple JSON-based API for CRUD operations.
- No server-side programming required.
- Super-fast performance with low latency.
- Schema-free and easy to set up.
- Built-in security features.
- Ideal for small projects, prototypes, and educational use.
- Lightweight and can be integrated directly with front-end code.
- Reduces development time and complexity.

---

## Table of Contents
1. Description  
2. Benefits of Using JSONPowerDB  
3. Scope of the Project  
4. Functionalities  
5. Technologies Used  
6. Steps to Create Database Table  
7. How to Run the Project  
8. Examples of Use  
9. Release History  
10. Sources  
11. Other Information  

---

## Scope of the Project
This project covers:
- Frontend form design
- JSONPowerDB integration using REST APIs
- Handling Create (PUT), Read (GET_BY_KEY), and Update operations
- Form state control (Enable/Disable inputs & buttons)
- Data validation
- UI/UX improvement using CSS
- Smooth Enter-key navigation between fields

This micro project is suitable for demonstrating:
- Database connectivity from frontend
- Validation handling
- Clean code structure using modular JS and CSS files

---

## Functionalities
- Check if a Roll-No exists in the database.
- If Roll-No does not exist → enable Save mode.
- If Roll-No exists → auto-fill form → enable Update mode.
- Save new student records.
- Update existing student records.
- Reset the form to its initial state.
- Prevent submission of empty fields.
- Smooth next-field navigation using the Enter key.
- Clean and responsive UI.

---

## Technologies Used
- HTML  
- CSS  
- JavaScript  
- jQuery  
- JSONPowerDB  
- VS Code + Live Server  

---

## Steps to Create Database Table (JSONPowerDB)

Open the JPDB API Console and run the following:

```json
{
    "token": "YOUR_TOKEN_HERE",
    "cmd": "CREATE",
    "dbName": "SCHOOL-DB",
    "rel": "STUDENT-TABLE",
    "schema": {
        "Roll-No": "int",
        "Full-Name": "string",
        "Class": "string",
        "Birth-Date": "string",
        "Address": "string",
        "Enrollment-Date": "string"
    },
    "primaryKey": "Roll-No"
}
```
Replace `"YOUR_TOKEN_HERE"` with your JSONPowerDB token.

---

## How to Run the Project

1. Download or clone the repository.  
2. Open the project folder in VS Code.  
3. Open `index.html`.  
4. Run the project using one of the following methods:
   - Right-click → "Open with Live Server"
   - OR double-click `index.html` to open it directly in a web browser  
5. Enter a Roll-No and start using the form.

---

## Examples of Use

### 1. Adding a New Student
- Enter a Roll-No that does not exist.  
- Enter all required fields.  
- Click **Save**.

### 2. Updating an Existing Student
- Enter a Roll-No already present in the database.  
- The form automatically fills the existing data.  
- Modify any field.  
- Click **Update**.

### 3. Resetting the Form
- Click **Reset** at any time to clear the form and return to the initial mode.

---
