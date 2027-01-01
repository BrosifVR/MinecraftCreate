(() => {
  const STORAGE_KEY = "create-industrial-progression-v1";
  const phaseList = document.getElementById("phaseList");
  const optionalList = document.getElementById("optionalList");
  let state = loadState();

  function loadState() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  }
  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateOverview();
  }
  function keyFor(group, index, taskIndex) { return `${group}:${index}:${taskIndex}`; }
  function isDone(key) { return state[key] === true; }

  function renderTask(group, index, taskIndex, task) {
    const key = keyFor(group, index, taskIndex);
    const label = document.createElement("label");
    label.className = `task${isDone(key) ? " done" : ""}`;
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = isDone(key);
    input.addEventListener("change", () => {
      state[key] = input.checked;
      label.classList.toggle("done", input.checked);
      saveState();
      updateCardProgress(group, index);
    });
    const span = document.createElement("span");
    span.textContent = task;
    label.append(input, span);
    return label;
  }

  function renderPhases() {
    phaseList.replaceChildren();
    WORLD_DATA.phases.forEach((phase, index) => {
      const card = document.createElement("article");
      card.className = "phase-card";
      card.dataset.phase = index;
      const top = document.createElement("button");
      top.className = "phase-top";
      top.type = "button";
      top.setAttribute("aria-expanded", "false");
      const number = document.createElement("span");
      number.className = "phase-number";
      number.textContent = String(index + 1).padStart(2, "0");
      const title = document.createElement("span");
      title.className = "phase-title";
      const strong = document.createElement("strong");
      strong.textContent = phase.name;
      const small = document.createElement("small");
      small.textContent = phase.description;
      title.append(strong, small);
      const status = document.createElement("span");
      status.className = "phase-status";
      status.innerHTML = `<b>0 / ${phase.tasks.length}</b> done`;
      const chevron = document.createElement("span");
      chevron.className = "chevron";
      chevron.textContent = "⌄";
      top.append(number, title, status, chevron);
      top.addEventListener("click", () => {
        const open = card.classList.toggle("open");
        top.setAttribute("aria-expanded", String(open));
      });
      const content = document.createElement("div");
      content.className = "phase-content";
      const desc = document.createElement("p");
      desc.className = "phase-description";
      desc.textContent = phase.description;
      const tasks = document.createElement("div");
      tasks.className = "task-list";
      phase.tasks.forEach((task, taskIndex) => tasks.append(renderTask("phase", index, taskIndex, task)));
      content.append(desc, tasks);
      card.append(top, content);
      phaseList.append(card);
    });
  }

  function renderOptional() {
    optionalList.replaceChildren();
    WORLD_DATA.optional.forEach((group, index) => {
      const card = document.createElement("article");
      card.className = "optional-card";
      const heading = document.createElement("h3");
      heading.textContent = group.name;
      const tasks = document.createElement("div");
      tasks.className = "task-list";
      group.tasks.forEach((task, taskIndex) => tasks.append(renderTask("optional", index, taskIndex, task)));
      card.append(heading, tasks);
      optionalList.append(card);
    });
  }

  function updateCardProgress(group, index) {
    if (group !== "phase") return;
    const phase = WORLD_DATA.phases[index];
    const card = phaseList.querySelector(`[data-phase="${index}"]`);
    if (!card) return;
    const count = phase.tasks.filter((_, i) => isDone(keyFor("phase", index, i))).length;
    card.querySelector(".phase-status").innerHTML = `<b>${count} / ${phase.tasks.length}</b> done`;
    if (count === phase.tasks.length) card.querySelector(".phase-number").textContent = "✓";
    else card.querySelector(".phase-number").textContent = String(index + 1).padStart(2, "0");
  }

  function updateOverview() {
    let total = 0, completed = 0, completedPhases = 0;
    WORLD_DATA.phases.forEach((phase, index) => {
      const count = phase.tasks.filter((_, i) => isDone(keyFor("phase", index, i))).length;
      total += phase.tasks.length;
      completed += count;
      if (count === phase.tasks.length) completedPhases++;
      updateCardProgress("phase", index);
    });
    WORLD_DATA.optional.forEach((group, index) => {
      total += group.tasks.length;
      completed += group.tasks.filter((_, i) => isDone(keyFor("optional", index, i))).length;
    });
    const percent = total ? Math.round(completed / total * 100) : 0;
    document.getElementById("overallPercent").textContent = `${percent}%`;
    document.getElementById("overallBar").style.width = `${percent}%`;
    document.getElementById("completedCount").textContent = completed;
    document.getElementById("remainingCount").textContent = total - completed;
    document.getElementById("phaseCount").textContent = `${completedPhases} / ${WORLD_DATA.phases.length}`;
  }

  document.getElementById("expandAll").addEventListener("click", () => {
    document.querySelectorAll(".phase-card").forEach(card => {
      card.classList.add("open");
      card.querySelector(".phase-top").setAttribute("aria-expanded", "true");
    });
  });
  document.getElementById("collapseAll").addEventListener("click", () => {
    document.querySelectorAll(".phase-card").forEach(card => {
      card.classList.remove("open");
      card.querySelector(".phase-top").setAttribute("aria-expanded", "false");
    });
  });
  document.getElementById("exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify({version:1, exportedAt:new Date().toISOString(), progress:state}, null, 2)], {type:"application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "create-world-progress-backup.json"; a.click();
    URL.revokeObjectURL(url);
  });
  document.getElementById("importFile").addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      const imported = JSON.parse(await file.text());
      const progress = imported.progress || imported;
      if (!progress || typeof progress !== "object" || Array.isArray(progress)) throw new Error("Invalid backup");
      state = progress;
      saveState();
      renderPhases(); renderOptional(); updateOverview();
      alert("Progress backup imported.");
    } catch {
      alert("That file doesn't look like a valid checklist backup.");
    }
    event.target.value = "";
  });
  document.getElementById("resetBtn").addEventListener("click", () => {
    if (!confirm("Reset all completed tasks? This cannot be undone unless you exported a backup.")) return;
    state = {};
    saveState();
    renderPhases(); renderOptional(); updateOverview();
  });

  renderPhases();
  renderOptional();
  updateOverview();
})();