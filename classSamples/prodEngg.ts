import {Employee} from "./Employee"

class Prodengg extends Employee
{
    private baseSalary: number  = 60000
    constructor(empId: number, empName: String, empDept: String )
{
    super(empId, empName);
    this.assignDepartment(empDept);
}

assignDepartment(dept: String): void {
    this.dept = dept;
    console.log(`production engineer ${this.empName} assigned to department ${this.dept}`)
}

calculateSalary(allowances: number): number
{
    return this.baseSalary + allowances
}

}

export {Prodengg}
