// ================= MENU TOGGLE =================
let menu = document.querySelector('#menu');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
  menu.classList.toggle('fa-times');
  navbar.classList.toggle('nav-toggle');
};

window.onscroll = () => {
  menu.classList.remove('fa-times');
  navbar.classList.remove('nav-toggle');
};

// ================= TYPING TEXT =================
var typed = new Typed('.typing-text', {
  strings: [
    'AI & Data Science Student',
    'Python Developer',
    'Machine Learning Enthusiast',
    'Generative AI Learner'
  ],
  loop: true,
  typeSpeed: 80,
  backSpeed: 40,
  backDelay: 1500
});

// ================= SKILLS (NO JSON) =================
const skills = [
  { name: "Python", icon: "https://img.icons8.com/color/48/python.png" },
  { name: "Machine Learning", icon: "https://img.icons8.com/color/48/artificial-intelligence.png" },
  { name: "Generative AI", icon: "https://img.icons8.com/color/48/brain.png" },
  { name: "SQL", icon: "https://img.icons8.com/color/48/database.png" },
  { name: "Power BI", icon: "https://img.icons8.com/color/48/combo-chart.png" }
];

let skillsContainer = document.getElementById("skillsContainer");

skills.forEach(skill => {
  let bar = document.createElement("div");
  bar.className = "bar";

  bar.innerHTML = `
    <div class="info">
      <img src="${skill.icon}" />
      <span>${skill.name}</span>
    </div>
  `;

  skillsContainer.appendChild(bar);
});
