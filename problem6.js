/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here

var perchentage = 0.05;
for (var i = 1; i <= experience; i++){
    startingSalary *= (1 + perchentage);
}
console.log(`${startingSalary.toFixed(2)}`);