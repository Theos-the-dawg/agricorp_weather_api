// Define two dates
const date1 = new Date('2026-08-11T09:30:00');
const date2 = Date.now()//new Date('2026-08-11T09:30:00');

// Calculate the raw difference in milliseconds (the "timedelta")
const diffInMs = Math.abs(date2 - date1);

// Convert milliseconds into human-readable units
const msInSecond = 1000;
const msInMinute = msInSecond * 60;
const msInHour = msInMinute * 60;
const msInDay = msInHour * 24;

const days = Math.floor(diffInMs / msInDay);                 // 1
const hours = Math.floor((diffInMs % msInDay) / msInHour);   // 4
const minutes = Math.floor((diffInMs % msInHour) / msInMinute);
console.log(days,hours,minutes)