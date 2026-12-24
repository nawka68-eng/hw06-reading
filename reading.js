// reading.js - a week of reading
let sum = 0;
let bigDays = 0;

for (let day = 1; day <= 7; day++) {
  const pages = 10 + day;
  // your code here
  console.log('day',day,'pages',pages);
if ( day === 4){
    continue;
}
sum += pages;
if (pages > 13){
    bigDays++;
}
}
const avg = sum / 7;
console.log('sum:', sum);
console.log('avg:', avg);
console.log('bigDays:', bigDays);
let totalPages = 0;
let days = 0;
while (totalPages < 200) {
totalPages += 15;
days++;
}
console.log(days);
