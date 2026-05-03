 // Time and date in javaScript
//  const today = new Date();
//  console.log(today); // to print the current date

//  // To modify the date according to us
//  const birthday = new Date("2004-05-30");
//  console.log(birthday);

//  //For extract the year, month , date, hours, minutes,seconds and miliseconds
//  const dateNow = new Date();
//  console.log(dateNow.getFullYear());
//  console.log(dateNow.getMonth()+1);
//  console.log(dateNow.getDate());
//  console.log(dateNow.getDay())
//  console.log(dateNow.getTime())
//  console.log(dateNow.getHours())
//  console.log(dateNow.getMinutes())
//  console.log(dateNow.getSeconds())
//  console.log(dateNow.getMilliseconds())

 // set or modify the date and time
//  let date = new Date();
//  date.setFullYear(2025)
//  date.setMonth(6)
//  date.setDate(23)
//  date.setHours(6)
//  date.setMinutes(45)
//  date.setSeconds(32)
//  console.log(date)

//Set date to string
// let today = new Date();
// console.log(today.toDateString())
// console.log(today.toTimeString())
// console.log(today.toLocaleDateString())
 
//Get current time stamp and difference

let startdate = new Date("2025-12-21");
let endDate = new Date("2026-01-03");
const timediff = endDate.getTime() - startdate.getTime();
const dayDiff = timediff /(1000 * 60 * 60 *24);
console.log(dayDiff);