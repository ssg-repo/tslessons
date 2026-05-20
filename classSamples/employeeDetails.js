"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var salesEngg_1 = require("./salesEngg");
var prodEngg_1 = require("./prodEngg");
var Employeedetails = /** @class */ (function () {
    function Employeedetails() {
        this.employees = [];
    }
    Employeedetails.prototype.addEmployee = function () {
        var salesEngg1 = new salesEngg_1.Salesengg(101, "tester", "sales");
        var prodEngg1 = new prodEngg_1.Prodengg(102, "manager", "IT");
        this.employees.push(salesEngg1, prodEngg1);
    };
    Employeedetails.prototype.printAllEmployees = function () {
        this.employees.forEach(function (emp) {
            console.log('Employee Name...', emp.empName);
            if (emp instanceof salesEngg_1.Salesengg) {
                emp.display();
                console.log('salary of sales engineer with incentive ...', emp.calculateSalary(5000));
            }
            else if (emp instanceof prodEngg_1.Prodengg) {
                emp.display();
                console.log('salary of prod engineer with allowances ...', emp.calculateSalary(3000));
            }
        });
    };
    return Employeedetails;
}());
var empDetails = new Employeedetails();
empDetails.addEmployee();
empDetails.printAllEmployees();
