/* Stock News Wala: India job-market intelligence + practical tools */
(() => {
  "use strict";
  const esc = value => String(value ?? "").replace(/[&<>'"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
  const money = value => "₹" + Math.round(value).toLocaleString("en-IN");
  const sources = [
    {name:"Business Standard · Naukri JobSpeak Year-End 2026",url:"https://www.business-standard.com/amp/india-news/ai-roles-non-it-sectors-drive-white-collar-hiring-growth-in-2026-report-126121600557_1.html"},
    {name:"ManpowerGroup · Q1 2027 India hiring outlook",url:"https://manpowergroup.co.in/meos/"},
    {name:"PeopleLogic · State of Hiring, November 2026",url:"https://peoplelogic.in/report/state-of-hiring-report-november-2026/"},
    {name:"Mint · AI, data and cybersecurity hiring priorities",url:"https://www.livemint.com/cio/opinion/ai-data-and-cybersecurity-reshape-indias-tech-hiring-priorities-in-2026-291796889369804.html"}
  ];
  function jobPage() {
    return `
      <div class="jobs-page">
        <section class="jobs-hero">
          <div class="jobs-hero-copy"><span class="jobs-kicker">CAREER INTELLIGENCE · INDIA</span><h1>Know where the <em>jobs are moving.</em></h1><p>Explore hiring signals, in-demand skills and job-search shortcuts—alongside your market dashboard.</p><div class="jobs-hero-tags"><span>2026 year-end insights</span><span>Q1 2027 outlook</span><span>Sources linked</span></div></div>
          <div class="jobs-hero-art" aria-hidden="true"><div class="jobs-orbit orbit-one"></div><div class="jobs-orbit orbit-two"></div><div class="jobs-art-center">CAREER<br><b>RADAR</b></div><span class="jobs-art-chip chip-a">AI + DATA</span><span class="jobs-art-chip chip-b">HIRING ↑</span><span class="jobs-art-chip chip-c">SKILLS</span></div>
        </section>
        <section class="jobs-section"><div class="jobs-section-head"><div><span class="jobs-kicker">LATEST SIGNALS</span><h2>India hiring snapshot</h2></div><span class="jobs-updated">Reports published Dec 2026</span></div>
          <div class="jobs-metrics">
            <article><span>White-collar hiring growth</span><strong>+5%</strong><small>2026 year-on-year</small></article>
            <article><span>AI / ML recruitment</span><strong>+29%</strong><small>2026 year-on-year</small></article>
            <article><span>Hiring outlook</span><strong>+62%</strong><small>Q1 2027 · India NEO</small></article>
            <article><span>Employers planning hires</span><strong>71%</strong><small>Jan–Mar 2027 outlook</small></article>
          </div>
          <p class="jobs-disclaimer">These are reported hiring indicators, not a count of guaranteed vacancies. Different reports use different samples and definitions.</p>
        </section>
        <section class="jobs-section"><div class="jobs-section-head"><div><span class="jobs-kicker">SKILLS TO WATCH</span><h2>Growing skill areas</h2></div></div>
          <div class="jobs-skill-grid">
            <article><div class="jobs-icon">✦</div><h3>AI & Generative AI</h3><p>Applied AI, LLM engineering, AI agents and model operations.</p><a href="https://www.linkedin.com/jobs/search/?keywords=AI%20ML&location=India" target="_blank" rel="noopener">Find AI jobs ↗</a></article>
            <article><div class="jobs-icon">⌁</div><h3>Data & Analytics</h3><p>Data engineering, analytics, SQL, Python and business intelligence.</p><a href="https://www.naukri.com/data-analyst-jobs" target="_blank" rel="noopener">Find data jobs ↗</a></article>
            <article><div class="jobs-icon">◈</div><h3>Cybersecurity</h3><p>Cloud security, SOC operations, risk and privacy roles.</p><a href="https://www.indeed.com/jobs?q=cybersecurity&l=India" target="_blank" rel="noopener">Find security jobs ↗</a></article>
            <article><div class="jobs-icon">▤</div><h3>Finance & BFSI</h3><p>Financial analysis, compliance, banking operations and fintech.</p><a href="https://www.naukri.com/banking-jobs" target="_blank" rel="noopener">Find finance jobs ↗</a></article>
            <article><div class="jobs-icon">⚙</div><h3>Manufacturing & Auto</h3><p>Engineering, operations, supply chain and quality roles.</p><a href="https://www.linkedin.com/jobs/search/?keywords=manufacturing&location=India" target="_blank" rel="noopener">Find manufacturing jobs ↗</a></article>
            <article><div class="jobs-icon">◎</div><h3>Freshers & Internships</h3><p>Entry-level roles, graduate hiring and structured internships.</p><a href="https://www.naukri.com/fresher-jobs" target="_blank" rel="noopener">Find fresher jobs ↗</a></article>
          </div>
        </section>
        <section class="jobs-section"><div class="jobs-section-head"><div><span class="jobs-kicker">JOB FINDER</span><h2>Search current openings</h2></div></div>
          <div class="jobs-search-panel"><label for="jobsKeyword">Role or skill</label><input id="jobsKeyword" placeholder="e.g. Data Analyst, Accountant, Software Engineer"><label for="jobsCity">City</label><input id="jobsCity" placeholder="e.g. Delhi, Noida, Bengaluru"><div class="jobs-search-actions"><button type="button" data-jobsite="naukri">Search Naukri ↗</button><button type="button" data-jobsite="linkedin">Search LinkedIn ↗</button><button type="button" data-jobsite="indeed">Search Indeed ↗</button></div><small>Search opens the job platform in a new tab. Listings, eligibility and deadlines are controlled by each employer/platform.</small></div>
        </section>
        <section class="jobs-section"><div class="jobs-section-head"><div><span class="jobs-kicker">CAREER TOOL</span><h2>Salary & savings planner</h2></div></div>
          <div class="jobs-calculator"><div class="jobs-calc-copy"><h3>Monthly investment calculator</h3><p>Estimate the future value of a monthly investment from your expected return assumption. This is a mathematical illustration, not a guaranteed return.</p><div class="jobs-calc-fields"><label>Monthly amount (₹)<input id="sipAmount" type="number" min="100" step="100" value="3000"></label><label>Expected annual return (%)<input id="sipRate" type="number" min="0" max="30" step="0.5" value="10"></label><label>Period (years)<input id="sipYears" type="number" min="1" max="40" step="1" value="10"></label></div></div><div class="jobs-calc-result"><span>Estimated future value</span><strong id="sipResult">₹6,14,508</strong><small id="sipInvested">Invested: ₹3,60,000</small><small id="sipGain">Estimated gain: ₹2,54,508</small><button type="button" id="sipRecalc">Recalculate</button></div></div>
        </section>
        <section class="jobs-section jobs-sources"><div class="jobs-section-head"><div><span class="jobs-kicker">READ THE REPORTS</span><h2>Sources & methodology</h2></div></div><ul>${sources.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.name)} ↗</a></li>`).join("")}</ul><p class="jobs-disclaimer">Job trends are summarized from the linked reports and news coverage available in December 2026. They are not live vacancy feeds. Verify every opening on the employer's official careers page before applying.</p></section>
      </div>`;
  }
  function calculateSip() {
    const amount = Math.max(0, Number(document.getElementById("sipAmount")?.value) || 0);
    const annual = Math.max(0, Number(document.getElementById("sipRate")?.value) || 0);
    const years = Math.max(0, Number(document.getElementById("sipYears")?.value) || 0);
    const months = Math.min(480, Math.round(years * 12));
    const rate = annual / 1200;
    const invested = amount * months;
    const future = rate === 0 ? invested : amount * ((Math.pow(1 + rate, months) - 1) / rate) * (1 + rate);
    const result = document.getElementById("sipResult");
    if (result) result.textContent = money(future);
    const total = document.getElementById("sipInvested");
    if (total) total.textContent = "Invested: " + money(invested);
    const gain = document.getElementById("sipGain");
    if (gain) gain.textContent = "Estimated gain: " + money(Math.max(0, future - invested));
  }
  function setupJobs() {
    document.getElementById("sipRecalc")?.addEventListener("click", calculateSip);
    ["sipAmount","sipRate","sipYears"].forEach(id => document.getElementById(id)?.addEventListener("input", calculateSip));
    document.querySelectorAll("[data-jobsite]").forEach(button => button.addEventListener("click", () => {
      const keyword = document.getElementById("jobsKeyword")?.value.trim() || "jobs";
      const city = document.getElementById("jobsCity")?.value.trim() || "India";
      const q = encodeURIComponent(keyword + " " + city);
      const urls = {naukri:"https://www.naukri.com/"+encodeURIComponent(keyword.toLowerCase().replace(/\s+/g,"-"))+"-jobs-in-"+encodeURIComponent(city.toLowerCase().replace(/\s+/g,"-")),linkedin:"https://www.linkedin.com/jobs/search/?keywords="+q+"&location="+encodeURIComponent(city),indeed:"https://in.indeed.com/jobs?q="+q};
      window.open(urls[button.dataset.jobsite], "_blank", "noopener");
    }));
    calculateSip();
  }
  function addNav() {
    const nav = document.querySelector("header nav");
    if (nav && !nav.querySelector('a[href="#/jobs"]')) nav.insertAdjacentHTML("beforeend", '<a href="#/jobs">Jobs</a>');
  }
  const baseRender = window.renderCurrentPage;
  if (typeof baseRender === "function") {
    window.renderCurrentPage = function() {
      const page = (location.hash || "#/").slice(2).split("/")[0] || "home";
      if (page === "jobs") {
        const app = document.getElementById("app");
        if (app) app.innerHTML = jobPage();
        setupJobs();
        window.scrollTo({top:0,behavior:"smooth"});
      } else {
        baseRender();
        if (page === "home") {
          const dashboard = document.querySelector("#app .dashboard-page");
          if (dashboard && !document.getElementById("homeJobsFeature")) dashboard.insertAdjacentHTML("beforeend", '<section class="jobs-home-feature" id="homeJobsFeature"><div><span class="jobs-kicker">CAREER RADAR · INDIA</span><h2>Market moves. Careers move too.</h2><p>Explore AI, data, cybersecurity, finance and fresher hiring trends for 2026–27.</p></div><a href="#/jobs">Explore Job Market <b>→</b></a></section>');
        }
      }
      addNav();
    };
  }
  addNav();
})();
