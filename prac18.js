// Build a simple discount system: if cart total is above 1000 AND the user is a member, apply a 20% discount; if only above 1000, apply a 10% discount; otherwise, no discount — use logical operators combined with if-else if.

let curt = 2000;
let isMember = false;

if ( curt>1000 && !isMember) {
    console.log(curt*0.9, "you are not a member, 10% discount applied");
}
else if (curt>1000 && isMember) {
    console.log(curt*0.8, "you are a member, 20% discount applied");
}
else {
    console.log(curt, "no discount applied");
}