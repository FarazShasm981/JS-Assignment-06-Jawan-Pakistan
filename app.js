//  ! CHAPTER # 31 to 34 // // //

// Question # 01 Start
// var date = new Date();
// document.write(date);
// Question # 01 End

// Question # 02 Start
// var monthArr = [
//   "January",
//   "February",
//   "March",
//   "April",
//   "May",
//   "June",
//   "July",
//   "August",
//   "September",
//   "October",
//   "November",
//   "December",
// ];
// var date = new Date();
// var month = monthArr[date.getMonth()];
// document.write(`Current Month Is : ${month}`)
// Question # 02 End

// Question # 03 Start
// var dayArr = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
// var day = new Date();
// var showDay = dayArr[day.getDay()];
// alert("Today is : " + showDay);
// Question # 03 End

// Question # 04 Start
// var dayArr = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// var day = new Date();
// var showDay = dayArr[day.getDay()];
// if (showDay === "Sat" || "Sun") {
//   alert("Its Fun Day");
// }else{
//     alert("Its working Day")
// }
// Question # 04 End

// Question # 05 Start
// var date = new Date();
// var days = date.getDate();
// if (days < 16) {
//   alert("First Fifteen Days of the month");
// } else if (days > 16 && days < 32) {
//   alert("Last Days of the month");
// } else {
//   alert("Enjoy This Month");
// }
// Question # 05 End

// Question # 06 Start
// var date = new Date();
// var getSec = date.getTime();
// var getMin = Math.round(getSec / (1000 *60 ));
// document.write(`Current Date : ${date}<br>Elapsed Miliseconds since January 1, 1970 : ${getSec}<br>Elapsed Minutes since January 1, 1970 : ${getMin}`)
// Question # 06 End

// Question # 07 Start
// var now = new Date();
// var hours = now.getHours();
// console.log(hours);
// if (hours <= 11) {
//   alert("It's AM");
// } else if (hours > 11 && hours < 23) {
//   alert("It's PM");
// } else {
//     console.log("Have a Good Day!");
// }
// Question # 07 End

// Question # 08 Start
// var laterDate = new Date("31 December 2025");
// document.write("Later Date : " + laterDate );
// Question # 08 End

// Question # 09 Start
// var now = new Date("21 September 2025");
// var ramadan = new Date("2 March 2025");
// var minus = now.getTime() - ramadan.getTime();
// var days = Math.floor(minus / (1000 * 60 * 60 * 24));
// document.write(`${days} days have passed since 1st Ramadan,2025`);
// Question # 09 End

// Question # 10 Start
// var currDate = new Date();
// var prevDate = new Date("1 January 2015");
// var miliSec = currDate.getTime() - prevDate.getTime();
// var SecPass = Math.floor(miliSec / (1000 * 60));
// document.write(
//   `On Reference date ${currDate},<br>${SecPass} seconds had passed since beginning of 2015`
// );
// Question # 10 End

// Question # 11 Start
// var currDate = new Date();
// var hours = currDate.getHours();
// document.write("Current Date : " + currDate + "<br>");
// currDate.setHours(hours -1)
// document.write("1 hour ago,it was " + currDate)
// Question # 11 End

// Question # 12 Start
// var currTime = new Date();
// var years = currTime.getFullYear();
// document.write("Current Date : "+ currTime + "<br>");
// currTime.setFullYear(years -100);
// document.write("100 Years Back, it was "+ currTime);
// Question # 12 End

// Question # 13 Start
// var userBY = parseFloat(prompt("Enter Your Birth Year"));
// var currDate = new Date();
// var currYear = currDate.getFullYear();
// var age = currYear - userBY;
// document.write(`Your Age is : ${age}<br>Your Birth Year is : ${userBY}`)
// Question # 13 End

// Question # 14 Start
// var monthArr = [
//   "January",
//   "February",
//   "March",
//   "April",
//   "May",
//   "June",
//   "July",
//   "August",
//   "September",
//   "October",
//   "November",
//   "December",
// ];
// var userName = prompt("Enter Your Billing Name");
// var now = new Date();
// var currMon = monthArr[now.getMonth()];
// var units = parseFloat(prompt("Enter Your Electricity Units"));
// var charges = 25;
// var dueDate = units * charges;
// var lateCharg = 350;
// var afterDate = dueDate + lateCharg;
// document.write(`Customer Name : ${userName}<br>Month : ${currMon}<br>Number of Units : ${units}<br>Charges Per Unit : ${charges}<br>Net Amount Payable (Within Due Date) : ${dueDate}<br> Late Payment Surcharge : ${lateCharg}<br>Gross Amount Payable (After Due Date) : ${afterDate}`)
// Question # 14 End
