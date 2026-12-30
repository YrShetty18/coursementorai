const courses = [
  {
    title: "HTML & CSS Foundations",
    category: "Full-stack",
    level: "Beginner",
    duration: "2 weeks",
    description: "Build and style your first responsive web pages.",
    skills: ["HTML", "CSS", "Responsive design"],
  },
  {
    title: "JavaScript Essentials",
    category: "Full-stack",
    level: "Beginner",
    duration: "4 weeks",
    description: "Learn variables, functions, DOM manipulation and async JavaScript.",
    skills: ["JavaScript", "DOM", "APIs"],
  },
  {
    title: "Python for AI",
    category: "AI",
    level: "Beginner",
    duration: "3 weeks",
    description: "Use Python, NumPy and pandas to prepare for machine learning.",
    skills: ["Python", "NumPy", "pandas"],
  },
  {
    title: "Machine Learning Basics",
    category: "AI",
    level: "Intermediate",
    duration: "6 weeks",
    description: "Train, evaluate and improve your first ML models.",
    skills: ["scikit-learn", "Regression", "Classification"],
  },
  {
    title: "DSA in Python",
    category: "DSA",
    level: "Beginner",
    duration: "8 weeks",
    description: "Master arrays, strings, recursion, trees and graphs for interviews.",
    skills: ["Algorithms", "Problem solving", "Python"],
  },
  {
    title: "SQL & Data Analysis",
    category: "Data",
    level: "Beginner",
    duration: "3 weeks",
    description: "Query databases and turn raw data into useful insights.",
    skills: ["SQL", "Databases", "Analysis"],
  },
];

const grid = document.querySelector("#course-grid");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const level = document.querySelector("#level");
const resultCount = document.querySelector("#result-count");

function renderCourses() {
  const query = search.value.trim().toLowerCase();
  const filtered = courses.filter((course) => {
    const matchesQuery =
      !query ||
      [course.title, course.description, ...course.skills]
        .join(" ")
        .toLowerCase()
        .includes(query);
    const matchesCategory = category.value === "all" || course.category === category.value;
    const matchesLevel = level.value === "all" || course.level === level.value;
    return matchesQuery && matchesCategory && matchesLevel;
  });

  resultCount.textContent = `${filtered.length} course${filtered.length === 1 ? "" : "s"} found`;

  grid.innerHTML = filtered.length
    ? filtered
        .map(
          (course) => `
            <article class="card">
              <span class="badge">${course.category}</span>
              <h2>${course.title}</h2>
              <p>${course.description}</p>
              <p><strong>Skills:</strong> ${course.skills.join(", ")}</p>
              <div class="meta">
                <span>${course.level}</span>
                <span>${course.duration}</span>
              </div>
            </article>`
        )
        .join("")
    : `<p class="empty">No courses match your filters yet. Try a different search.</p>`;
}

[search, category, level].forEach((control) =>
  control.addEventListener("input", renderCourses)
);

renderCourses();
