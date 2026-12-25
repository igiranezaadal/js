function batteryBars(percent) {
//  your code here
//  a pro =>
//   r = Math.floor(p / 20);
//   return `[${"#".repeat(r)}${".".repeat(5 - r)}]`; 

  if(percent===100)return `[#####]`;
  else if(percent>=80) return `[####.]`;
  else if(percent>=60) return `[###..]`;
  
  else if(percent>=40) return `[##...]`;
  
  else if(percent>=20) return `[#....]`;
  
  else if(percent>=0) return `[.....]`;
  
}

console.log(batteryBars(100))  // => "[#####]"
console.log(batteryBars(70))   // => "[###..]"
console.log(batteryBars(20))   // => "[#....]"
console.log(batteryBars(19))   // => "[.....]"
console.log(batteryBars(0))    // => "[.....]"