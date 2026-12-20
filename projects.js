/* Add a project = add one object below. Its page is project.html?id=<slug>.
   Fields: slug (unique, no spaces), title, desc (card text), tags, featured (large card),
   github (optional), cover (optional card image), body (optional paragraphs for its page),
   media (optional): { type:"image"|"video"|"youtube", src or id, caption, wide:true }.
   Put files in assets/projects/<slug>/ and reference them like "assets/projects/project-one/demo.png". */
const projects = [
  { slug: "project-one", title: "Project One", desc: "One sentence on what it does and why it matters.", tags: ["Python", "Flask"], featured: true,
    github: "https://github.com/your-username/project-one",
    body: ["A longer description: the problem, how you built it, and what you learned.", "A second paragraph if needed."],
    media: [
      { type: "image", src: "assets/projects/project-one/screenshot.png", caption: "Main screen" },
      { type: "video", src: "assets/projects/project-one/demo.mp4", caption: "Short demo" },
      { type: "image", src: "assets/projects/project-one/diagram.png", caption: "Architecture", wide: true }
    ] },
  { slug: "project-two", title: "Project Two", desc: "One sentence on what it does and why it matters.", tags: ["JavaScript", "React"], featured: true, github: "https://github.com/your-username/project-two" },
  { slug: "project-three", title: "Project Three", desc: "One sentence on what it does and why it matters.", tags: ["Java"], featured: true, github: "https://github.com/your-username/project-three" },
  { slug: "project-four", title: "Project Four", desc: "One sentence on what it does and why it matters.", tags: ["C++"] },
  { slug: "project-five", title: "Project Five", desc: "One sentence on what it does and why it matters.", tags: ["Node.js"] },
  { slug: "project-six", title: "Project Six", desc: "One sentence on what it does and why it matters.", tags: ["Go"] },
  { slug: "project-seven", title: "Project Seven", desc: "One sentence on what it does and why it matters.", tags: ["TypeScript"] }
  
];

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tagList = p => `<ul class="tags">${(p.tags || []).map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;

const card = p => `<a class="card${p.featured ? " featured" : ""}" href="project.html?id=${encodeURIComponent(p.slug)}">
  ${p.cover ? `<img src="${esc(p.cover)}" alt="" loading="lazy">` : ""}
  <div class="card-body"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>${tagList(p)}</div></a>`;

const media = m => {
  let el;
  if (m.type === "video") el = `<video controls preload="metadata" src="${esc(m.src)}"${m.poster ? ` poster="${esc(m.poster)}"` : ""}></video>`;
  else if (m.type === "youtube") el = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(m.id)}" title="${esc(m.caption || "Video")}" allowfullscreen loading="lazy"></iframe>`;
  else el = `<img src="${esc(m.src)}" alt="${esc(m.caption || "")}" loading="lazy">`;
  return `<figure${m.wide ? ' class="wide"' : ""}>${el}${m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : ""}</figure>`;
};

const featuredEl = document.getElementById("featured-list");
const listEl = document.getElementById("project-list");
if (featuredEl) featuredEl.innerHTML = projects.filter(p => p.featured).map(card).join("");
if (listEl) listEl.innerHTML = projects.filter(p => !p.featured).map(card).join("");

const detail = document.getElementById("project-detail");
if (detail) {
  const p = projects.find(x => x.slug === new URLSearchParams(location.search).get("id"));
  if (!p) {
    detail.innerHTML = '<h1>Project not found</h1><p><a href="projects.html">Back to all projects</a></p>';
  } else {
    document.title = `${p.title} | Your Name`;
    detail.innerHTML = `<p class="back"><a href="projects.html">All projects</a></p>
      <div class="narrow"><h1>${esc(p.title)}</h1>
      ${p.github ? `<p><a href="${esc(p.github)}">View on GitHub</a></p>` : ""}
      ${(p.body || [p.desc]).map(t => `<p>${esc(t)}</p>`).join("")}
      ${tagList(p)}</div>
      ${p.media && p.media.length ? `<div class="media">${p.media.map(media).join("")}</div>` : ""}`;
  }
}
