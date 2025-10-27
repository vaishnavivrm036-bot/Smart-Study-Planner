const quotes = [
  "Push yourself, because no one else will do it for you.",
  "Success is the sum of small efforts repeated daily.",
  "Study hard, and the results will follow.",
  "Your future depends on what you do today.",
  "Every expert was once a beginner."
];

document.getElementById("quote").innerText =
  quotes[Math.floor(Math.random() * quotes.length)];