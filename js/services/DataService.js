export class DataService {
    constructor() {
        this.employees = [];
    }

    setEmployees(data) {
        this.employees = data;
    }

    getEmployees() {
        return this.employees;
    }


    filter(searchTerm, selectedDepts) {
        return this.employees.filter(emp => {
            const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                emp.role.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesDept = selectedDepts.length === 0 ? false : selectedDepts.includes(emp.department);
            
            return matchesSearch && matchesDept;
        });
    }

    delete(id) {
        this.employees = this.employees.filter(emp => emp.id != id);
    }

    add(employee) {
        this.employees.push(employee);
    }

    getUniqueDepartments() {
        return [...new Set(this.employees.map(emp => emp.department))];
    }
}