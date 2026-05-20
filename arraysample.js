var numbers = [549, 6546, 397, 77, 99];
console.log(numbers);
numbers.push(777);
console.log(numbers);
console.log(numbers.length);
var poppedElem = numbers.pop();
console.log(poppedElem);
console.log(numbers.length);
var names = ["tester", "manager", "admin"];
console.log(names);
var empIDs = [999, 888, "777"];
console.log(empIDs);
//tuple
var empList = [[101, "name1"], [102, "name2"]];
console.log("details of emp2 " + empList[1]);
var scores = [23, 54, 23, 76, 99];
scores.forEach(function (score, index) {
    console.log('Element at index ${index}: ${score}');
    console.log("Element at index ".concat(index, ": ").concat(score));
});
for (var i = 0; i < scores.length; i = i + 2) {
    console.log("Element at index ".concat(i, ": ").concat(scores[i]));
}
for (var _i = 0, scores_1 = scores; _i < scores_1.length; _i++) {
    var score = scores_1[_i];
    console.log(score);
}
var hasHighScore = scores.some(function (score) { return score > 100; });
console.log('any score over 100? ' + hasHighScore);
