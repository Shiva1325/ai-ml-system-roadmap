fetch("roadmap.json")
.then(r => r.json())
.then(data => {
  const c = document.getElementById("roadmap");
  for (const k in data) {
    const d = document.createElement("div");
    d.className = "section";
    d.innerHTML = `<h2>${k}</h2><ul>` +
      data[k].map(i => `<li>⬜ ${i}</li>`).join("") +
      "</ul>";
    c.appendChild(d);
  }
});
