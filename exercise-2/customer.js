var Customer = /** @class */ (function () {
    function Customer() {
        this.firstName = "";
        this.lastName = "";
    }
    Customer.prototype.greeter = function () {
        console.log("Hello ".concat(this.firstName, " ").concat(this.lastName));
    };
    return Customer;
}());
var customer1 = new Customer();
customer1.firstName = "Zaki";
customer1.lastName = "Mohammed";
customer1.greeter();
