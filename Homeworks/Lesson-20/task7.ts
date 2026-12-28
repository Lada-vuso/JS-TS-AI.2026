function searchEmployees() {
    let textEmployeeSearch = document.getElementById("employeeSearch") as HTMLInputElement
    let textSearch = textEmployeeSearch.value

    let employees = document.querySelectorAll("#employeeList li")

    employees.forEach(employee => {
        let employeeName = employee.textContent
        let isMatch = employeeName?.toLowerCase().includes(textSearch.toLowerCase())
        
        if (isMatch) {
            employee.classList.remove("hidden")
        } else {
            employee.classList.add("hidden")
        }
    })
}



