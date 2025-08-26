// Timers : Timers are used for scheduling 
// It lets us schedule a JS code to run after a particular time

// Types of Timers : 
// 1. setTimeout(callback fucntion, delay(ms), arg1,arg2,..)
// setTimeout is used to run a "funciton" once after a certain "delay"
console.log("START");
setTimeout(function(){
  console.log("This runs after 10second");
} , 10000);
console.log("END"); // Here function executes after 10second

// 2. setInterval(callback function, interval, arg1,arg2,...)
// It is used to run something repeteadly at certain interval
// har ek particular interval par function ko run krta hai
console.log("START");
setInterval(function(){
  console.log("This runs after 5second");
} , 5000);
console.log("END");

// 3. Stopping Timers : 
// (a) clearTimeout(variable) : Cancels a timer that was set with setTimeout // Nothing will happen
// (b) clearInterval(variable) : Cancels a timer that was set with setInterval 
