// Default teacher/student info
const defaultConfig = {
  teacher_name: "Mr. Randy D. Bello",
  student_name: "Jericho Gabriel Tequillo",
  main_message:
    "Happy Teacher's Day Sir Randy! Thank you for being such an inspiring teacher! Your dedication, patience, and wisdom have made a lasting impact on all of us from first year until now. You continued to teach and inspire us in the world of Computer Science — despite all our pasaway moments! You always smile and support us. HAPPY TEACHER'S DAY SIR!",
  subject: "Your Amazing Class",
};

let isFlipped = false;

// Apply initial values
function setCardValues(config) {
  document.getElementById("teacherNameDisplay").textContent = config.teacher_name;
  document.getElementById("studentNameDisplay").textContent = config.student_name;
  document.getElementById("mainMessageDisplay").textContent = config.main_message;
  document.getElementById("subjectDisplay").textContent = config.subject;
}

// Flip card
function flipCard() {
  const card = document.getElementById("messageCard");
  isFlipped = !isFlipped;
  card.classList.toggle("flipped", isFlipped);
}

// Download card
function downloadCard() {
  const link = document.createElement("a");
  link.download = "teachers-day-card.html";
  const htmlContent = document.documentElement.outerHTML;
  const blob = new Blob([htmlContent], { type: "text/html" });
  link.href = URL.createObjectURL(blob);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showMessage("Card saved successfully! 🎉");
}

// Message popup
function showMessage(text) {
  const message = document.createElement("div");
  message.textContent = text;
  message.style.cssText = `
    position: fixed; top: 20px; left: 50%;
    transform: translateX(-50%);
    background: rgba(0,0,0,0.8); color: white;
    padding: 12px 24px; border-radius: 25px;
    font-size: 14px; z-index: 1000;
  `;
  document.body.appendChild(message);
  setTimeout(() => message.remove(), 2000);
}

// Create binary rain
function createBinaryRain() {
  const binaryRain = document.getElementById("binaryRain");
  const numColumns = Math.floor(window.innerWidth / 20);

  for (let i = 0; i < numColumns; i++) {
    const column = document.createElement("div");
    column.className = "binary-column";
    column.style.left = i * 20 + "px";

    let binaryString = "";
    for (let j = 0; j < 30; j++) {
      binaryString += Math.random() > 0.5 ? "1" : "0";
      if (j < 29) binaryString += "<br>";
    }
    column.innerHTML = binaryString;

    const duration = Math.random() * 3 + 4;
    const delay = Math.random() * 2;
    column.style.animationDuration = duration + "s";
    column.style.animationDelay = delay + "s";

    binaryRain.appendChild(column);

    setTimeout(() => {
      if (column.parentNode) {
        column.remove();
      }
    }, (duration + delay) * 1000);
  }

  // Keep regenerating
  setTimeout(createBinaryRain, 2000);
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  setCardValues(defaultConfig);
  createBinaryRain();
  document.getElementById("messageCard").addEventListener("click", flipCard);
});