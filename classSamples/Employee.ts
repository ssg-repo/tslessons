class Employee
{
    public readonly empId: number;
    public empName: String;
    protected dept: String;

    constructor(empId: number, empName: String )
    {
        this.empId = empId
        this.empName = empName
    }

    assignDepartment(dept: String)
    {
        this.dept = dept
    }

    display()
    {
        console.log(`Employee ID: ${this.empId}, Name: ${this.empName}, Dept: ${this.dept}`)
    }
}

/*
const emp1 = new Employee(1001, "Tester");
emp1.assignDepartment("IT")
emp1.display()

const emp2 = new Employee(1002, "Manager");
emp1.assignDepartment("TCS")
emp2.display()
*/

export {Employee}


