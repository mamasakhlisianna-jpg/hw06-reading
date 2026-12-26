
// reading.js - a week of reading

// Data
let sum = 0;
let bigDays = 0;
let daysRead = 0;

// Calculation: reading for one week
for (let day = 1; day <= 7; day++) {
  // Day 4 is a rest day
  if (day === 4) {
    continue;
  }

  const pages = 10 + day;

  sum += pages;
  daysRead++;

  // Count days with more than 13 pages
  if (pages > 13) {
    bigDays++;
  }
}

// Average pages per reading day
const average = sum / daysRead;

// While loop: finishing a 200-page book
let bookPagesRead = 0;
let bookDays = 0;

while (bookPagesRead < 200) {
  bookPagesRead += 15;
  bookDays++;
}

// Results
console.log("Total pages read:", sum);
console.log("Reading days:", daysRead);
console.log("Days with more than 13 pages:", bigDays);
console.log("Average pages per day:", average);
console.log("Days to finish a 200-page book:", bookDays);
console.log("Pages read in the book:", bookPagesRead);
