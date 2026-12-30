const courses = [
  { title:"The Odin Project — Foundations", provider:"The Odin Project", category:"Full-stack", goals:["Full-stack developer"], level:"Beginner", price:0, priceLabel:"Free", hours:120, duration:"Self-paced · ~3–6 months", format:"Reading + projects", language:"English", certificate:false, url:"https://www.theodinproject.com/paths/foundations/courses/foundations", description:"HTML, CSS, JavaScript, Git and five portfolio projects, taught the way real developers work.", skills:["HTML","CSS","JavaScript","Git"] },
  { title:"Sigma Web Development Course", provider:"CodeWithHarry · YouTube", category:"Full-stack", goals:["Full-stack developer"], level:"Beginner", price:0, priceLabel:"Free", hours:57, duration:"~57 hours of video", format:"Video", language:"Hindi", certificate:false, url:"https://www.youtube.com/playlist?list=PLu0W_9lII9agq5TrH9XLIKQvv0iaF2X3w", description:"Full-stack web development from zero in Hindi: HTML, CSS, JavaScript, React, Node and databases.", skills:["HTML","CSS","JavaScript","React","Node.js"] },
  { title:"The Complete Full-Stack Web Development Bootcamp", provider:"Dr. Angela Yu · Udemy", category:"Full-stack", goals:["Full-stack developer"], level:"Beginner", price:459, priceLabel:"₹459 on sale (check live price)", hours:62, duration:"62 hours of video", format:"Video", language:"English", certificate:true, url:"https://www.udemy.com/course/the-complete-web-development-bootcamp/", description:"One paid course covering HTML to React, Node and PostgreSQL with 16 projects. Best if you learn by watching.", skills:["HTML","CSS","JavaScript","React","Node.js","PostgreSQL"] },
  { title:"Responsive Web Design Certification", provider:"freeCodeCamp", category:"Full-stack", goals:["Full-stack developer"], level:"Beginner", price:0, priceLabel:"Free", hours:300, duration:"~300 hours, self-paced", format:"Interactive", language:"English", certificate:true, url:"https://www.freecodecamp.org/learn/responsive-web-design-v9/", description:"Learn HTML and CSS by building 20 projects in the browser and earn a free verified certificate.", skills:["HTML","CSS","Flexbox","Grid","Accessibility"] },
  { title:"JavaScript Certification", provider:"freeCodeCamp", category:"Full-stack", goals:["Full-stack developer","Placement-ready in DSA"], level:"Intermediate", price:0, priceLabel:"Free", hours:300, duration:"~300 hours, self-paced", format:"Interactive", language:"English", certificate:true, url:"https://www.freecodecamp.org/learn/javascript-v9/", description:"JavaScript from variables to recursion, graphs and async code, with projects and a final exam.", skills:["JavaScript","Algorithms","Data structures"] },
  { title:"Meta Front-End Developer Professional Certificate", provider:"Meta · Coursera", category:"Full-stack", goals:["Full-stack developer"], level:"Beginner", price:4000, priceLabel:"Paid subscription (check live price)", hours:227, duration:"~7 months at 6 hrs/week", format:"Video", language:"English", certificate:true, url:"https://www.coursera.org/professional-certificates/meta-front-end-developer", description:"Nine-course structured path to React with a capstone portfolio project and a Meta certificate.", skills:["HTML","CSS","JavaScript","React","Git"] },
  { title:"CS50x — Introduction to Computer Science", provider:"Harvard University", category:"DSA", goals:["Placement-ready in DSA","AI engineer"], level:"Beginner", price:0, priceLabel:"Free", hours:140, duration:"11 weeks of material", format:"Video + problem sets", language:"English", certificate:true, url:"https://cs50.harvard.edu/x/", description:"Harvard's famous CS foundation: C, algorithms, memory, data structures, Python, SQL and web basics.", skills:["C","Python","Algorithms","SQL"] },
  { title:"Striver's A2Z DSA Sheet + Course", provider:"takeUforward", category:"DSA", goals:["Placement-ready in DSA"], level:"Intermediate", price:0, priceLabel:"Free", hours:250, duration:"~6 months at a steady pace", format:"Video + practice", language:"English", certificate:false, url:"https://takeuforward.org/dsa/strivers-a2z-sheet-learn-dsa-a-to-z", description:"474 ordered DSA problems with video explanations, from basics to graphs and dynamic programming.", skills:["DSA","Problem solving","Interview prep"] },
  { title:"Java & DSA Placement Course", provider:"Apna College · YouTube", category:"DSA", goals:["Placement-ready in DSA"], level:"Beginner", price:0, priceLabel:"Free", hours:33, duration:"~33 hours of video", format:"Video", language:"Hindi", certificate:false, url:"https://www.youtube.com/@ApnaCollegeOfficial/playlists", description:"Java from scratch plus DSA for placements, taught in Hindi with beginner-friendly pacing.", skills:["Java","DSA","Placement prep"] },
  { title:"Machine Learning Crash Course", provider:"Google", category:"AI", goals:["AI engineer"], level:"Intermediate", price:0, priceLabel:"Free", hours:15, duration:"~15 hours, self-paced", format:"Interactive", language:"English", certificate:false, url:"https://developers.google.com/machine-learning/crash-course", description:"Google's fast, hands-on ML foundation with Colab exercises, from regression to neural networks and LLMs.", skills:["Machine learning","Python","Neural networks"] },
  { title:"Machine Learning Specialization", provider:"Andrew Ng · DeepLearning.AI / Coursera", category:"AI", goals:["AI engineer"], level:"Beginner", price:4000, priceLabel:"Paid subscription (check live price)", hours:95, duration:"~2 months at 10 hrs/week", format:"Video", language:"English", certificate:true, url:"https://www.coursera.org/specializations/machine-learning-introduction", description:"The classic three-course ML foundation taught by Andrew Ng, with graded labs and a certificate.", skills:["Machine learning","Python","TensorFlow","scikit-learn"] },
  { title:"Intro to Machine Learning", provider:"Kaggle Learn", category:"AI", goals:["AI engineer","Data analyst"], level:"Beginner", price:0, priceLabel:"Free", hours:3, duration:"~3 hours", format:"Interactive", language:"English", certificate:true, url:"https://www.kaggle.com/learn/intro-to-machine-learning", description:"Build your first ML models in browser notebooks in one sitting. Perfect first taste of AI.", skills:["Python","scikit-learn","Random forests"] },
  { title:"Python", provider:"Kaggle Learn", category:"Data", goals:["AI engineer","Data analyst"], level:"Beginner", price:0, priceLabel:"Free", hours:5, duration:"~5 hours", format:"Interactive", language:"English", certificate:true, url:"https://www.kaggle.com/learn/python", description:"The Python you need for data science, learned through short graded notebook exercises.", skills:["Python","Functions","Loops","Dictionaries"] },
  { title:"Intro to SQL", provider:"Kaggle Learn", category:"Data", goals:["Data analyst","Full-stack developer"], level:"Beginner", price:0, priceLabel:"Free", hours:3, duration:"~3 hours", format:"Interactive", language:"English", certificate:true, url:"https://www.kaggle.com/learn/intro-to-sql", description:"Query real BigQuery datasets with SELECT, WHERE, GROUP BY and JOINs, hands-on in the browser.", skills:["SQL","BigQuery","Databases"] },
  { title:"Google Data Analytics Professional Certificate", provider:"Google · Coursera", category:"Data", goals:["Data analyst"], level:"Beginner", price:4000, priceLabel:"Paid subscription (check live price)", hours:180, duration:"3–6 months at ~10 hrs/week", format:"Video", language:"English", certificate:true, url:"https://www.coursera.org/professional-certificates/google-data-analytics", description:"Job-ready analyst path: spreadsheets, SQL, Tableau, Python and a capstone case study.", skills:["SQL","Tableau","Spreadsheets","Python"] },
  { title:"Android Basics with Compose", provider:"Google · Android Developers", category:"App development", goals:["App developer"], level:"Beginner", price:0, priceLabel:"Free", hours:100, duration:"~100 hours, self-paced", format:"Interactive", language:"English", certificate:false, url:"https://developer.android.com/courses/android-basics-compose/course", description:"Google's official beginner path to building Android apps with Kotlin and Jetpack Compose.", skills:["Kotlin","Jetpack Compose","Android"] },
  { title:"Introduction to Cybersecurity", provider:"Cisco Networking Academy", category:"Cybersecurity", goals:["Cybersecurity analyst"], level:"Beginner", price:0, priceLabel:"Free", hours:6, duration:"~6 hours, self-paced", format:"Interactive", language:"English", certificate:true, url:"https://www.netacad.com/courses/introduction-to-cybersecurity", description:"Threats, privacy and protecting organisations, with labs and a free Cisco digital badge.", skills:["Cybersecurity","Threat detection","Privacy"] },
  { title:"CS50P — Introduction to Programming with Python", provider:"Harvard University", category:"AI", goals:["AI engineer","Data analyst"], level:"Beginner", price:0, priceLabel:"Free", hours:80, duration:"10 weeks of material", format:"Video + problem sets", language:"English", certificate:true, url:"https://cs50.harvard.edu/python/", description:"Harvard's Python course: functions, OOP, file I/O, testing and a final project, with a free certificate.", skills:["Python","OOP","Testing"] },
];

