console.log("Portfolio Loaded!");

const projects = [
  {
    title: "My Portfolio",
    description: "My personal portfolio website.",
    tags: ["HTML/CSS"],
    link: "#"
  },
  {
    title: "Java Project",
    description: "A simple Java programming project.",
    tags: ["JavaScript"],
    link: "#"
  }
];

const container = document.querySelector("#project-container");

function renderProjects(filter = "All") {
  const filtered = filter === "All"
    ? projects
    : projects.filter(project => project.tags.includes(filter));

  container.innerHTML = filtered.map(project => `
    <div class="project-card">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <p>${project.tags.join(", ")}</p>
      <a href="${project.link}">View Project</a>
    </div>
  `).join("");
}

renderProjects();

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    renderProjects(button.dataset.filter);
  });
});

const menuButton = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
});

async function loadRepos() {
    const container = document.getElementById("repos-container");

    container.textContent = "Loading...";

    try {
        const response = await fetch(
            "https://api.github.com/users/Reethaaa/repos"
        );

        if (!response.ok) {
            throw new Error("Failed to load repositories");
        }

        const repos = await response.json();

        repos.sort((a, b) => b.stargazers_count - a.stargazers_count);

        container.innerHTML = "";

        repos.slice(0, 10).forEach(repo => {
            const card = document.createElement("div");
            card.className = "repo-card";

            const name = document.createElement("h3");
            name.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "No description yet";

            const language = document.createElement("p");
            language.textContent =
                "Language: " + (repo.language || "Not specified");

            const stars = document.createElement("p");
            stars.textContent = "⭐ Stars: " + repo.stargazers_count;

            const link = document.createElement("a");
            link.textContent = "View Repository";
            link.href = repo.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.append(name, description, language, stars, link);
            container.appendChild(card);
        });

    } catch (error) {
        container.textContent =
            "Unable to load repositories. Please try again later.";
    }
}

loadRepos();

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️ Light Mode";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }
});
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let valid = true;

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("messageError").textContent = "";
    document.getElementById("successMessage").textContent = "";

    if (name === "") {
        document.getElementById("nameError").textContent = "Please enter your name";
        valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("emailError").textContent = "Enter a valid email";
        valid = false;
    }

    if (message.length < 20) {
        document.getElementById("messageError").textContent = "Message must be at least 20 characters";
        valid = false;
    }

    if (valid) {
        document.getElementById("successMessage").textContent =
            "Your message has been submitted successfully!";

        form.reset();
    }
});


