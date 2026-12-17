const blogGrid = document.getElementById("blog-grid");
(async () => {
  const FetchedJsonData = await fetch("blogs.json", { cache: "no-store" }); // Bypass caching of json file so that new files are able to be parsed without issue
  if (!FetchedJsonData.ok) throw new Error(`Json fetch shit itself: Code ${FetchedJsonData.status}`);
  const RawJsonData = await FetchedJsonData.json();
  //RawJsonData is our full list of blogs - "Name": /path/to/blog
  
  for (const [name, path] of Object.entries(RawJsonData)) {
    const output = document.createElement("div");
    const header = document.createElement("button");
    console.log(`Read json item - ${name}: ${path}]`); 
    header.textContent = name;
    header.onclick = () => {
      document.body.replaceChildren(); // Clears entire html page
      NabBlog(name, path);
    }
    output.appendChild(header);
    blogGrid.appendChild(output);
  }

})();

async function NabBlog(name, path) {
  try {
    const text = await fetch(path).then((r) => {
      if(!r.ok) return null;
      return r.text();
    }).catch(() => null);
    if (!text) return;
    const backButton = Object.assign(document.createElement("button"), {
      textContent: "Back to Homepage",
      onclick: () => {
        window.location.href = "index.html";
      },
    });
    //declared elements
    const container = document.createElement("div");
    const page = document.createElement("article");
    const title = document.createElement("h2");
    //value assignment
    title.textContent = name;
    container.className = "article-container";
    page.textContent = text; //fills article with text
    //Appends
    container.append(backButton, title, page);
    document.body.append(container); 
  } finally {
    console.log(`Finished: ${name}`);
  }
}

