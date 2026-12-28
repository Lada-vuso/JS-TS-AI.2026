"use strict";
function searchEmployees() {
    let textEmployeeSearch = document.getElementById("employeeSearch");
    let textSearch = textEmployeeSearch.value;
    let employees = document.querySelectorAll("#employeeList li");
    employees.forEach(employee => {
        let employeeName = employee.textContent;
        let isMatch = employeeName === null || employeeName === void 0 ? void 0 : employeeName.toLowerCase().includes(textSearch.toLowerCase());
        if (isMatch) {
            employee.classList.remove("hidden");
        }
        else {
            employee.classList.add("hidden");
        }
    });
}
