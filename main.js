const now = new Date();

const dd   = String(now.getDate()).padStart(2, '0');
const mm   = String(now.getMonth() + 1).padStart(2, '0');
const yyyy = now.getFullYear();
const hh   = String(now.getHours()).padStart(2, '0');
const min  = String(now.getMinutes()).padStart(2, '0');

const result = `${dd}.${mm}.${yyyy} | ${hh}:${min}`;
console.log(result);

let message = "user@example.com";

const isValid =
  message.includes('@') &&
  message.indexOf('@') !== 0 &&
  !message.endsWith('.');

console.log(isValid);

let str = "Central Intelligence Agency";

const abbr = str
  .split(' ')
  .map(word => word[0])
  .join('')
  .toUpperCase();

console.log(abbr);

let Mus = ['bad', 'wrong'];
let str2 = "This is a BAD idea";

const hasBanned = Mus.some(word =>
  str2.toLowerCase().includes(word)
);

console.log(hasBanned);

let str3 = "яблоко , банан,апельсин , киви";

let Mus2 = str3
  .split(',')
  .map(item => item.trim());

console.log(Mus2);

let str4 = "photo.png";

const dotIndex = str4.lastIndexOf('.');
const newName  = str4.slice(0, dotIndex) + '.webp';

console.log(newName);

let str5 = "Hello World";

const count = (str5.match(/[aeiou]/gi) || []).length;

console.log(count);