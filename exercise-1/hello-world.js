var firstName = "Zaki";
var lastName = "Mohammed";
var greeter = function (first, last) {
    return "Hello ".concat(first, " ").concat(last);
};
console.log(greeter(firstName, lastName));
