function batteryBars(p) {
// your code here
  if(percent===100){
  return `[#####]`;
  }
  if(percent>=80){
  return `[####.]`;
  }
  else if(percent>=60){
  return `[###..]`;
  }
  else if(percent>=40){
  return `[##...]`;
  }
  else if(percent>=20){
  return `[#....]`;
  }
  else if(percent>=0){
  return `[.....]`;
  }
}