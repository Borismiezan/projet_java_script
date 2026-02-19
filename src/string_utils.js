function reverseString(str) {
  return String(str).split('').reverse().join('');
}

function countChars(str) {
  return String(str).length;
}

function capitalizeWords(sentence) {
  return String(sentence)
    .split(' ')
    .map(word => (word.length ? word[0].toUpperCase() + word.slice(1) : ''))
    .join(' ');
}

module.exports = {
  reverseString,
  countChars,
  capitalizeWords,
};
