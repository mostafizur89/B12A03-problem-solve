/** Problem -01 ( Divide the Asset ) */
var area = 2060;
//write your code here

var result = area / 2;
console.log(result);



/** Problem -02 ( Cycle or Laptop ) */
var money = 45000;
//write your code here

if(money >= 25000){
    console.log("Laptop")
}
else if(money >= 10000){
    console.log("Cycle")
}
else{
    console.log("Chocolate")
}



/** Problem -03 ( Medicine Planner ) */
var lastDay = 6 ;
//write your code here

var i = 1;
while( i <= lastDay) {
    if(i % 3 === 0){
    console.log(i,  "- medicine");
    } else{
    console.log(i,  "- rest");}
    i++
}



/** Problem 04 - (Delete / Store) */
var fileName= "#pdfData.ocx";
//write your code here

var part = fileName.slice(-3);
var partss = fileName.slice(-4);
var parts = fileName.slice(0,1);
if( part === ("pdf") || partss === ("docx") || parts === ("#")){
    console.log("Store");
}
else{
    console.log("Delete")
}



/** Problem 05 - ( PH Email Generator )  */
var student= { name: "monu" , roll: 99 ,department: "eee" };
//write your code here

var fullMaile = student.name + student.roll + '.' + student.department + "@ph.ac.bd";
console.log(fullMaile);



/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here

var perchentage = 0.05;
for (var i = 1; i <= experience; i++){
    startingSalary *= (1 + perchentage);
}
console.log(`${startingSalary.toFixed(2)}`);