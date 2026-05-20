function display(msg) {
    console.log("hello and welcome" + msg);
}
display("name1");
display("name2");
function add(a, b) {
    return a + b;
}
console.log("the sum of a and b is " + add(10, 20));
var mul = function (a, b) {
    if (a > 0 && b > 0) {
        return a * b;
    }
};
console.log("the multiplication of a and b is " + mul(10, 20));
//ES6 arrow function
var div = function (a, b) {
    if (a > 0 && b > 0) {
        return a / b;
    }
};
console.log("the division of a and b is " + div(10, 20));
//optional paramater
function addAll(a, b, c) {
    if (c == undefined) {
        return a + b;
    }
    else {
        return a + b + c;
    }
}
console.log("the sum of a  b and c is " + addAll(10, 20, 30));
console.log("the sum of a and b is " + addAll(10, 20));
//default paramater
function addThree(a, b, c) {
    if (c === void 0) { c = 5; }
    return a + b + c;
}
console.log("the sum of a  b and c is " + addThree(10, 20, 30));
console.log("the sum of a and b with default c is " + addThree(10, 20));
function addAllStrings() {
    var strs = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        strs[_i] = arguments[_i];
    }
    return strs.join(" * ");
}
console.log("concatnated string is " + addAllStrings("this", "is", "a", "Test"));
//create a function that accepts a callback
function executeCallback(callback) {
    console.log("executing call back function...");
    callback("this is a callback message");
}
//callback function
function printMessage(message) {
    console.log("callback message: " + message);
}
executeCallback(printMessage);
