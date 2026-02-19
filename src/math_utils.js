function factorial(n) {
  n = Number(n);
  if (!Number.isInteger(n) || n < 0) return undefined;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function isPrime(n) {
  n = Number(n);
  if (!Number.isInteger(n) || n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  const limit = Math.floor(Math.sqrt(n));
  for (let i = 3; i <= limit; i += 2) if (n % i === 0) return false;
  return true;
}

function fibonacci(terms) {
  terms = Number(terms);
  if (!Number.isInteger(terms) || terms <= 0) return [];
  const res = [];
  for (let i = 0; i < terms; i++) {
    if (i === 0) res.push(0);
    else if (i === 1) res.push(1);
    else res.push(res[i - 1] + res[i - 2]);
  }
  return res;
}

module.exports = {
  factorial,
  isPrime,
  fibonacci,
};
