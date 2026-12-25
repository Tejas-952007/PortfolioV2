// Real full-color SVG icon & symbol resolver (from tasteskill icons.mjs)
// Maps tech stack names, certificate issuers, and skill categories to local SVGs in assets/icons/

const ICON_MAP = {
  // Languages & Core
  "python": { src: "assets/icons/python.svg", label: "Python" },
  "c++": { src: "assets/icons/c-plusplus.svg", label: "C++" },
  "c++ / oop": { src: "assets/icons/c-plusplus.svg", label: "C++" },
  "javascript": { src: "assets/icons/javascript.svg", label: "JavaScript" },
  "javascript (es6+)": { src: "assets/icons/javascript.svg", label: "JavaScript" },
  "typescript": { src: "assets/icons/typescript.svg", label: "TypeScript" },
  "next.js": { src: "assets/icons/nextjs.svg", label: "Next.js" },
  "next.js 14": { src: "assets/icons/nextjs.svg", label: "Next.js 14" },
  "html5 & css3 (grid/flexbox/css variables)": { src: "assets/icons/html-5.svg", label: "HTML5 & CSS3" },
  "html": { src: "assets/icons/html-5.svg", label: "HTML5" },
  "html5": { src: "assets/icons/html-5.svg", label: "HTML5" },
  "css3": { src: "assets/icons/html-5.svg", label: "CSS3" },

  // Databases
  "postgresql": { src: "assets/icons/postgres.svg", label: "PostgreSQL" },
  "postgresql 16": { src: "assets/icons/postgres.svg", label: "PostgreSQL 16" },
  "sql (postgresql / mysql)": { src: "assets/icons/postgres.svg", label: "PostgreSQL / SQL" },
  "mysql": { src: "assets/icons/mysql.svg", label: "MySQL" },
  "sqlite": { src: "assets/icons/sqlite.svg", label: "SQLite", wide: true },
  "sqlite/sqlalchemy": { src: "assets/icons/sqlite.svg", label: "SQLite", wide: true },
  "mongodb": { src: "assets/icons/mongodb.svg", label: "MongoDB", tall: true },

  // AI, ML & Data Science
  "langchain": { src: "assets/icons/langchain.svg", label: "LangChain", ink: true },
  "langgraph": { src: "assets/icons/langchain.svg", label: "LangGraph", ink: true },
  "chromadb": { src: "assets/icons/chroma.svg", label: "ChromaDB", land: true },
  "rag": { src: "assets/icons/chroma.svg", label: "RAG / Vector Search", land: true },
  "rag systems": { src: "assets/icons/chroma.svg", label: "RAG Systems", land: true },
  "vector store": { src: "assets/icons/chroma.svg", label: "Vector Store", land: true },
  "vector embeddings storage": { src: "assets/icons/chroma.svg", label: "Vector Embeddings", land: true },
  "pytorch": { src: "assets/icons/pytorch.svg", label: "PyTorch" },
  "tensorflow lite": { src: "assets/icons/tensorflow.svg", label: "TensorFlow Lite" },
  "opencv": { src: "assets/icons/opencv.svg", label: "OpenCV" },
  "scikit-learn": { src: "assets/icons/scikitlearn.svg", label: "Scikit-Learn", land: true },
  "pandas": { src: "assets/icons/pandas-icon.svg", label: "Pandas", tall: true },
  "numpy": { src: "assets/icons/numpy.svg", label: "NumPy" },
  "plotly": { src: "assets/icons/plotly.svg", label: "Plotly" },
  "matplotlib": { src: "assets/icons/matplotlib-icon.svg", label: "Matplotlib" },
  "gemini": { src: "assets/icons/gemini.svg", label: "Google Gemini" },
  "gemini api": { src: "assets/icons/gemini.svg", label: "Gemini API" },
  "google gemini": { src: "assets/icons/gemini.svg", label: "Google Gemini" },
  "gemini 1.5 flash": { src: "assets/icons/gemini.svg", label: "Gemini 1.5 Flash" },
  "hugging face hub": { src: "assets/icons/hugging-face.svg", label: "Hugging Face" },
  "hugging face": { src: "assets/icons/hugging-face.svg", label: "Hugging Face" },
  "ollama": { src: "assets/icons/ollama.svg", label: "Ollama", ink: true, tall: true },
  "local llms": { src: "assets/icons/ollama.svg", label: "Local LLMs", ink: true, tall: true },
  "open-weight llms (deepseek, llama)": { src: "assets/icons/ollama.svg", label: "Open-Weight LLMs", ink: true, tall: true },
  "deepseek-coder": { src: "assets/icons/ollama.svg", label: "DeepSeek-Coder", ink: true, tall: true },
  "jupyter": { src: "assets/icons/jupyter.svg", label: "Jupyter" },
  "advanced ms excel": { src: "assets/icons/excel.svg", label: "MS Excel" },
  "ms excel": { src: "assets/icons/excel.svg", label: "MS Excel" },
  "excel": { src: "assets/icons/excel.svg", label: "Excel" },

  // Web, Mobile & Backend
  "fastapi": { src: "assets/icons/fastapi.svg", label: "FastAPI" },
  "flask": { src: "assets/icons/flask.svg", label: "Flask", ink: true, tall: true },
  "flask / web ui": { src: "assets/icons/flask.svg", label: "Flask", ink: true, tall: true },
  "streamlit": { src: "assets/icons/streamlit.svg", label: "Streamlit", wide: true },
  "react": { src: "assets/icons/react.svg", label: "React" },
  "react 18": { src: "assets/icons/react.svg", label: "React 18" },
  "react 19": { src: "assets/icons/react.svg", label: "React 19" },
  "kotlin": { src: "assets/icons/kotlin.svg", label: "Kotlin" },
  "tailwind css": { src: "assets/icons/tailwindcss.svg", label: "Tailwind CSS", land: true },
  "tailwindcss / css modules": { src: "assets/icons/tailwindcss.svg", label: "Tailwind CSS", land: true },
  "node.js": { src: "assets/icons/nodejs.svg", label: "Node.js" },
  "express": { src: "assets/icons/express.svg", label: "Express", ink: true, wide: true },
  "docker compose": { src: "assets/icons/docker.svg", label: "Docker Compose", land: true },

  // DevOps, Cloud & Tools
  "git & github": { src: "assets/icons/git.svg", label: "Git & GitHub" },
  "github": { src: "assets/icons/github.svg", label: "GitHub", ink: true },
  "github pages": { src: "assets/icons/github.svg", label: "GitHub Pages", ink: true },
  "linux / bash": { src: "assets/icons/linux-tux.svg", label: "Linux / Bash" },
  "linux": { src: "assets/icons/linux-tux.svg", label: "Linux" },
  "bash": { src: "assets/icons/bash.svg", label: "Bash" },
  "vercel": { src: "assets/icons/vercel.svg", label: "Vercel", ink: true },
  "docker": { src: "assets/icons/docker.svg", label: "Docker", land: true },
  "vs code": { src: "assets/icons/visual-studio-code.svg", label: "VS Code" },
  "google cloud": { src: "assets/icons/google-cloud.svg", label: "Google Cloud" },

  // Issuers & Organizations
  "ibm": { src: "assets/icons/ibm.svg", label: "IBM", ink: true, wide: true },
  "google": { src: "assets/icons/google-cloud.svg", label: "Google" }
};

