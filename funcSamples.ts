function display(msg: String)
{
    console.log("hello and welcome" + msg)
}

display ("name1")
display ("name2")

function add (a: number, b: number): number 
{
    return a + b
}

console.log ("the sum of a and b is " + add(10, 20))


let mul = function  (a: number, b: number) 
{
    if(a>0 && b>0)
    {
        return a*b
    }
}

console.log ("the multiplication of a and b is " + mul(10, 20))

//ES6 arrow function

let div = (a: number, b: number) => 
    {
    if(a>0 && b>0)
    {
        return a/b
    }
}

console.log ("the division of a and b is " + div(10, 20))

//optional paramater

function addAll(a: number, b: number, c?:number): number
{
    if(c==undefined)

        {
            return a+b
        }
        else{
            return a+b+c
        }
}

console.log ("the sum of a  b and c is " + addAll(10, 20, 30))
console.log ("the sum of a and b is " + addAll(10, 20))

//default paramater

function addThree(a: number, b: number, c:number = 5): number
{
    
            return a+b+c
        
}

console.log ("the sum of a  b and c is " + addThree(10, 20, 30))
console.log ("the sum of a and b with default c is " + addThree(10, 20))






function addAllStrings(...strs: String[] ): String
{
    return strs.join(" * ")
}

console.log ("concatnated string is "+ addAllStrings("this", "is", "a", "Test"))

//create a function that accepts a callback

function executeCallback(callback: (msg:String)=> void)
{
    console.log("executing call back function...")

    callback("this is a callback message")
}

//callback function

function printMessage (message: String)

{
console.log("callback message: " + message)

}

executeCallback (printMessage)


