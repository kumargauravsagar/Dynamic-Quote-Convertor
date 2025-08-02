
const quotes = [
  "In the middle of difficulty lies opportunity. – Albert Einstein",
  "Life is what happens when you're busy making other plans. – John Lennon",
  "Do not take life too seriously. You will never get out of it alive. – Elbert Hubbard",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. – Winston Churchill",
  "Don’t watch the clock; do what it does. Keep going. – Sam Levenson",
  "The only place where success comes before work is in the dictionary. – Vidal Sassoon",
  "Believe you can and you're halfway there. – Theodore Roosevelt",
  "Your time is limited, so don’t waste it living someone else’s life. – Steve Jobs",
  "Push yourself, because no one else is going to do it for you. – Unknown",
  "Live as if you were to die tomorrow. Learn as if you were to live forever. – Mahatma Gandhi",
  "The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice. – Brian Herbert",
  "Change is the end result of all true learning. – Leo Buscaglia",
  "You are braver than you believe, stronger than you seem, and smarter than you think. – A.A. Milne",
  "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment. – Ralph Waldo Emerson",
  "Confidence comes not from always being right but from not fearing to be wrong. – Peter T. Mcintyre",
  "Happiness is not something ready-made. It comes from your own actions. – Dalai Lama",
  "The best way to cheer yourself is to try to cheer someone else up. – Mark Twain",
  "No act of kindness, no matter how small, is ever wasted. – Aesop",
  "Knowing yourself is the beginning of all wisdom. – Aristotle",
  "The fool doth think he is wise, but the wise man knows himself to be a fool. – William Shakespeare"
];

function genrateQuotes() {
  const text = document.getElementById("quote");
  const index = Math.floor(Math.random() * quotes.length);
  text.textContent = quotes[index];
}

// Change quote every 3 seconds
setInterval(genrateQuotes, 3000);

// Background color changer every 5 seconds
const colors = ["#f44336", "#4CAF50", "#2196F3", "#FF9800", "#9C27B0", "#3F51B5", "#00BCD4", "#8BC34A"];

function changeBackgroundColor() {
  const index = Math.floor(Math.random() * colors.length);
  document.body.style.backgroundColor = colors[index];
}

// Change background color every 5 seconds
setInterval(changeBackgroundColor,3000);
