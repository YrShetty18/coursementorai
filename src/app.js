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

const learningPaths = {
  "Full-stack developer": [
    ["HTML & CSS Foundations", "Every web app starts with pages people can see and use."],
    ["JavaScript Essentials", "JavaScript makes those pages interactive and talks to APIs."],
    ["SQL & Data Analysis", "Real apps store data, so databases come before backend frameworks."],
    ["DSA in Python", "Interview preparation runs alongside building projects."],
  ],
  "AI engineer": [
    ["Python for AI", "Python and its data libraries are the foundation for ML work."],
    ["SQL & Data Analysis", "Models are only as good as the data you can query and clean."],
    ["Machine Learning Basics", "Now train and evaluate your first real models."],
    ["DSA in Python", "Strong problem solving helps in AI interviews and system design."],
  ],
  "Placement-ready in DSA": [
    ["DSA in Python", "Core patterns first: arrays, strings, recursion, trees and graphs."],
    ["JavaScript Essentials", "A second language makes you flexible for web-based interview rounds."],
    ["SQL & Data Analysis", "SQL questions appear in almost every placement test."],
  ],
  "Data analyst": [
    ["SQL & Data Analysis", "Querying data is the core daily skill of an analyst."],
    ["Python for AI", "Python lets you clean, analyse and visualise larger datasets."],
    ["Machine Learning Basics", "Prediction basics help you move from reports to insights."],
  ],
};

const goalPicker = document.querySelector("#goal-picker");
const pathResult = document.querySelector("#path-result");
const courseByTitle = Object.fromEntries(courses.map((course) => [course.title, course]));

function renderPath(goal) {
  const steps = learningPaths[goal];
  const totalWeeks = steps.reduce(
    (sum, [title]) => sum + Number.parseInt(courseByTitle[title].duration, 10),
    0
  );

  goalPicker.querySelectorAll("button").forEach((button) => {
    const selected = button.dataset.goal === goal;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  pathResult.innerHTML = `
    <div class="path-summary">
      <strong>${goal}</strong>
      <span>${steps.length} steps · about ${totalWeeks} weeks</span>
    </div>
    <ol class="path-steps">
      ${steps
        .map(([title, why], index) => {
          const course = courseByTitle[title];
          return `
            <li class="path-step">
              <span class="step-number">${index + 1}</span>
              <div>
                <h3>${course.title}</h3>
                <p>${why}</p>
                <div class="meta"><span>${course.level}</span><span>${course.duration}</span></div>
              </div>
            </li>`;
        })
        .join("")}
    </ol>`;
}

Object.keys(learningPaths).forEach((goal) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = goal;
  button.dataset.goal = goal;
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => renderPath(goal));
  goalPicker.append(button);
});

renderCourses();
renderPath("Full-stack developer");
