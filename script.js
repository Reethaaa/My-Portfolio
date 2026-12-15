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
