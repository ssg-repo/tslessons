/*
console.log("start")

setTimeout(()=>
{
    console.log("inside set timeout")
}, 2000)

console.log ("end")
*/

//to make it synchronous there are 3 methods
//callback function
//using promise
//using async / wait


//1. using callback

console.log("start")
function fetchdata (callback)
{
    setTimeout(()=>
    {
        console.log("data fetched")
        callback()
    }, 4000)
}

fetchdata (()=>
{
    console.log("continue after data fetched")
})
console.log("end")