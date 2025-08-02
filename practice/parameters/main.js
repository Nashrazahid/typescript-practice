//function default parameter
function greet(name) {
    if (name === void 0) { name = "user"; }
    console.log("hello ".concat(name));
}
greet("sir okasha");
function infer(number) {
    if (number === void 0) { number = 92330532; }
    console.log("my number is ".concat(number));
}
infer();
function welcomeuser(name) {
    if (name === void 0) { name = "user"; }
    console.log("welcome ".concat(name));
}
welcomeuser();
//optional parameter
function greets(name) {
    console.log("hello ".concat(name));
}
greets();
function value(no1) {
    console.log("no of ".concat(no1));
}
value(1 + 2);
//rest parameter
function hellouser() {
    var name = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        name[_i] = arguments[_i];
    }
    console.log("hello ".concat(name));
}
hellouser("nashra", "samra", "laiba", "ruby");
function sum() {
    var no3 = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        no3[_i] = arguments[_i];
    }
    console.log("sums of ".concat(no3));
}
sum(2 + 4 + 5 + 6);
