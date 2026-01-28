const SENHA_CORRETA = "19082025"; 

function pedirSenha() {
  let senha = "";

  while (senha !== SENHA_CORRETA) {
    senha = prompt("Digite a senha para entrar:");

    if (senha === null) {
      alert("Você precisa da senha para entrar 😅");
    } else if (senha !== SENHA_CORRETA) {
      alert("Senha incorreta 😢 Tenta de novo!");
    }
  }

  alert("Senha correta, Bem-vinda!");
}

pedirSenha();


const stages = [
  {
    q: "Onde foi nosso primeiro encontro 'oficial'?",
    options: ["Akazumy", "Let's eat", "Casa da sua tia"],
    correct: 1,
    img: "fotos/lets.jpg",
    msg: "Essa lembrança é uma das minhas favoritas. 💖"
  },
  {
    q: "Quando tiramos nossa foto que uso de fundo no whastapp? ",
    options: ["10/10/2025", "23/10/2025", "20/10/2025"],
    correct: 1,
    img: "fotos/23102025.jpg",
    msg: "Eu penso em você quando lembro do meu aniversário. 🎶"
  },
  {
    q: "Onde demos nosso primeiro beijo?",
    options: ["Buriti", "Bambole", "Boulevard"],
    correct: 2,
    img: "fotos/3.jpg",
    msg: "Obrigado por ser meu lugar seguro. 🥹"
  }
];

const els = {
  total: document.getElementById("total"),
  score: document.getElementById("score"),
  barFill: document.getElementById("barFill"),
  questionBox: document.getElementById("questionBox"),
  questionText: document.getElementById("questionText"),
  options: document.getElementById("options"),
  feedback: document.getElementById("feedback"),
  memoryBox: document.getElementById("memoryBox"),
  memoryImg: document.getElementById("memoryImg"),
  memoryMsg: document.getElementById("memoryMsg"),
  nextBtn: document.getElementById("nextBtn"),
  endBox: document.getElementById("endBox"),
  finalText: document.getElementById("finalText"),
  restartBtn: document.getElementById("restartBtn")
};

let i = 0;
let unlocked = 0;
els.total.textContent = stages.length;

function renderQuestion() {
  els.feedback.textContent = "";
  els.feedback.className = "feedback";
  els.options.innerHTML = "";

  const stage = stages[i];
  els.questionText.textContent = stage.q;

  stage.options.forEach((text, idx) => {
    const btn = document.createElement("button");
    btn.className = "opt";
    btn.textContent = text;
    btn.onclick = () => pick(idx);
    els.options.appendChild(btn);
  });

  els.questionBox.classList.remove("hidden");
  els.memoryBox.classList.add("hidden");
  els.endBox.classList.add("hidden");
}

function pick(choice) {
  const stage = stages[i];
  const ok = choice === stage.correct;

  if (!ok) {
    els.feedback.textContent = "Quase! Tenta de novo 🙂";
    els.feedback.classList.add("bad");
    return;
  }

  els.feedback.textContent = "Acertou! Desbloqueando... 💘";
  els.feedback.classList.add("ok");

  unlocked++;
  updateProgress();
  showMemory(stage);
}

function showMemory(stage) {
  setTimeout(() => {
    els.memoryImg.src = stage.img;
    els.memoryMsg.textContent = stage.msg;

    els.questionBox.classList.add("hidden");
    els.memoryBox.classList.remove("hidden");
  }, 450);
}

function updateProgress() {
  els.score.textContent = unlocked;
  const pct = Math.round((unlocked / stages.length) * 100);
  els.barFill.style.width = pct + "%";
}

els.nextBtn.onclick = () => {
  i++;
  if (i >= stages.length) return endGame();
  renderQuestion();
};

function endGame() {
  els.memoryBox.classList.add("hidden");
  els.endBox.classList.remove("hidden");
}

els.restartBtn.onclick = () => {
  i = 0;
  unlocked = 0;
  updateProgress();
  renderQuestion();
};

updateProgress();
renderQuestion();
