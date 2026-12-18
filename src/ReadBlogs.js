const blogGrid = document.getElementById("blog-grid");
(async () => {
  const FetchedJsonData = await fetch("blogs.json", { cache: "no-store" }); // Bypass caching of json file so that new files are able to be parsed without issue
  if (!FetchedJsonData.ok) throw new Error(`Json fetch shit itself: Code ${FetchedJsonData.status}`);
  const RawJsonData = await FetchedJsonData.json();
  //RawJsonData is our full list of blogs - "Name": /path/to/blog
  
  for (const [name, path] of Object.entries(RawJsonData).reverse()) {
    // Declarations
    const output = document.createElement("div");
    const header = document.createElement("button");
    const preview = document.createElement("p");

    console.log(`Read json item - ${name}: ${path}]`); 

    // Assignments
    const text = await fetch(path)
      .then((r) => (r.ok ? r.text() : null))
      .catch(() => null);

    const clean = (text ?? "").trim().replace(/\s+/g, " ");
    preview.textContent = clean.length > 120 ? `${clean.slice(0, 120).trimEnd()}...` : clean;
    
    header.textContent = name;
    header.onclick = () => {
      document.body.replaceChildren(); // Clears entire html page
      NabBlog(name, text);
      requestAnimationFrame(() => {
        document.querySelector("button")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    // Rendering
    output.appendChild(header);
    output.appendChild(preview);
    blogGrid.appendChild(output);
  }

})();

async function NabBlog(name, text) {
  try {
    if (!text) return;
    const backButton = Object.assign(document.createElement("button"), {
      textContent: "Back to Homepage",
      onclick: () => {
        window.location.href = "index.html";
      },
    });
    // Declarations
    const container = document.createElement("div");
    const page = document.createElement("article");
    const title = document.createElement("h2");
    // Assignments
    title.textContent = name;
    container.className = "article-container";
    page.textContent = text; //fills article with text
    // Rendering
    container.append(backButton, title, page);
    document.body.append(container); 
  } finally {
    console.log(`Finished: ${name}`);
  }
}

