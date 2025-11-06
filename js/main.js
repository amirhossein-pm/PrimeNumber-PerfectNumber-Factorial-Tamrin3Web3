let number = +prompt("Please enter a number :");
let factorial = 1;

if (number >= 1) {
  for (let i = 1; i <= number; i++) {
    factorial *= i;
  }
  for (let i = 1; i <= number; i++) {
    let count = 0;
    for (let j = 1; j <= i; j++) {
      if (i % j == 0) {
        count++;
      }
    }
    if (count == 2) {
      document.write(`<div class="prime number">Prime number: ${i}</div>`);
    }
    let sum = 0;
    for (let j = 1; j < i; j++) {
      if (i % j == 0) {
        sum += j;
      }
    }
    if (sum == i) {
      document.write(`<div class="perfect number">Perfect number: ${i}</div>`);
    }
  }
  document.write(
    `<div class="factorial">Factorial of ${number} = ${factorial}</div>`
  );
} else {
  document.write(
    "<div class='factorial'>Please enter the number from 1 onwards.</div>"
  );
}
