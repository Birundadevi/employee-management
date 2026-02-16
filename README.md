# Employee Management System

A modular, pure JavaScript (ES6+) Employee Management System built with jQuery. This project demonstrates clean architecture by separating data logic, API communication, and UI components without the overhead of a heavy framework.

## 🚀 Features

* **Dynamic Dashboard**: Real-time rendering of employee data.
* **Modular Architecture**: Dedicated folders for Models, Services, Components, and APIs.
* **Advanced Filtering**: Multi-select department filtering and real-time search.
* **Pagination**: Efficiently handles large datasets by slicing data into manageable pages.
* **Data Persistence (Session)**: Add and delete employees dynamically.
* **Export Functionality**: Download the current employee list as a CSV file.
* **Responsive Design**: A clean, accessible UI built with CSS3.

## 📂 Project Structure

```text
employee-management/
├── index.html              # Main application entry point
├── css/
│   └── styles.css          # Application styling and Modal layout
├── js/
│   ├── app.js              # Application Orchestrator (Main logic)
│   ├── api/
│   │   └── EmployeeAPI.js  # jQuery AJAX wrappers for external data
│   ├── models/
│   │   └── Employee.js     # Data blueprint for Employee objects
│   ├── services/
│   │   └── DataService.js  # Business logic (Filtering, Sorting, State)
│   ├── components/
│   │   ├── TableComponent.js
│   │   ├── SearchComponent.js
│   │   └── PaginationComponent.js
│   └── utils/
│       └── helpers.js      # CSV Export and utility functions
