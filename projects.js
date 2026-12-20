/* Add a project = add one object below. Its page is project.html?id=<slug>.
   Fields: slug (unique, no spaces), title, desc (card text), tags, featured (large card),
   github (optional), cover (optional card image), body (optional paragraphs for its page),
   media (optional): { type:"image"|"video"|"youtube", src or id, caption, wide:true }.
   Put files in assets/projects/<slug>/ and reference them like "assets/projects/project-one/demo.png". */
const projects = [
  { slug: "project-one", title: "Carpe-Dentum", desc: "Passthrough VR Dental Simulation with Real Procedures", tags: ["C#", "C++", "VR", "Meta", "OpenCV", "Unity", "Blender"], featured: true,
    body: ["This project was built while I worked as a student fellow at the CCSVP. It is a Passthrough VR simulation built for the SIU School of Dental Medicine to let multiple students simultaneously study correct human anatomy and practice performing procedures such as injections. It utilizes OpenCV libraries to detect QR codes with the Meta Quest 3 camera to make a syringe in VR have the same position as one in real life"
      ,"In this project I learned how to animate/edit detailed 3d models, search through open source libraries such as OpenCV, work with the Meta's Unity APIs, and how to utilize networked scripts to synchronize player states"],
    media: [
      { type: "image", src: "assets/photos/CarpeDentum1.png"},
      { type: "video", src: "assets/videos/TransparentSkull.mp4", caption: "Short demo of a user making the skull transparent" },
      { type: "image", src: "assets/photos/CarpeDentum2.png"},
      { type: "image", src: "assets/photos/CarpeDentum4.png"},
    ] },
  { slug: "project-two", title: "Wildcare Park", desc: "Zoo Horse Care Simulation", tags: ["C#", "Unity", "VR", "Animation", "Meta"], featured: true,
    body: ["This project was built while I worked as a student fellow at the CCSVP. It was a VR simulation built for the Saint Louis Zoo Wildcare Park so grade school students could exprience what it's like to take care of their horses"
      ,"In this project I learned how to debug someone else's code, upgrade old character model and animation sequences, and work on creating tutorial sequences for young audiences"],
    media: [
      { type: "video", src: "assets/videos/STLZoo9Sec.mp4", caption: "Short demo of feeding the horses"},
      { type: "image", src: "assets/photos/STLZoo1.png"},
      { type: "image", src: "assets/photos/STLZoo3.png"},
      { type: "image", src: "assets/photos/STLZoo4.png"},
    ] 
  },
  { slug: "project-three", title: "Project Hermes", desc: "Simulation to Help Police Training with Assualt Situations", tags: ["C#", "Unity", "VR", "Optimization"], featured: true,
     body: ["This project was built while I worked as a student fellow at the CCSVP. It was a VR simulation is utilized to represent serious domestic assault situations and requires police officers in training to attempt to deescalate the situation."
      ,"This project taught me how to work with complex Unity blendshapes on a premade model to produce realistic animation, how to integrate artificial intelligence to govern NPC behaviors effectively, and how to optimize scripts to ensure they can work on resource-limited hardware."],
    media: [
      { type: "image", src: "assets/photos/ProjectHermes.png"},
      { type: "video", src: "assets/videos/ProjHermes4.mp4" }
    ]
  },
  { slug: "project-four", title: "Bear With Me Now", desc: "Puzzle Platformer, Won 2025 Cougar Game Jam", tags: ["Godot", "GDScript", "2D"], github: "https://github.com/Braden-Kapp/Bear_With_Me_Now",
    body: ["This project won the 2025 Fall Cougar Game Jam. It is a simple local co-op 2D puzzle platformer that focuses on players being required to work together to get past puzzles."
      ,"This was my first solo godot project without any tutorials. I was the sole developer of this project and I am proud of my results. Playable at: https://bradicuskapro.itch.io/bear-with-me-now"],
    media: [
      { type: "image", src: "assets/photos/BearWithMeNowIcon.png"},
      { type: "video", src: "assets/videos/BearWithMeNowGameplay.mp4", caption: "Gameplay of the 1st puzzle" },
    ]
  },
  { slug: "project-five", title: "TheDailyGrind", desc: "A Game full of Microgames, Won Spring 2026 Cougar Game Jam", tags: ["Godot", "GDScript" ,"2D", "Audio Design"],
    body: ["This project won the 2026 Fall Cougar Game Jam. It's a game full of simple micro games you complete to explore a college student's daily routine."
      ,"I did all the programming and audio for the game. I focused on making a modular and scalable design that could be worked on for future development. Playable at: https://bradicuskapro.itch.io/thedailygrind"],
    media: [
      { type: "image", src: "assets/photos/DailyGrindIcon.png",},
      { type: "video", src: "assets/videos/DailyGrindGameplay.mp4", caption: "Gameplay of 1st Day" },
    ]
   },
  { slug: "project-six", title: "JustFishin'", desc: "Quick Fishing Minigame", tags: ["Godot","GDScript","Shaders"],
    body: ["A quick fishing minigame I developed to recreate Stardew Valley's fishing mechanic that can be played in browser"
        ,"Currently a work in progress, the main goal is to make interesting shaders and new effects with pixel art."],
    media: [
      { type: "video", src: "assets/videos/JustFishinGameplay.mp4", wide: true},
    ]
   },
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
    document.title = `${p.title} | Braden Kapp`;
    detail.innerHTML = `<p class="back"><a href="projects.html">All projects</a></p>
      <div class="narrow"><h1>${esc(p.title)}</h1>
      ${p.github ? `<p><a href="${esc(p.github)}">View on GitHub</a></p>` : ""}
      ${(p.body || [p.desc]).map(t => `<p>${esc(t)}</p>`).join("")}
      ${tagList(p)}</div>
      ${p.media && p.media.length ? `<div class="media">${p.media.map(media).join("")}</div>` : ""}`;
  }
}
