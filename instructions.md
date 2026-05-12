### Challenge: 
Create a module called `dateFormatter` that contains two functions `formatToYYYYMMDD` and `formatToDDMMYYYY`. Each function should take a JavaScript Date object as a parameter and return the date formatted as either YYYY-MM-DD or DD/MM/YYYY. In a separate file, use the `prompt()` function to ask the user to enter a date in the format YYYY-MM-DD. Then ask the user to select a format (YYYY-MM-DD or DD/MM/YYYY). Convert the date into the selected format using the functions from the `dateFormatter` module and display the result using template literals.

#### Instructions:

1. Create a new JavaScript file called `dateFormatter.js`.
2. Inside the `dateFormatter.js` file, create a function called `formatToYYYYMMDD` that takes one parameter: `inputDate`.
   - Use the JavaScript Date object methods to extract the year, month, and day from `inputDate`.
   - Format the date to YYYY-MM-DD and return the result.
3. Create another function called `formatToDDMMYYYY` that takes one parameter: `inputDate`.
   - Use the JavaScript Date object methods to extract the day, month, and year from `inputDate`.
   - Format the date to DD/MM/YYYY and return the result.
4. Export both functions using the `module.exports` syntax.
5. In another JavaScript file called `index.js`, import the functions from the `dateFormatter` module.
6. Use the `prompt()` function to ask the user to enter a date in the format YYYY-MM-DD.
7. Convert the entered date to a JavaScript Date object.
8. Use the `prompt()` function to ask the user to select a format (YYYY-MM-DD or DD/MM/YYYY).
9. Call the appropriate function from the `dateFormatter` module to convert the date into the selected format.
10. Use a template literal to display the formatted date in a descriptive message using `console.log()`.

#### Example of user input and output:

```
Enter a date in the format YYYY-MM-DD: > 2023-09-17
Choose a format (YYYY-MM-DD or DD/MM/YYYY): > DD/MM/YYYY
The date formatted as DD/MM/YYYY is 17/09/2023.
```
