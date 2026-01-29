# 🎓 Student Management System

A simple and scalable **Student Management System** built to manage student records efficiently.  
This project supports adding, updating, deleting students and assigning subjects using a predefined dropdown list.

---

## 📌 Project Overview

The Student Management System allows administrators to:
- Store structured student data
- Manage student details using a unique identifier (UID)
- Assign academic subjects easily
- Maintain clean and validated records

Designed to be **Firebase-ready** and suitable for hackathons, college projects, and learning CRUD-based systems.

---

## ✨ Features

- ➕ Add new students  
- ✏️ Update student details  
- ❌ Remove student records  
- 🆔 Auto-generated unique student ID (UID)  
- 📞 Support for multiple phone numbers  
- 📚 Assignment selection via dropdown  
- ⏱️ Created & updated timestamps  

---

## 🧑‍🎓 Student Data Model

Each student record contains the following fields:

| Field Name       | Type      | Description |
|------------------|-----------|-------------|
| uid              | String    | Unique auto-generated student ID |
| full_name        | String    | Student's full name |
| address          | String    | Residential address |
| phone_numbers    | Array     | List of phone numbers |
| assignment       | String    | Assigned subject |
| created_at       | Timestamp | Record creation time |
| updated_at       | Timestamp | Last update time |

---

## 📘 Assignment Options

Students can be assigned **only one** subject from the dropdown below:

- Mathematics  
- Physics  
- Chemistry  
- Social Studies  
- History  
- Geography  

---

## 🔧 Core Operations

### 1️⃣ Add Student
- UID is auto-generated
- Assignment must be selected from predefined options
- Phone numbers stored as an array

### 2️⃣ Update Student
- Editable fields:
  - Full Name
  - Address
  - Phone Numbers
  - Assignment
- UID and creation timestamp cannot be modified

### 3️⃣ Remove Student
- Student is deleted permanently using UID as identifier

---

## ✅ Validation Rules

- Full name cannot be empty
- Phone numbers must be a non-empty array
- Assignment must match one of the allowed subjects
- UID must remain immutable

---

## 🗄️ Suggested Database Structure (Firebase Firestore)

students (collection)
└── uid (document)
├── full_name
├── address
├── phone_numbers
├── assignment
├── created_at
└── updated_at


---

## 🚀 Tech Stack (Suggested)

- Frontend: HTML / CSS / JavaScript / React (optional)
- Backend: Firebase Firestore or Realtime Database
- Authentication: Optional (can be added later)

---

## 🌱 Future Enhancements

- 🔍 Search students by name or UID  
- 🗂️ Filter students by assignment  
- 🛡️ Firebase security rules  
- 👤 Authentication (Admin access)  
- 📊 Dashboard with statistics  

---

## 📄 License

This project is open-source and free to use for learning, academic, and hackathon purposes.

---

### 💡 Made for learning, scaling, and shipping fast 🚀
