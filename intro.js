var msg = "test message ";
console.log(msg);
var age = 45;
var empname = "John Doe";
var isMarried = true;
console.log(age);
console.log(empname);
console.log(isMarried);
var employee1 = {
    id: 10001,
    firstName: "test"
};
console.log(employee1.firstName);
var employee2;
employee2 = {
    id: 9999,
    firstName: "newtest"
};
console.log(employee2.firstName);
var employee3;
employee3 = {
    id: "09879089",
    firstName: "jane"
};
console.log(employee3.id, employee3.firstName);
var employeeDesc = employee3.firstName + "'s id is " + employee3.id;
console.log(employeeDesc);
var employeeDesc2 = "".concat(employee3.firstName, "s id is ").concat(employee3.id);
console.log(employeeDesc2);
function greet(msg) {
    console.log("welcome to the function...", msg);
}
greet("adminuser");
