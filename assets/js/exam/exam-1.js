const answers = [
  "have known",
  "have played",
  "has been",
  "have wanted",
  "has smoked",
  "have had",
  "has worked",
  "has watched",
  "have never liked",
  "have ever visited",
];

const form = document.getElementById("grammarForm");
const retryBtn = document.getElementById("retryBtn");
const resultMsg = document.getElementById("resultMessage");

// Handle form submit
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop default reload
  let correct = 0;

  answers.forEach((ans, i) => {
    const input = document.getElementById(`q${i + 1}`);
    if (input.value.trim().toLowerCase() === ans) {
      input.classList.add("correct");
      input.classList.remove("wrong");
      correct++;
    } else {
      input.classList.add("wrong");
      input.classList.remove("correct");
    }
  });

  // Show score
  resultMsg.textContent = `✅ You got ${correct} out of ${answers.length} correct!`;
  resultMsg.style.color = correct === answers.length ? "#28a745" : "#2b3a67";
});

// Handle retry button
retryBtn.addEventListener("click", () => {
  form.reset();
  resultMsg.textContent = "";
  document.querySelectorAll("input").forEach((input) => {
    input.classList.remove("correct", "wrong");
  });
});
