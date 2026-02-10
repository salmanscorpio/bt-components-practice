// ------------------ TOOLTIP ------------------
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => {
  new bootstrap.Tooltip(el);
});

// ------------------ TIMELINE ------------------
const timelineData = [
  { title: "Formation of Earth", text: "Earth formed about 4.6 billion years ago from cosmic dust and gas." },
  { title: "First Life", text: "Single-celled organisms appeared around 3.5 billion years ago." },
  { title: "Age of Dinosaurs", text: "Dinosaurs dominated Earth during the Mesozoic Era." },
  { title: "Mammals Rise", text: "After the extinction of dinosaurs, mammals became dominant." },
  { title: "Human Evolution", text: "Modern humans evolved around 300,000 years ago." },
  { title: "Modern Civilization", text: "Humans developed agriculture, cities, science, and technology." }
];

const slider = document.getElementById("timelineSlider");
const eraTitle = document.getElementById("eraTitle");
const eraText = document.getElementById("eraText");

slider.addEventListener("input", () => {
  const index = slider.value;
  eraTitle.textContent = timelineData[index].title;
  eraText.textContent = timelineData[index].text;
});

// ------------------ QUIZ ------------------
document.getElementById("quizForm").addEventListener("submit", function (e) {
  e.preventDefault();
  let score = 0;
  const answers = { q1: "b", q2: "b", q3: "b", q4: "b", q5: "b" };
  for (let q in answers) {
    const selected = document.querySelector(`input[name="${q}"]:checked`);
    if (selected && selected.value === answers[q]) score++;
  }
  document.getElementById("quizResult").textContent = `You scored ${score} out of 5.`;
});

// ------------------ SIMPLE LOGIN ------------------
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("loginError");

  const correctUser = "student";
  const correctPass = "earth123";

  if (user === correctUser && pass === correctPass) {
    errorMsg.textContent = "";
    const loginModal = bootstrap.Modal.getInstance(document.getElementById("loginModal"));
    loginModal.hide();
    alert(`Welcome ${user}! You are logged in.`);
  } else {
    errorMsg.textContent = "Invalid username or password.";
  }
});