const grid = document.querySelector("#course-grid");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const level = document.querySelector("#level");
const budget = document.querySelector("#budget");
const duration = document.querySelector("#duration");
const format = document.querySelector("#format");
const language = document.querySelector("#language");
const sort = document.querySelector("#sort");
const resultCount = document.querySelector("#result-count");

function priceBadge(course) {
  return course.price === 0 ? "Free" : course.priceLabel;
}

function courseCard(course, extra = "") {
  return `
    <article class="card">
      <span class="badge">${course.category}</span>
      <span class="badge price">${priceBadge(course)}</span>
      <h3>${course.title}</h3>
      <p class="provider">${course.provider}</p>
      <p>${course.description}</p>
      ${extra}
      <p><strong>Skills:</strong> ${course.skills.join(", ")}</p>
      <div class="meta"><span>${course.level}</span><span>${course.duration}</span></div>
      <div class="meta"><span>${course.format}</span><span>${course.language}${course.certificate ? " · Certificate" : ""}</span></div>
      <div class="card-actions">
        <button type="button" class="small-button" data-action="details" data-title="${course.title}">Details</button>
        <button type="button" class="small-button" data-action="save" data-title="${course.title}">Save</button>
        <button type="button" class="small-button" data-action="compare" data-title="${course.title}">Compare</button>
        <a class="course-link" href="${course.url}" target="_blank" rel="noopener noreferrer">View course ↗</a>
      </div>
    </article>`;
}

