let firstName: string = "Zaki";
let lastName: string = "Mohammed";

let greeter = (first: string, last: string) => {
    return `Hello ${first} ${last}`;
};

console.log(greeter(firstName, lastName));