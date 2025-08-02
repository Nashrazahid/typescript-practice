var Days;
(function (Days) {
    Days[Days["monday"] = 2] = "monday";
    Days[Days["tuesday"] = 3] = "tuesday";
    Days[Days["wednesday"] = 4] = "wednesday";
})(Days || (Days = {}));
console.log(Days["wednesday"]);
console.log(Days[0]);
console.log(Days.tuesday);
console.log(Days.monday);
var Days2;
(function (Days2) {
    Days2["thursday"] = "sunny wheather";
    Days2["friday"] = "rainy day";
    Days2["saturday"] = "dry day";
})(Days2 || (Days2 = {}));
console.log(Days2);
var day3;
(function (day3) {
    day3[day3["jan"] = 23] = "jan";
    day3[day3["feb"] = 15] = "feb";
    day3[day3["mar"] = 25] = "mar";
})(day3 || (day3 = {}));
console.log(day3);
console.log(day3[25]);
console.log(day3.feb);
var day5;
(function (day5) {
    day5[day5["nashra"] = 0] = "nashra";
    day5[day5["samra"] = 1] = "samra";
    day5[day5["laiba"] = 2] = "laiba";
})(day5 || (day5 = {}));
console.log(day5);
console.log(day5.samra);
console.log(day5[2]);
var day6;
(function (day6) {
    day6["red"] = "red";
    day6["blue"] = "blue";
    day6["green"] = "green";
})(day6 || (day6 = {}));
console.log(day6);
