"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Salesengg = void 0;
var Employee_1 = require("./Employee");
var Salesengg = /** @class */ (function (_super) {
    __extends(Salesengg, _super);
    function Salesengg(empId, empName, empDept) {
        var _this = _super.call(this, empId, empName) || this;
        _this.baseSalary = 50000;
        _this.assignDepartment(empDept);
        return _this;
    }
    Salesengg.prototype.assignDepartment = function (dept) {
        this.dept = dept;
        console.log("sales engineer ".concat(this.empName, " assigned to department ").concat(this.dept));
    };
    Salesengg.prototype.calculateSalary = function (incentive) {
        return this.baseSalary + incentive;
    };
    return Salesengg;
}(Employee_1.Employee));
exports.Salesengg = Salesengg;
