async function loadJobs() {
    try {
      const res = await fetch("/api/jobs");
      const data = await res.json();
  
      const container = document.getElementById("jobs-container");
      container.innerHTML = "";
  
      data.jobs.forEach(job => {
        const div = document.createElement("div");
        div.classList.add("job-card"); // Use your CSS styles
        div.innerHTML = `
          <h2>${job.title}</h2>
          <p><strong>Date:</strong> ${job.date}</p>
          <a href="${job.link}" target="_blank">View Job</a>
        `;
        container.appendChild(div);
      });
    } catch (err) {
      console.error("Failed to load jobs", err);
    }
  }
  
  // Initial load + auto-refresh every 1 minute
  loadJobs();
  setInterval(loadJobs, 60000);
  