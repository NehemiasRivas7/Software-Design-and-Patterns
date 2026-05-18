

// A CALLBACK EXAMPLE bY ITSSELF
//setTimeout(() => {
  //  console.log("Print this after two seconds");
//}, 2000);

// a manual example

function doTask(name, callback) {
    console.log(`I will do a ${name}`);
    callback();
    console.log("I was before the compelte callback, but I feel I'll be printed before because JS will keep menawhile the callback is hoped to be printed");
}

console.log(doTask("Cleaning", () =>  {
    console.log("ACTUALLY BEFORE");
    setTimeout(() => {
    console.log("Print this after two seconds II");
}, 2000);
}));

// EXERCISE
function cocinar(platillo, callback) {
    console.log(`Cocinando ${platillo}`);
    callback();
}

console.log(cocinar("Shrimp", () => {
    console.log("PLatillo listo");
}));
