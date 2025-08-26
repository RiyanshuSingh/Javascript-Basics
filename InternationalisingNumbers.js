let n = 1234567.89;
console.log(n.toLocaleString("en-US")); // 1,234,567.89

console.log(n.toLocaleString("en-US" , {style : "currency" , currency : "USD"})); // $1,234,567.89
console.log(n.toLocaleString("en-GB" , {style : "currency" , currency : "GBP"})); // £1,234,567.89

