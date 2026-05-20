let msg = "test message ";
console.log(msg);


let age: number = 45;
let empname: String = "John Doe";
let isMarried: Boolean =true;

console.log(age);
console.log(empname);
console.log(isMarried);

let employee1 = {
    id: 10001,
    firstName: "test"
}

console.log(employee1.firstName)

let employee2 : {
    id: number,
    firstName: string
}

employee2 = {
    id: 9999,
    firstName: "newtest"
}

console.log(employee2.firstName)

let employee3:{
    id: number | string, //union type
    firstName: string
}

employee3 = {

    id: "09879089",
    firstName: "jane"
}

console.log(employee3.id, employee3.firstName)

let employeeDesc: String = employee3.firstName + "'s id is " + employee3.id; //pre es6
console.log(employeeDesc)

let employeeDesc2: String = `${employee3.firstName}s id is ${employee3.id}`; //post es6
console.log(employeeDesc2)



function greet(msg:string): void{
    console.log("welcome to the function...", msg)
}

greet("adminuser")



