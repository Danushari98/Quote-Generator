const quotes = [
  { quote: "The best way to predict the future is to invent it.", author: "Alan Kay" },
  { quote: "Life is 10% what happens to us and 90% how we react to it.", author: "Charles R. Swindoll" },
  { quote: "Good things take time.", author: "Danush" },
  { quote: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { quote: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
];

const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const newQuoteBtn = document.getElementById("new-quote");

function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

newQuoteBtn.addEventListener("click", () => {
  const randomQuote = getRandomQuote();
  quoteEl.textContent = `"${randomQuote.quote}"`;
  authorEl.textContent = `- ${randomQuote.author}`;
});
