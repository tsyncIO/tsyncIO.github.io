const PROJECTS = [
  {
    name: "VisionOps",
    url: "https://github.com/tsyncIO/VisionOps",
    lang: "Python",
    category: "agents",
    gif: "https://raw.githubusercontent.com/tsyncIO/VisionOps/main/assets/demo.gif",
    desc: "Local-first vision agentic platform that analyzes visual inputs, constructs structured representations, generates outputs, critiques them visually, and iteratively refines them (Next.js → FastAPI → LangGraph → vLLM / Qwen2.5-VL).",
    tags: ["Vision Agent", "VLM", "LangGraph", "vLLM", "Qwen2.5-VL"]
  },
  {
    name: "benchlens-mcp",
    url: "https://github.com/tsyncIO/benchlens-mcp",
    lang: "Python / TS",
    category: "agents",
    desc: "Local-first MCP server (mcp 2.x), regression detection engine, log triage FastAPI backend, ChromaDB vector lookup, SQLite HITL store & TypeScript dashboard. Sample run: 3/3 regressions caught (recall 1.00, worst p99_frame_ms +52.0%, confidence 0.9).",
    tags: ["MCP", "TypeScript", "ChromaDB", "FastAPI", "Pydantic", "Docker"]
  },
  {
    name: "omnisearch-agent",
    url: "https://github.com/tsyncIO/omnisearch-agent",
    lang: "Python",
    category: "agents",
    gif: "https://raw.githubusercontent.com/tsyncIO/omnisearch-agent/main/assets/demo.gif",
    desc: "Autonomous multi-turn visual discovery and live web intelligence agent powered by Mini-o3 & Qwen2.5-VL, engineered for 16GB VRAM (RTX A4000) with an interactive Gradio runtime.",
    tags: ["Multi-Turn Agent", "VLM", "Mini-o3", "Qwen2.5-VL", "Gradio"]
  },
  {
    name: "diffusive",
    url: "https://github.com/tsyncIO/diffusive",
    lang: "Python",
    category: "vision",
    desc: "Self-contained uv-managed headless ComfyUI Python framework with statically vendored ComfyUI core (0.41.0.1) and compiler (2.1.0) for deterministic AI video and visual manipulation pipelines.",
    tags: ["Video Diffusion", "ComfyUI", "uv", "Headless Pipeline"]
  },
  {
    name: "TrainGrid",
    url: "https://github.com/tsyncIO/TrainGrid",
    lang: "Python",
    category: "mlops",
    desc: "Unified compute and training bridge orchestrating ML and video diffusion workloads across Kaggle, Colab, and custom compute via a native GitHub Action with automated status polling.",
    tags: ["AI Infra", "GitHub Actions", "Kaggle API", "Diffusion"]
  },
  {
    name: "FaceMat",
    url: "https://github.com/tsyncIO/FaceMat",
    lang: "Python",
    category: "vision",
    desc: "Implementation of Uncertainty-Guided Face Matting for Occlusion-Aware Face Transformation (ACM Multimedia 2025, arXiv:2508.03055).",
    tags: ["PyTorch", "Visual Perception", "Face Matting"]
  },
  {
    name: "Industrial-Defect-Segmentation",
    url: "https://github.com/tsyncIO/Industrial-Defect-Segmentation",
    lang: "Python",
    category: "vision",
    desc: "Deep learning defect detection and segmentation pipeline for manufacturing quality control automation with CI/CD workflows.",
    tags: ["Segmentation", "PyTorch", "Computer Vision"]
  },
  {
    name: "kontextloop",
    url: "https://github.com/tsyncIO/kontextloop",
    lang: "Python",
    category: "agents",
    gif: "https://raw.githubusercontent.com/tsyncIO/kontextloop/main/assets/demo.gif",
    desc: "Offline AI-native terminal runtime (kloop) pairing local LLMs via Ollama with a Rich TUI for context-driven synthesis and interactive German dialogue learning.",
    tags: ["Local LLM", "Ollama", "AI-Native CLI", "Rich"]
  },
  {
    name: "EduRAG-Tutor",
    url: "https://github.com/tsyncIO/EduRAG-Tutor",
    lang: "Python",
    category: "agents",
    desc: "Curriculum-grounded math RAG chatbot built with FastAPI, LangChain, ChromaDB, and LiteLLM for strict source-grounded tutoring.",
    tags: ["RAG", "LangChain", "ChromaDB", "LiteLLM", "FastAPI"]
  },
  {
    name: "Movie_Recommender_System_RLHF",
    url: "https://github.com/tsyncIO/Movie_Recommender_System_RLHF",
    lang: "Python",
    category: "mlops",
    desc: "Reinforcement Learning with Human Feedback (RLHF) recommender system trained on the MovieLens dataset for preference-aligned decision loops.",
    tags: ["RLHF", "Feedback Loop", "MovieLens"]
  }
];

const grid = document.getElementById("projects-grid");
const buttons = document.querySelectorAll(".filter-btn");

function renderProjects(filter) {
  const filtered = filter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filter);

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card">
        <div>
          ${p.gif ? `
          <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="project-media">
            <img src="${p.gif}" alt="${p.name} demo" loading="lazy" onerror="this.parentElement.style.display='none'" />
          </a>` : ""}
          <div class="project-top">
            <h3 class="project-title">
              <a href="${p.url}" target="_blank" rel="noopener noreferrer">${p.name}</a>
            </h3>
            <span class="project-lang">${p.lang}</span>
          </div>
          <p class="project-desc">${p.desc}</p>
        </div>
        <div class="project-tags">
          ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderProjects(btn.dataset.filter);
  });
});

renderProjects("all");

// Typewriter effect for hero name (loops with short pause)
const typedEl = document.getElementById("typed-name");
if (typedEl) {
  const fullName = typedEl.textContent.trim();
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced) {
    let i = 0;
    const startTyping = () => {
      i = 0;
      typedEl.textContent = "";
      typeNext();
    };
    const typeNext = () => {
      if (i <= fullName.length) {
        typedEl.textContent = fullName.slice(0, i);
        i += 1;
        setTimeout(typeNext, 90);
      } else {
        setTimeout(() => {
          typedEl.textContent = "";
          setTimeout(startTyping, 450);
        }, 2200);
      }
    };
    setTimeout(startTyping, 250);
  }
}