// Inline Lucide UI glyphs (from icons.mjs) for concepts without a brand logo
const GLYPH_SVG = {
  trophy: `<svg class="ic ic-svg ic-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978m7-7.318v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm0 0H4.5a1 1 0 0 1 0-5H6"/></svg>`,
  award: `<svg class="ic ic-svg ic-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>`,
  cpu: `<svg class="ic ic-svg ic-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20v2m0-20v2m5 16v2m0-20v2M2 12h2m-2 5h2M2 7h2m16 5h2m-2 5h2M20 7h2M7 20v2M7 2v2"/><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="8" height="8" x="8" y="8" rx="1"/></svg>`,
  database: `<svg class="ic ic-svg ic-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>`,
  code: `<svg class="ic ic-svg ic-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 16 4-4-4-4M6 8l-4 4 4 4m8.5-12-5 16"/></svg>`,
  layers: `<svg class="ic ic-svg ic-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></svg>`,
  terminal: `<svg class="ic ic-svg ic-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19h8M4 17l6-6-6-6"/></svg>`,
  shield: `<svg class="ic ic-svg ic-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
  sparkles: `<svg class="ic ic-svg ic-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/></svg>`
};

export function renderIconImg(name, sizeClass = "ic-16") {
  if (!name) return "";
  const key = name.toLowerCase().trim();
  const entry = ICON_MAP[key];
  if (!entry) return "";

  const classes = ["ic", sizeClass];
  if (entry.tall) classes.push("ic-tall");
  if (entry.land) classes.push("ic-land");
  if (entry.wide) classes.push("ic-wide");
  if (entry.ink) classes.push("ic-ink");

  return `<img class="${classes.join(" ")}" src="${entry.src}" alt="${entry.label}" loading="lazy">`;
}

export function renderSymbolChip(label, extraClass = "") {
  const iconHtml = renderIconImg(label, "ic-16");
  return `<span class="tech-tag ${iconHtml ? "tech-tag--with-icon" : ""} ${extraClass}">${iconHtml}<span>${label}</span></span>`;
}

export function renderCategoryGlyph(categoryName) {
  const c = categoryName.toLowerCase();
  if (c.includes("programming")) return GLYPH_SVG.code;
  if (c.includes("ai") || c.includes("llm")) return GLYPH_SVG.sparkles;
  if (c.includes("data")) return GLYPH_SVG.layers;
  if (c.includes("web")) return GLYPH_SVG.cpu;
  if (c.includes("database")) return GLYPH_SVG.database;
  return GLYPH_SVG.terminal;
}

export function renderIssuerBadge(issuerKey, issuerText) {
  const key = (issuerKey || "").toLowerCase();
  const entry = ICON_MAP[key];
  if (entry) {
    const tileClass = entry.wide ? "ic-tile ic-tile--24 ic-tile--wide" : "ic-tile ic-tile--24";
    const imgClasses = ["ic", "ic-16"];
    if (entry.tall) imgClasses.push("ic-tall");
    if (entry.land) imgClasses.push("ic-land");
    if (entry.wide) imgClasses.push("ic-wide");
    if (entry.ink) imgClasses.push("ic-ink");
    return `<span class="${tileClass}" title="${issuerText}"><img class="${imgClasses.join(" ")}" src="${entry.src}" alt="${entry.label}" loading="lazy"></span>`;
  }
  const glyph = key === "trophy" ? GLYPH_SVG.trophy : key === "shield" ? GLYPH_SVG.shield : GLYPH_SVG.award;
  return `<span class="ic-tile ic-tile--24 ic-tile--accent" title="${issuerText}">${glyph}</span>`;
}
