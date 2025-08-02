function myname3() {
    var name1 = "nashra";
    var name2 = "malaika";
    return name2;
}
console.log("name2");
//function halffryegg():number{
//let cooked:number = 1 + 1.5 +2
//console.log (cooked)
// return cooked}
//const response:number = halffryegg()
//console.log(response)
//parameters and arguments
function halffryegg(egg, butter, salt) {
    return egg + butter + salt;
}
var response = halffryegg(1, 1.5, 2);
console.log(response);
//dynamic function jo hr jaga use ho saky
//function Myteachers(teacher1:string,teacher2:string,teacher3:string,teacher4:string){
//  return teacher1 + teacher2 + teacher3 + teacher4 
//}
//const responsee = Myteachers ("asharib","ubaid", "hafsa","naeem")
//(console.log(responsee);
function Myteachers(teacher1, teacher2, teacher3) {
    return teacher1 + teacher2 + teacher3;
}
var responsee = Myteachers("asharib", "ubaid", "hafsa");
console.log(responsee);
function myname(name) {
    return name;
}
var name1 = myname("nashra");
console.log(name1);
function chai(water, sugar, teabag, milk) {
    return water + sugar + teabag + milk;
}
var mychai = chai(1, 2, 1, 1);
console.log(mychai);
function students(student1, student2, student3) {
    return student1 + student2 + student3;
}
var no1 = students(92, 68, 46);
console.log(no1);
function sisters(sister1, sister2, sister3, sister4) {
    return sister1 + sister2 + sister3 + sister4;
}
var name5 = sisters("samra", "nashra", "ruby", "laiba");
console.log(name5);
function myfriends() {
    var friends = ("hina, bisma, dania");
    return friends;
}
var friend = myfriends();
console.log(friend);
function cozns() {
    var name = "mahnoor,ramsha,laraib";
    console.log(name);
}
cozns();
function mymarks() {
    var marks = (66 + 89 + 92);
    return marks;
}
var marks1 = mymarks();
console.log(marks1);
function hello(message) {
    return message;
}
hello("ubaid");
console.log(hello("ubaid"));
function message(age) {
    return age;
}
//message(24)
console.log(message(24));
console.log(message("twenty"));
//general function
function mynames(firstName, secondName) {
    console.log(myname);
}
mynames("nashra", "zahid");
//arrow function
var add = function (add1, add2) {
};
//callback function 
function greeting(askname) {
    console.log("hello", "greet");
    askname();
}
function askname() {
    console.log("enter your name");
}
greeting(askname);
function info(name) {
    console.log("programmer");
}
function myname6(callback) {
    console.log("my name is nashra");
}
info(myname6);
