let numbers: number[] = [549,6546,397,77,99]
console.log(numbers)

numbers.push(777)
console.log(numbers)
console.log(numbers.length)

let poppedElem = numbers.pop()
console.log(poppedElem)
console.log(numbers.length)

let names = ["tester","manager","admin"]
console.log(names)


let empIDs: (number | String)[] = [999, 888, "777"]
console.log(empIDs)

//tuple

let empList: [number, String][] = [[101,"name1"],[102,"name2"]]
console.log("details of emp2 "+ empList[1])


let scores: number [] = [23, 54, 23, 76, 99]
scores.forEach((score, index) => {
    console.log ('Element at index ${index}: ${score}'); //string
    console.log (`Element at index ${index}: ${score}`); //template literal

});

for (let i=0; i<scores.length; i=i+2)
{
        console.log (`Element at index ${i}: ${scores[i]}`);

}

for (let score of scores)
{
    console.log(score)
}


var hasHighScore = scores.some (score => score>100)
console.log('any score over 100? '+ hasHighScore)


