// Build a simple login + role-check system that verifies username/password and shows a different message based on admin/user role — combine everything from this module (comparison, logical operators, if-else, ternary).

let username = "admin";
let password = "admin123";
let role = "admin";
if (username === "admin" && password === "admin123") {
    let message = (role === "admin") ? "Welcome, Admin!" : "Welcome, User!";
    console.log(message);
}
else {
    console.log("Invalid credentials");
}