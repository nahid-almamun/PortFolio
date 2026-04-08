const projects = [
  {
    title: "Portfolio Website",
    description: "A responsive personal portfolio website using HTML, CSS, and JavaScript.",
    category: "web",
    link: "#"
  },
  {
    title: "Weather App",
    description: "A simple application that shows weather information.",
    category: "app",
    link: "#"
  },
  {
    title: "Mobile UI Design",
    description: "A clean and modern mobile app interface design.",
    category: "design",
    link: "#"
  }
];


const projectContainer = document.getElementById("projectContainer");
const filterButtons = document.querySelectorAll(".filter-btn");

const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const subjectError = document.getElementById("subjectError");
const messageError = document.getElementById("messageError");
const successMessage = document.getElementById("successMessage");

const themeToggle = document.getElementById("themeToggle");
const typingText = document.getElementById("typingText");
const scrollTopBtn = document.getElementById("scrollTopBtn");




function showProjects(projectList) {
  projectContainer.innerHTML = "";

  projectList.forEach(function (project) {
    const card = document.createElement("div");
    card.classList.add("project-card");

    card.innerHTML = `
      <div class="project-card-content">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.link}" target="_blank">View Project</a>
      </div>
    `;

    projectContainer.appendChild(card);
  });
}



showProjects(projects);





filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const category = this.dataset.category;

    if (category === "all") {
      showProjects(projects);
    } else {
      const filteredProjects = projects.filter(function (project) {
        return project.category === category;
      });
      showProjects(filteredProjects);
    }
  });
});





contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  nameError.textContent = "";
  emailError.textContent = "";
  subjectError.textContent = "";
  messageError.textContent = "";
  successMessage.textContent = "";

  let isValid = true;

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const subjectValue = subjectInput.value.trim();
  const messageValue = messageInput.value.trim();

  if (nameValue === "") {
    nameError.textContent = "Name is required.";
    isValid = false;
  }

  if (emailValue === "") {
    emailError.textContent = "Email is required.";
    isValid = false;
  } else {
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
    if (!emailPattern.test(emailValue)) {
      emailError.textContent = "Enter a valid email address.";
      isValid = false;
    }
  }

  if (subjectValue === "") {
    subjectError.textContent = "Subject is required.";
    isValid = false;
  }

  if (messageValue === "") {
    messageError.textContent = "Message is required.";
    isValid = false;
  }

  if (isValid) {
    successMessage.textContent = "Form submitted successfully!";
    contactForm.reset();
  }
});



if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "Light Mode";
}

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "Light Mode";
  } else {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "Dark Mode";
  }
});





const typingWords = ["CSE Student", "Web Developer", "Problem Solver"];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = typingWords[wordIndex];

  if (isDeleting === false) {
    typingText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }
  } else {
    typingText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex++;

      if (wordIndex === typingWords.length) {
        wordIndex = 0;
      }
    }
  }

  setTimeout(typeEffect, isDeleting ? 60 : 100);
}

typeEffect();





window.addEventListener("scroll", function () {
  if (window.scrollY > 200) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
});

scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});