function renderCourses() {
  const query = search.value.trim().toLowerCase();
  let filtered = courses.filter((course) => {
    const matchesQuery = !query || [course.title, course.provider, course.description, ...course.skills].join(" ").toLowerCase().includes(query);
    const matchesCategory = category.value === "all" || course.category === category.value;
    const matchesLevel = level.value === "all" || course.level === level.value;
    const matchesBudget = budget.value === "all" || course.price <= Number(budget.value);
    const matchesDuration = duration.value === "all" || course.hours <= Number(duration.value);
    const matchesFormat = format.value === "all" || course.format.includes(format.value);
    const matchesLanguage = language.value === "all" || course.language === language.value;
    return matchesQuery && matchesCategory && matchesLevel && matchesBudget && matchesDuration && matchesFormat && matchesLanguage;
  });

  if (sort.value === "price-low") filtered.sort((a, b) => a.price - b.price);
  if (sort.value === "price-high") filtered.sort((a, b) => b.price - a.price);
  if (sort.value === "duration-short") filtered.sort((a, b) => a.hours - b.hours);
  if (sort.value === "duration-long") filtered.sort((a, b) => b.hours - a.hours);

  resultCount.textContent = `${filtered.length} real course${filtered.length === 1 ? "" : "s"} found · Prices checked 30 Dec 2026, confirm on the provider site`;
  grid.innerHTML = filtered.length
    ? filtered.map((course) => courseCard(course)).join("")
    : `<p class="empty">No courses match those filters yet. Try widening your budget or duration.</p>`;
}

if (grid) {
  [search, category, level, budget, duration, format, language, sort].forEach((control) =>
    control.addEventListener("input", renderCourses)
  );
  renderCourses();
}

/* ---------- Learning paths (real courses, ordered) ---------- */
const learningPaths = {
  "Full-stack developer": [
    ["The Odin Project — Foundations", "Start with HTML, CSS, JavaScript and Git, building real projects from day one."],
    ["JavaScript Certification", "Go deeper into JavaScript and algorithms with a free certificate."],
    ["Intro to SQL", "Real apps store data, so databases come before backend frameworks."],
    ["Striver's A2Z DSA Sheet + Course", "Interview preparation runs alongside building projects."],
  ],
  "AI engineer": [
    ["Python", "Python is the language of AI; learn it hands-on in a few hours."],
    ["Intro to Machine Learning", "Build your first models quickly to see if you enjoy ML."],
    ["Machine Learning Crash Course", "Google's deeper foundation: regression to neural networks and LLMs."],
    ["Machine Learning Specialization", "Andrew Ng's structured path when you are ready to go serious."],
  ],
  "Placement-ready in DSA": [
    ["CS50x — Introduction to Computer Science", "Build real CS foundations before grinding problems."],
    ["Java & DSA Placement Course", "Language plus DSA in Hindi if English lectures slow you down."],
    ["Striver's A2Z DSA Sheet + Course", "474 ordered problems to reach interview level."],
  ],
  "Data analyst": [
    ["Intro to SQL", "Querying data is the core daily skill of an analyst."],
    ["Python", "Python lets you clean and analyse larger datasets."],
    ["Intro to Machine Learning", "Prediction basics move you from reports to insights."],
    ["Google Data Analytics Professional Certificate", "The full job-ready certificate path when you commit."],
  ],
  "App developer": [
    ["Android Basics with Compose", "Google's official Kotlin + Compose path, free and current."],
    ["Java & DSA Placement Course", "DSA still matters for app-dev interviews."],
  ],
  "Cybersecurity analyst": [
    ["Introduction to Cybersecurity", "Start with threats, privacy and a free Cisco badge."],
    ["CS50x — Introduction to Computer Science", "Security needs strong CS foundations underneath."],
  ],
};

