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