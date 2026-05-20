import { Employee } from "./Employee"
import { Salesengg } from "./salesEngg"
import { Prodengg } from "./prodEngg"


class Employeedetails {
    private employees: Employee[] = [];

    addEmployee(): void {
        let salesEngg1 = new Salesengg(101, "tester", "sales");
        let prodEngg1 = new Prodengg(102, "manager", "IT");
        this.employees.push(salesEngg1, prodEngg1);
    }

    printAllEmployees(): void {
        this.employees.forEach(emp => {
            console.log('Employee Name...', emp.empName)
            if (emp instanceof Salesengg) {
                emp.display();
                console.log('salary of sales engineer with incentive ...', emp.calculateSalary(5000));
            }
            else if (emp instanceof Prodengg) {
                emp.display();
                console.log('salary of prod engineer with allowances ...', emp.calculateSalary(3000));
            }
        }



        )
    }

}

let empDetails = new Employeedetails();
empDetails.addEmployee();
empDetails.printAllEmployees();
