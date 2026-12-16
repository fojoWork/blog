const blogGrid = document.getElementById("blog-grid");
(async () => {
  const output = document.createElement("div");
  
  const FetchedJsonData = await fetch("blogs.json");
  if (!FetchedJsonData.ok) throw new Error(`Json fetch shit itself: Code ${FetchedJsonData.status}`);
  const RawJsonData = await FetchedJsonData.json();
  //RawJsonData is our full list of blogs - "Name": /path/to/blog
  
  for (const [name, path] of Object.entries(RawJsonData)) {
   NabBlogs(name, path, output); 
  } 

})();

async function NabBlogs(name, path, output) {
  try {
    const text = await fetch(path).then((r) => {
      if(!r.ok) return null;
      return r.text();
    }).catch(() => null); //Fetches ith path and makes sure that the for loop is not broken out of by CORS error or Bad Read
    if (!text) return;
    const p = document.createElement("p");
    p.textContent = text;

    output.appendChild(p);
    blogGrid.appendChild(output);
  } finally {
    console.log(`Finished: ${name}`);
  }
}
