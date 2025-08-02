var myProperties = {
    name: "nashra",
    age: 24,
    rollno: 15156,
    address: "karachi",
}, cities = {
    country: "pakistan",
    city: "karachi",
    postal: 11228,
};
console.log(myProperties);
console.log(myProperties.age);
console.log(myProperties["rollno"]);
var userPrompt = "name";
console.log(myProperties[userPrompt]);
var mysister = {
    name: "ruby",
    age: 21,
    address: {},
    country: "pakistan",
    city: "karachi",
    rollno: 12345,
};
//union litreals
var rollno1;
rollno1 = "PIAIC-198765";
rollno1 = 123455678;
rollno1 = false;
console.log(rollno1);
var myInfo = {
    name: "nashra",
    class: "BA",
    age: 24,
    rollno: 22335,
}, moreInfo = {
    address: "house 4 ,street RK",
    city: "karachi",
    country: "pakistan",
};
var student = {
    name: "tabinda",
    class: 8,
    rollno: 32445
}, marks = {
    english: 55,
    math: 65,
    urdu: 48
};
console.log(myInfo.name);
console.log(moreInfo.city);
console.log(student);
console.log(student.name);
console.log(marks.english);
var generalInformation = {
    name: "Nashra",
    age: 24,
    cnicno: 24241568
}, student2 = {
    name: "ramish",
    age: 17,
    cnicno: 244667922
}, student3 = {
    name: "ruby",
    age: 21,
    cnicno: 244667922
};
var teacher = {
    name: "okasha",
    rollno: 35,
    experience: 3
};
var ice_cream = "vanila";
console.log(ice_cream);
//structural type
//fresh object
//steal object
var ball = {
    diameter: 10,
};
var sphare = {
    diameter: 20,
};
var tube = {
    diameter: 30,
    length: 35,
};
ball = sphare;
sphare = ball;
console.log(ball);
console.log(sphare);
//ball 
ball = tube;
console.log(ball);
console.log(sphare);
console.log(tube);
var info = {
    name: "nashra",
    age: 21
};
var bio = {
    name: "laiba",
    age: 24
};
info = bio;
console.log(bio);
console.log(info);
