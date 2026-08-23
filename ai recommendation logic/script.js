function getRecommendation() {
  const input = document.getElementById("userInput").value.toLowerCase();
  let recommendation = "";
  if (input.includes("movie")) {
    recommendation = "🎬 Recommended: Inception, Interstellar, or The Matrix.";
  } else if (input.includes("book")) {
    recommendation = "📚 Recommended: 'Atomic Habits', '1984', or 'The Alchemist'.";
  } else if (input.includes("tech")) {
    recommendation = "💻 Recommended: Learn AI with TensorFlow.js or explore Web3 projects.";
  } else if (input.includes("music")) {
    recommendation = "🎵 Recommended: Coldplay, Imagine Dragons, or A.R. Rahman.";
  } else {
    recommendation = "🤖 Sorry, I don’t have a recommendation for that yet!";
  }

  document.getElementById("result").innerText = recommendation;
}
