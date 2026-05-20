import {Employee} from "./Employee"

class Salesengg extends Employee
{
    private baseSalary: number  = 50000
    constructor(empId: number, empName: String, empDept: String )
{
    super(empId, empName);
    this.assignDepartment(empDept);
}

assignDepartment(dept: String): void {
    this.dept = dept;
    console.log(`sales engineer ${this.empName} assigned to department ${this.dept}`)
}

calculateSalary(incentive: number): number
{
    return this.baseSalary + incentive
}

}
export {Salesengg}