const goalPicker = document.querySelector("#goal-picker");
const pathResult = document.querySelector("#path-result");
const courseByTitle = Object.fromEntries(courses.map((course) => [course.title, course]));

function renderPath(goal) {
  const steps = learningPaths[goal];
  const totalHours = steps.reduce((sum, [title]) => sum + courseByTitle[title].hours, 0);

  goalPicker.querySelectorAll("button").forEach((button) => {
    const selected = button.dataset.goal === goal;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  pathResult.innerHTML = `
    <div class="path-summary"><strong>${goal}</strong><span>${steps.length} real courses · about ${totalHours} hours total</span></div>
    <ol class="path-steps">
      ${steps.map(([title, why], index) => {
        const course = courseByTitle[title];
        return `
          <li class="path-step">
            <span class="step-number">${index + 1}</span>
            <div>
              <h3><a href="${course.url}" target="_blank" rel="noopener noreferrer">${course.title} ↗</a></h3>
              <p>${why}</p>
              <div class="meta"><span>${course.provider}</span><span>${priceBadge(course)} · ${course.duration}</span></div>
            </div>
          </li>`;
      }).join("")}
    </ol>`;
}

if (goalPicker) Object.keys(learningPaths).forEach((goal) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = goal;
  button.dataset.goal = goal;
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => renderPath(goal));
  goalPicker.append(button);
});

/* ---------- Best-match quiz ---------- */
const quizForm = document.querySelector("#quiz");
const quizResult = document.querySelector("#quiz-result");

function scoreCourse(course, answers) {
  let score = 0;
  const reasons = [];
  if (course.goals.includes(answers.goal)) { score += 40; reasons.push(`built for ${answers.goal.toLowerCase()}s`); }
  if (course.level === answers.level) { score += 20; reasons.push(`matches your ${answers.level.toLowerCase()} level`); }
  else if (answers.level === "Intermediate" && course.level === "Beginner") { score += 8; reasons.push("easy to start, still useful"); }
  if (course.price <= answers.budget) { score += 20; reasons.push(course.price === 0 ? "completely free" : "fits your budget"); }
  const weeks = course.hours / answers.hoursPerWeek;
  if (weeks <= 12) { score += 10; reasons.push(`finishable in about ${Math.max(1, Math.round(weeks))} week${Math.round(weeks) === 1 ? "" : "s"} at your pace`); }
  if (course.format.includes(answers.format)) { score += 10; reasons.push(`matches your ${answers.format.toLowerCase()} learning style`); }
  if (answers.language !== "Any" && course.language === answers.language) { score += 10; reasons.push(`taught in ${answers.language}`); }
  return { course, score: Math.min(score, 100), reasons };
}

if (quizForm) quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = {
    goal: document.querySelector("#quiz-goal").value,
    level: document.querySelector("#quiz-level").value,
    budget: Number(document.querySelector("#quiz-budget").value),
    hoursPerWeek: Number(document.querySelector("#quiz-hours").value),
    format: document.querySelector("#quiz-format").value,
    language: document.querySelector("#quiz-language").value,
  };
  const ranked = courses
    .map((course) => scoreCourse(course, answers))
    .filter((entry) => entry.course.price <= answers.budget)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  quizResult.innerHTML = ranked.length
    ? `<h3>Your top ${ranked.length} matches</h3><div class="grid">${ranked.map(({ course, score, reasons }, index) =>
        courseCard(course, `<p class="match"><strong>${index === 0 ? "Best match" : `Match #${index + 1}`} · ${score}%</strong><br>Why: ${reasons.join(", ")}.</p>`)
      ).join("")}</div>`
    : `<p class="empty">No course fits that budget yet. Try allowing paid options.</p>`;
  quizResult.scrollIntoView({ behavior: "smooth", block: "start" });
});

