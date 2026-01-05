let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

function register(e) {
  e.preventDefault();
  alert("Registered successfully!");
  window.location.href = "login.html";
}

function login(e) {
  e.preventDefault();
  alert("Login successful!");
  window.location.href = "jobs.html";
}

function postJob(e) {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const company = document.getElementById("company").value;

  jobs.push({ title, company });
  localStorage.setItem("jobs", JSON.stringify(jobs));

  alert("Job posted successfully!");
  window.location.href = "jobs.html";
}

function loadJobs() {
  const list = document.getElementById("jobList");
  if (!list) return;

  list.innerHTML = "";
  jobs.forEach(job => {
    const li = document.createElement("li");
    li.innerHTML = `${job.title} - ${job.company} 
      <a href="apply.html">Apply</a>`;
    list.appendChild(li);
  });
}

function searchJobs() {
  let input = document.getElementById("search").value.toLowerCase();
  document.querySelectorAll("#jobList li").forEach(li => {
    li.style.display = li.innerText.toLowerCase().includes(input) ? "" : "none";
  });
}

function applyJob(e) {
  e.preventDefault();
  alert("Application submitted successfully! Email notification sent.");
}

window.onload = loadJobs;
