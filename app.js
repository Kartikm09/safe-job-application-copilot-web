const $ = (selector) => document.querySelector(selector);

const skills = [
  "ai automation",
  "model evaluation",
  "tool-use",
  "python",
  "red teaming",
  "video evaluation",
  "rubric qa",
  "voice-agent",
  "agent workflows",
  "creator tools",
];

function escapeHTML(value = "") {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });
}

function includesSkill(text, skill) {
  const normalized = text.toLowerCase();
  const variants = {
    "tool-use": ["tool-use", "tool use", "workflow"],
    "rubric qa": ["rubric", "qa", "quality"],
    "voice-agent": ["voice-agent", "voice agent", "vapi"],
  }[skill] || [skill];
  return variants.some((variant) => normalized.includes(variant));
}

function analyze() {
  const profile = $("#profile").value;
  const job = $("#job").value;
  const rows = skills.map((skill) => {
    const inJob = includesSkill(job, skill);
    const inProfile = includesSkill(profile, skill);
    const status = inJob && inProfile ? "match" : inJob ? "missing" : inProfile ? "extra" : "ignore";
    return {
      skill,
      status,
      evidence: inProfile ? `Profile evidence mentions ${skill}.` : `No direct profile evidence for ${skill}.`,
      wording:
        status === "match"
          ? `Use ${skill} as a proof-backed fit point.`
          : status === "missing"
            ? `Do not overclaim ${skill}; mention learning or adjacent proof only if true.`
            : `Keep ${skill} as supporting context if space allows.`,
    };
  });
  const relevant = rows.filter((row) => row.status === "match" || row.status === "missing");
  const matched = rows.filter((row) => row.status === "match");
  const missing = rows.filter((row) => row.status === "missing");
  const fitScore = Math.round((matched.length / Math.max(1, relevant.length)) * 100);
  return {
    profile,
    job,
    rows: relevant,
    matched,
    missing,
    fitScore,
    bullets: buildBullets(matched),
    checklist: buildChecklist(fitScore, missing),
  };
}

function buildBullets(matched) {
  return matched.slice(0, 5).map((row) => `Applied ${row.skill} experience through AI workflow evaluation, practical tooling, and evidence-backed QA outputs.`);
}

function buildChecklist(fitScore, missing) {
  const list = [
    "Review the job post manually before applying.",
    "Use only true profile evidence; do not invent client names or confidential project labels.",
    "Paste tailored bullets into the application form yourself.",
    "Attach GitHub/portfolio links only when the platform allows it.",
  ];
  if (fitScore < 70) list.unshift("Apply only if missing skills are acceptable or adjacent evidence is strong.");
  if (missing.length) list.push(`Prepare honest wording for missing areas: ${missing.map((row) => row.skill).join(", ")}.`);
  return list;
}

function buildCover(result) {
  const top = result.matched.slice(0, 4).map((row) => row.skill).join(", ");
  return [
    "Hi,",
    "",
    `I am interested in this role because it matches my practical work in ${top || "AI evaluation and automation"}. I focus on evidence-backed AI workflow evaluation, clear written QA, and safe human-reviewed automation rather than blind auto-apply or unsupported claims.`,
    "",
    "Relevant fit:",
    ...result.bullets.map((bullet) => `- ${bullet}`),
    "",
    "I can start with a small paid test, a rubric-based evaluation batch, or a workflow QA sample.",
    "",
    "Best,",
    "Kartik",
  ].join("\n");
}

function render(result) {
  const decision = result.fitScore >= 75 ? "Strong fit" : result.fitScore >= 50 ? "Possible fit" : "Weak fit";
  $("#fitScore").textContent = String(result.fitScore);
  $("#decisionLabel").textContent = decision;
  $("#matchedCount").textContent = String(result.matched.length);
  $("#missingCount").textContent = String(result.missing.length);
  $("#checklistCount").textContent = String(result.checklist.length);
  $("#tableCount").textContent = `${result.rows.length} rows`;
  $("#bulletCount").textContent = String(result.bullets.length);
  $("#applyCount").textContent = String(result.checklist.length);
  $("#summaryBox").innerHTML = `
    <strong>${escapeHTML(decision)}</strong>
    <p>${escapeHTML(`${result.matched.length} matched skills and ${result.missing.length} missing/weak areas. Keep the application human-reviewed.`)}</p>
  `;
  $("#evidenceRows").innerHTML = result.rows
    .map(
      (row) => `
        <tr>
          <td><strong>${escapeHTML(row.skill)}</strong></td>
          <td><span class="status ${escapeHTML(row.status)}">${escapeHTML(row.status)}</span></td>
          <td>${escapeHTML(row.evidence)}</td>
          <td>${escapeHTML(row.wording)}</td>
        </tr>
      `
    )
    .join("");
  $("#bulletList").innerHTML = result.bullets.map((bullet) => `<article class="card"><strong>${escapeHTML(bullet)}</strong></article>`).join("");
  $("#applyList").innerHTML = result.checklist.map((item) => `<article class="card"><strong>${escapeHTML(item)}</strong></article>`).join("");
  $("#coverNote").value = buildCover(result);
}

$("#jobForm").addEventListener("submit", (event) => {
  event.preventDefault();
  render(analyze());
});

render(analyze());
