
# HW06 - Reading Tracker

## Description

A reading tracker that calculates total pages read during one week, counts reading days, finds the average pages per day, and calculates how many days are needed to finish a 200-page book.

## Reading Rules

- On day 1, read 11 pages.
- Each following day, read one page more than the previous day.
- Day 4 is a rest day and is skipped using continue.
- Count days when more than 13 pages are read.
- Calculate the average using actual reading days.
- Use a while loop to calculate the days needed to finish a 200-page book by reading 15 pages per day.

## Trace Table

| Day | Pages | Total |
|---|---:|---:|
| 1 | 11 | 11 |
| 2 | 12 | 23 |
| 3 | 13 | 36 |
| 4 | - | 36 |
| 5 | 15 | 51 |
| 6 | 16 | 67 |
| 7 | 17 | 84 |

Day 4 is a rest day and is skipped using continue.

## Terminal Output

Total pages read: 84
Reading days: 6
Days with more than 13 pages: 3
Average pages per day: 14
Days to finish a 200-page book: 14
Pages read in the book: 210

## Results

- Total pages read: 84
- Reading days: 6
- Days with more than 13 pages: 3
- Average: 14 pages per day
- Days to finish a 200-page book: 14
- Final pages: 210

## JavaScript Concepts Used

- Variables
- for loop
- while loop
- if condition
- continue
- Arithmetic operations
