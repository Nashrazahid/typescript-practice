"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.subject = void 0;
function subject() {
    var name = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        name[_i] = arguments[_i];
    }
    console.log("my favourite subject is ".concat(name));
}
exports.subject = subject;
subject("english", "urdu", "math");
var mysister = "laiba";
console.log(mysister);
exports.default = mysister;
