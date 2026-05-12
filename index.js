// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const dateFormatter = require('./dateFormatter');

const dateInput = prompt('Enter a date in the format YYYY-MM-DD: ');
const inputDate = new Date(dateInput);
if (isNaN(inputDate)) {
  console.log(
    'Invalid date. Please enter a valid date in the format YYYY-MM-DD.'
  );
  return;
}

const dateFormat = prompt('Choose a format (YYYY-MM-DD or DD/MM/YYYY): ');
if (dateFormat === 'YYYY-MM-DD') {
  console.log(
    `The date formatted as ${dateFormat} is ${dateFormatter.formatToYYYYMMDD(
      dateInput
    )}`
  );
} else if (dateFormat === 'DD/MM/YYYY') {
  console.log(
    `The date formatted as ${dateFormat} is ${dateFormatter.formatToDDMMYYYY(
      dateInput
    )}`
  );
} else {
  console.log(
    'Invalid format choice. Please choose either YYYY-MM-DD or DD/MM/YYYY.'
  );
}