if (goalPicker) renderPath("Full-stack developer");


/* ---------- v0.5: theme, details, save and compare ---------- */
const savedKey = "coursementorai-saved";
const compareKey = "coursementorai-compare";
const getList = (key) => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } };
const setList = (key, list) => localStorage.setItem(key, JSON.stringify(list));

const themeButton = document.createElement("button");
themeButton.type = "button";
themeButton.className = "theme-toggle";
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
  localStorage.setItem("coursementorai-theme", theme);
}
applyTheme(localStorage.getItem("coursementorai-theme") || "light");
themeButton.addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
document.querySelector(".site-nav")?.append(themeButton);

const modal = document.createElement("div");
modal.className = "modal-backdrop";
modal.hidden = true;
modal.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" type="button" aria-label="Close details">×</button><div id="modal-content"></div></div>`;
document.body.append(modal);
const closeModal = () => { modal.hidden = true; };
modal.addEventListener("click", (event) => { if (event.target === modal || event.target.closest(".modal-close")) closeModal(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });

function openDetails(course) {
  modal.querySelector("#modal-content").innerHTML = `
    <span class="badge">${course.category}</span> <span class="badge price">${priceBadge(course)}</span>
    <h2 id="modal-title">${course.title}</h2>
    <p class="provider">${course.provider}</p>
    <p>${course.description}</p>
    <div class="detail-grid">
      <p><strong>Level</strong><br>${course.level}</p>
      <p><strong>Duration</strong><br>${course.duration}</p>
      <p><strong>Format</strong><br>${course.format}</p>
      <p><strong>Language</strong><br>${course.language}</p>
      <p><strong>Certificate</strong><br>${course.certificate ? "Yes" : "No"}</p>
      <p><strong>Best for</strong><br>${course.goals.join(", ")}</p>
    </div>
    <p><strong>Skills:</strong> ${course.skills.join(", ")}</p>
    <a class="primary-button link-button" href="${course.url}" target="_blank" rel="noopener noreferrer">Open on provider site ↗</a>`;
  modal.hidden = false;
  modal.querySelector(".modal-close").focus();
}

const compareTray = document.createElement("section");
compareTray.className = "compare-tray";
compareTray.hidden = true;
document.body.append(compareTray);
function renderCompare() {
  const titles = getList(compareKey);
  const selected = titles.map((title) => courseByTitle[title]).filter(Boolean);
  compareTray.hidden = selected.length === 0;
  if (!selected.length) return;
  compareTray.innerHTML = `<div class="compare-head"><h2>Compare courses (${selected.length}/3)</h2><button type="button" class="small-button" data-clear-compare>Clear</button></div>
    <div class="compare-grid">${selected.map((course) => `<article><h3>${course.title}</h3><p>${course.provider}</p><p><strong>${priceBadge(course)}</strong> · ${course.duration}</p><p>${course.level} · ${course.format} · ${course.language}</p><p>${course.certificate ? "Certificate included" : "No certificate"}</p><p><strong>Skills:</strong> ${course.skills.join(", ")}</p></article>`).join("")}</div>`;
}
renderCompare();

function refreshActionButtons() {
  const saved = getList(savedKey);
  const compared = getList(compareKey);
  document.querySelectorAll("[data-action]").forEach((button) => {
    if (button.dataset.action === "save") button.textContent = saved.includes(button.dataset.title) ? "Saved ✓" : "Save";
    if (button.dataset.action === "compare") button.textContent = compared.includes(button.dataset.title) ? "Comparing ✓" : "Compare";
  });
}
document.addEventListener("click", (event) => {
  if (event.target.closest("[data-clear-compare]")) { setList(compareKey, []); renderCompare(); refreshActionButtons(); return; }
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const course = courseByTitle[button.dataset.title];
  if (!course) return;
  if (button.dataset.action === "details") openDetails(course);
  if (button.dataset.action === "save") {
    const saved = getList(savedKey);
    setList(savedKey, saved.includes(course.title) ? saved.filter((title) => title !== course.title) : [...saved, course.title]);
  }
  if (button.dataset.action === "compare") {
    const compared = getList(compareKey);
    if (compared.includes(course.title)) setList(compareKey, compared.filter((title) => title !== course.title));
    else if (compared.length < 3) setList(compareKey, [...compared, course.title]);
    else alert("You can compare up to 3 courses. Remove one first.");
    renderCompare();
  }
  refreshActionButtons();
});
refreshActionButtons();
