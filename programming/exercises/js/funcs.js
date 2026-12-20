//its getting harder..... however i only have weekend time to use computer(iMac12,1 (1.0)) cuz im boarder lol 
function max3(a, b, c) {
  let max = a;          // 假设 a 是最大的
  if (b > max) max = b; // 如果 b 比目前的老大还大，老大换成 b
  if (c > max) max = c; // 如果 c 比目前的老大还大，老大换成 c
  return max;           // 把老大交出去
}
console.log(max3(3, 9, 5))  
console.log(max3(9, 3, 5))
console.log(max3(3, 5, 9))

//second function lol btw what is String.prototype.repeat?
function repeat(text, n) {
  let result = ""
  for (let i = 0; i < n; i++) {
  result += text;
}
  return result;
}
console.log(repeat("lol", 100))
console.log(repeat("this will repeat 114 times", 114))
console.log(repeat("no String.prototype.repeat", 100))

//third function writing in 2026/12/20
function isAdult(age) {
  if (age >= 18) { //if age >= 18, pass
  return true;
  } else {
  return false;
  }
 }
function canVote(age, hasCard) {
  return isAdult(age) && hasCard;
}
function celsiusToFahrenheit(c) {
  return c * 1.8 + 32;
}
console.log(celsiusToFahrenheit(0))
console.log(celsiusToFahrenheit(100))
console.log(isAdult(20));          // true
console.log(isAdult(15));          // false
console.log(canVote(20, true));    // true
console.log(canVote(20, false));   // false
console.log(canVote(15, true));    // false
 

