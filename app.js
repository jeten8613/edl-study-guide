const courses = [
  { id: "org-leadership", short: "Org. Leadership", code: "EDL 801", color: "#0f766e" },
  { id: "app-leadership", short: "App. Leadership", code: "EDL 802", color: "#6d5bd0" },
  { id: "org-change", short: "Org. Change", code: "EDL 803", color: "#b45335" },
  { id: "quant", short: "Quant", code: "EDL 804 / 825", color: "#3f7a42" },
  { id: "qual", short: "Qual", code: "EDL 805", color: "#b7791f" },
  { id: "equity", short: "Equity", code: "EDL 808", color: "#b84a62" },
  { id: "policy", short: "Policy", code: "EDL 811", color: "#5b6c33" },
  { id: "curriculum", short: "Curriculum", code: "EDL 685", color: "#7c4d2b" },
  { id: "not-mentioned", short: "Not Mentioned", code: "Extra", color: "#59616a" }
];

const sourceStatus = {
  "source-map": "From Drive map",
  "common-anchor": "Common anchor",
  "drive-video": "Drive video",
  "needs-source": "Needs source"
};

const driveFolders = {
  orgLeadership: "https://drive.google.com/drive/folders/1UET3T456yW5IFEBCpdGgxps32CfXciKv",
  bolmanDeal: "https://drive.google.com/drive/folders/1YokHxsFWnm1ZmaeRHNh6OEQo4QyspdK_",
  weick: "https://drive.google.com/drive/folders/1pTkmRiunNl5NUd7HF5pV-RdLTKTMi8o9",
  birnbaum: "https://drive.google.com/drive/folders/129ut2KVP73TLnGdnxA8m4XfTrqLWiGVT",
  senge: "https://drive.google.com/drive/folders/1A48JsGJz-AsELtqnlaB57UT9MCB7Q-iD"
};

const resources = [
  {
    id: "bolman-deal-video",
    type: "video",
    title: "Bolman & Deal: Four Frames",
    sourceLabel: "NotebookLM video",
    fileName: "Bolman & Deal (Four Frames)",
    fileId: "1GRUMVHHpWgUgG2_wgNOMTuTZd0S96lpp",
    url: "https://drive.google.com/file/d/1GRUMVHHpWgUgG2_wgNOMTuTZd0S96lpp/view",
    previewUrl: "https://drive.google.com/file/d/1GRUMVHHpWgUgG2_wgNOMTuTZd0S96lpp/preview",
    frameworkIds: ["four-frames"],
    scholars: ["Bolman", "Deal"]
  },
  {
    id: "bolman-deal-image",
    type: "image",
    title: "Reframing Leadership Four-Frame Model",
    sourceLabel: "NotebookLM image",
    fileName: "3 - Reframing Leadership Four-Frame Model.png",
    fileId: "11Vah8O59664_etD7TVnCGpqZjwCds7me",
    url: "https://drive.google.com/file/d/11Vah8O59664_etD7TVnCGpqZjwCds7me/view?usp=drivesdk",
    previewUrl: "https://drive.google.com/file/d/11Vah8O59664_etD7TVnCGpqZjwCds7me/preview",
    thumbnailUrl: "https://drive.google.com/thumbnail?id=11Vah8O59664_etD7TVnCGpqZjwCds7me&sz=w1600",
    frameworkIds: ["four-frames"],
    scholars: ["Bolman", "Deal"]
  },
  {
    id: "braun-clarke-thematic-analysis-video",
    type: "video",
    title: "Braun & Clarke: Thematic Analysis",
    sourceLabel: "NotebookLM video",
    fileName: "Braun & Clarke (Thematic Analysis)",
    fileId: "1vcKnV5hom8frTy5JfNqCEiJvVnAijlvE",
    url: "https://drive.google.com/file/d/1vcKnV5hom8frTy5JfNqCEiJvVnAijlvE/view",
    previewUrl: "https://drive.google.com/file/d/1vcKnV5hom8frTy5JfNqCEiJvVnAijlvE/preview",
    frameworkIds: ["thematic-analysis", "qualitative-scholars"],
    scholars: ["Braun", "Clarke"]
  },
  {
    id: "yin-case-study-research-video",
    type: "video",
    title: "Robert Yin: Case Study Research",
    sourceLabel: "NotebookLM video",
    fileName: "Yin, Robert (Case Study Research)",
    fileId: "1JNoWIis-lqrdVoMOXk_v5keIbu8czcgo",
    url: "https://drive.google.com/file/d/1JNoWIis-lqrdVoMOXk_v5keIbu8czcgo/view",
    previewUrl: "https://drive.google.com/file/d/1JNoWIis-lqrdVoMOXk_v5keIbu8czcgo/preview",
    frameworkIds: ["case-study-research", "qualitative-paradigms", "qualitative-scholars"],
    scholars: ["Yin"]
  },
  {
    id: "grounded-theory-video",
    type: "video",
    title: "Grounded Theory",
    sourceLabel: "NotebookLM video",
    fileName: "Strauss & Corbin / Charmaz / Glaser (Grounded Theory)",
    fileId: "1Upi7H0IkDO-Psk2e2tXRkmGpj8ERDMQQ",
    url: "https://drive.google.com/file/d/1Upi7H0IkDO-Psk2e2tXRkmGpj8ERDMQQ/view",
    previewUrl: "https://drive.google.com/file/d/1Upi7H0IkDO-Psk2e2tXRkmGpj8ERDMQQ/preview",
    frameworkIds: ["grounded-theory", "qualitative-paradigms", "qualitative-scholars"],
    scholars: ["Strauss", "Corbin", "Charmaz", "Glaser"]
  },
  {
    id: "stake-case-studies-video",
    type: "video",
    title: "Robert Stake: Case Studies",
    sourceLabel: "NotebookLM video",
    fileName: "Stake, Robert (Case Studies)",
    fileId: "1Us4JkTjRDyd_TvKftztu1eqsL-YpqYhW",
    url: "https://drive.google.com/file/d/1Us4JkTjRDyd_TvKftztu1eqsL-YpqYhW/view",
    previewUrl: "https://drive.google.com/file/d/1Us4JkTjRDyd_TvKftztu1eqsL-YpqYhW/preview",
    frameworkIds: ["case-study-research", "qualitative-paradigms"],
    scholars: ["Stake"]
  },
  {
    id: "saldana-coding-manual-video",
    type: "video",
    title: "Johnny Saldana: The Coding Manual",
    sourceLabel: "NotebookLM video",
    fileName: "Saldana, Johnny (The Coding Manual)",
    fileId: "1n3dEk69lKeJN0HOrUbfBHeRXCUpv6EZd",
    url: "https://drive.google.com/file/d/1n3dEk69lKeJN0HOrUbfBHeRXCUpv6EZd/view",
    previewUrl: "https://drive.google.com/file/d/1n3dEk69lKeJN0HOrUbfBHeRXCUpv6EZd/preview",
    frameworkIds: ["qualitative-coding", "qualitative-scholars"],
    scholars: ["Saldana"]
  },
  {
    id: "creswell-research-design-video",
    type: "video",
    title: "John Creswell: Qualitative, Quantitative & Mixed Methods Design",
    sourceLabel: "NotebookLM video",
    fileName: "Creswell, John (Qualitative, Quantitative & Mixed Methods Design)",
    fileId: "1tZbMSGAD-YcofBoHYQKbx7GFcRzgIqR_",
    url: "https://drive.google.com/file/d/1tZbMSGAD-YcofBoHYQKbx7GFcRzgIqR_/view",
    previewUrl: "https://drive.google.com/file/d/1tZbMSGAD-YcofBoHYQKbx7GFcRzgIqR_/preview",
    frameworkIds: ["research-design-mixed-methods", "qualitative-scholars", "quantitative-methods"],
    scholars: ["Creswell"]
  },
  {
    id: "shadish-cook-campbell-design-video",
    type: "video",
    title: "Shadish, Cook & Campbell: Experimental and Quasi-Experimental Design",
    sourceLabel: "NotebookLM video",
    fileName: "Shadish, Cook, & Campbell (Experimental/Quasi-Experimental Design)",
    fileId: "11PTL69SDG2ePbeqSmMKPQP7akneaenmE",
    url: "https://drive.google.com/file/d/11PTL69SDG2ePbeqSmMKPQP7akneaenmE/view",
    previewUrl: "https://drive.google.com/file/d/11PTL69SDG2ePbeqSmMKPQP7akneaenmE/preview",
    frameworkIds: ["experimental-quasi-experimental-design", "quantitative-methods"],
    scholars: ["Shadish", "Cook", "Campbell"]
  },
  {
    id: "kotter-change-model-video",
    type: "video",
    title: "Kotter: 8-Step Change Model",
    sourceLabel: "NotebookLM video",
    fileName: "Kotter (8-step change model)",
    fileId: "1RstSzxFzAl3ahR7_KWcfTX2hJzLCW5k4",
    url: "https://drive.google.com/file/d/1RstSzxFzAl3ahR7_KWcfTX2hJzLCW5k4/view",
    previewUrl: "https://drive.google.com/file/d/1RstSzxFzAl3ahR7_KWcfTX2hJzLCW5k4/preview",
    frameworkIds: ["kotter-change-model"],
    scholars: ["Kotter"]
  },
  {
    id: "heifetz-adaptive-leadership-video",
    type: "video",
    title: "Heifetz: Adaptive Leadership",
    sourceLabel: "NotebookLM video",
    fileName: "Heifetz (Adaptive Leadership)",
    fileId: "1u9N8Z4hs5mZAaARWqoyX7dJtn7qSg76d",
    url: "https://drive.google.com/file/d/1u9N8Z4hs5mZAaARWqoyX7dJtn7qSg76d/view",
    previewUrl: "https://drive.google.com/file/d/1u9N8Z4hs5mZAaARWqoyX7dJtn7qSg76d/preview",
    frameworkIds: ["adaptive-leadership", "leadership-models"],
    scholars: ["Heifetz"]
  }
];

const frameworks = [
  {
    id: "sensemaking",
    title: "Sensemaking",
    displayTitle: "Sensemaking (Weick, Ancona)",
    courses: ["org-leadership", "org-change"],
    scholars: [
      scholar("Weick", "source-map"),
      scholar("Ancona", "source-map")
    ],
    prompt: "Structuring the unknown, noticing and bracketing, retrospective interpretation, plausibility over accuracy, enactment, mapping the environment.",
    examMove: "Use sensemaking when a case asks how leaders interpret ambiguity before they decide what to do.",
    folderUrl: driveFolders.weick
  },
  {
    id: "four-frames",
    title: "Four Frames",
    displayTitle: "Four Frames (Bolman & Deal)",
    courses: ["org-leadership"],
    scholars: [
      scholar("Bolman", "source-map"),
      scholar("Deal", "source-map")
    ],
    prompt: "Structural frame, human resource frame, political frame, symbolic frame, reframing.",
    examMove: "Use Four Frames to show that the same problem can be read as a design issue, people issue, power issue, or meaning issue.",
    folderUrl: driveFolders.bolmanDeal
  },
  {
    id: "systems-thinking",
    title: "Systems Thinking",
    displayTitle: "Systems Thinking (Stroh, Senge)",
    courses: ["org-leadership", "app-leadership", "org-change"],
    scholars: [
      scholar("Stroh", "source-map"),
      scholar("Senge", "source-map")
    ],
    prompt: "Seeing the big picture, holistic perspective, networks of interaction, feedback loops, dynamic thinking, parts vs. whole.",
    examMove: "Use systems thinking when a scenario has feedback loops, unintended consequences, or multiple parts shaping one outcome.",
    folderUrl: driveFolders.senge
  },
  {
    id: "loose-tight-coupling",
    title: "Loose vs. Tight Coupling",
    displayTitle: "Loose vs. Tight Coupling (Weick)",
    courses: ["org-change"],
    scholars: [scholar("Weick", "source-map")],
    prompt: "Linked but independent parts, localized autonomy, teacher discretion, bureaucratic vs. professional control.",
    examMove: "Use coupling to explain why central decisions do not always produce uniform practice across classrooms or departments.",
    folderUrl: driveFolders.weick
  },
  {
    id: "diffusion-innovations",
    title: "Diffusion of Innovations",
    displayTitle: "Diffusion of Innovations (Rogers)",
    courses: ["org-change"],
    scholars: [scholar("Rogers", "source-map")],
    prompt: "Spread of ideas, momentum, adoption curves, change agents, social interaction.",
    examMove: "Use diffusion when the case turns on how a practice spreads, stalls, or is adopted by different groups."
  },
  {
    id: "kotter-change-model",
    title: "8-Step Change Model",
    displayTitle: "8-Step Change Model (Kotter)",
    courses: ["org-change"],
    scholars: [scholar("Kotter", "drive-video")],
    prompt: "Urgency, guiding coalition, strategic vision, volunteer army, barriers, short-term wins, acceleration, anchoring change.",
    examMove: "Use Kotter when the scenario asks how leaders sequence and sustain a planned organizational change."
  },
  {
    id: "leadership-models",
    title: "Leadership Models",
    displayTitle: "Leadership Models (Transformational, Servant, Authentic)",
    courses: ["org-leadership", "app-leadership"],
    scholars: [
      scholar("Burns", "common-anchor"),
      scholar("Bass", "common-anchor"),
      scholar("Greenleaf", "common-anchor"),
      scholar("Avolio", "common-anchor"),
      scholar("Gardner", "common-anchor")
    ],
    prompt: "Vision and inspiration, followers' needs first, positive moral perspective, self-awareness, relational transparency.",
    examMove: "Use leadership models to name the leader behavior the prompt is asking you to evaluate."
  },
  {
    id: "adaptive-leadership",
    title: "Adaptive Leadership",
    displayTitle: "Adaptive Leadership (Heifetz)",
    courses: ["org-leadership", "app-leadership", "org-change"],
    scholars: [scholar("Heifetz", "drive-video")],
    prompt: "Adaptive challenge, technical problem, balcony view, regulating distress, giving work back, protecting voices of leadership below.",
    examMove: "Use adaptive leadership when the problem cannot be solved by expertise alone and requires people to change values, habits, or loyalties."
  },
  {
    id: "qualitative-paradigms",
    title: "Qualitative Paradigms",
    displayTitle: "Qualitative Paradigms (Ethnography, Grounded Theory, Phenomenology, Case Study)",
    courses: ["qual"],
    scholars: [
      scholar("Geertz", "common-anchor"),
      scholar("Glaser", "common-anchor"),
      scholar("Strauss", "common-anchor"),
      scholar("Moustakas", "common-anchor"),
      scholar("Yin", "common-anchor")
    ],
    prompt: "Cultural meaning, building theory from data, lived experience, intentionality, bounded systems.",
    examMove: "Use qualitative paradigms to justify the type of question, data, and meaning-making a study requires."
  },
  {
    id: "thematic-analysis",
    title: "Thematic Analysis",
    displayTitle: "Thematic Analysis (Braun & Clarke)",
    courses: ["qual"],
    scholars: [
      scholar("Braun", "drive-video"),
      scholar("Clarke", "drive-video")
    ],
    prompt: "Familiarization, coding, generating themes, reviewing themes, defining themes, naming themes, writing up analysis.",
    examMove: "Use thematic analysis when the study needs to identify patterned meaning across qualitative data."
  },
  {
    id: "case-study-research",
    title: "Case Study Research",
    displayTitle: "Case Study Research (Yin, Stake)",
    courses: ["qual"],
    scholars: [
      scholar("Yin", "source-map"),
      scholar("Stake", "drive-video")
    ],
    prompt: "Bounded system, case context, multiple sources of evidence, triangulation, propositions, analytic generalization.",
    examMove: "Use case study research when the question asks for an in-depth investigation of a bounded case in context."
  },
  {
    id: "grounded-theory",
    title: "Grounded Theory",
    displayTitle: "Grounded Theory (Glaser, Strauss, Corbin, Charmaz)",
    courses: ["qual"],
    scholars: [
      scholar("Glaser", "common-anchor"),
      scholar("Strauss", "source-map"),
      scholar("Corbin", "drive-video"),
      scholar("Charmaz", "source-map")
    ],
    prompt: "Constant comparison, memo writing, theoretical sampling, open coding, axial coding, selective coding, emergent theory.",
    examMove: "Use grounded theory when the goal is to build theory from data rather than test a prior model."
  },
  {
    id: "qualitative-coding",
    title: "Qualitative Coding",
    displayTitle: "Qualitative Coding (Saldana)",
    courses: ["qual"],
    scholars: [scholar("Saldana", "drive-video")],
    prompt: "First-cycle coding, second-cycle coding, pattern codes, analytic memos, codebook development, category building.",
    examMove: "Use qualitative coding when the answer needs to explain how raw qualitative data becomes categories, themes, and findings."
  },
  {
    id: "qualitative-scholars",
    title: "Qualitative Scholars",
    displayTitle: "Qualitative Scholars (Creswell, Charmaz, Yin, Strauss)",
    courses: ["qual"],
    scholars: [
      scholar("Creswell", "source-map"),
      scholar("Charmaz", "source-map"),
      scholar("Yin", "source-map"),
      scholar("Strauss", "source-map")
    ],
    prompt: "Research design, constructivist grounded theory, case study methodology, open coding, axial coding, selective coding.",
    examMove: "Use these scholars to anchor a qualitative methods answer in design, sampling, coding, and trustworthiness."
  },
  {
    id: "research-design-mixed-methods",
    title: "Research Design & Mixed Methods",
    displayTitle: "Research Design & Mixed Methods (Creswell)",
    courses: ["qual", "quant"],
    scholars: [scholar("Creswell", "source-map")],
    prompt: "Research questions, qualitative design, quantitative design, mixed methods, alignment, sampling, validity, interpretation.",
    examMove: "Use Creswell when a methods answer needs to align research questions, design choices, data collection, and interpretation."
  },
  {
    id: "quantitative-methods",
    title: "Quantitative Methods",
    displayTitle: "Quantitative Methods (ANOVA, t-tests, Descriptive Stats)",
    courses: ["quant"],
    scholars: [
      scholar("Fisher", "common-anchor"),
      scholar("Gosset", "common-anchor")
    ],
    prompt: "Statistical analysis, measuring variance, comparing means, evaluating outcomes, empirical measurement.",
    examMove: "Use quantitative methods when the prompt asks for measurable outcomes, group comparisons, or variance."
  },
  {
    id: "experimental-quasi-experimental-design",
    title: "Experimental / Quasi-Experimental Design",
    displayTitle: "Experimental / Quasi-Experimental Design (Shadish, Cook & Campbell)",
    courses: ["quant"],
    scholars: [
      scholar("Shadish", "drive-video"),
      scholar("Cook", "drive-video"),
      scholar("Campbell", "drive-video")
    ],
    prompt: "Causal inference, treatment and comparison groups, random assignment, quasi-experiments, threats to validity, design controls.",
    examMove: "Use experimental and quasi-experimental design when the scenario asks whether an intervention caused an observed outcome."
  },
  {
    id: "crt-intersectionality",
    title: "Critical Race Theory & Intersectionality",
    displayTitle: "Critical Race Theory & Intersectionality (Delgado, Stefancic, Ladson-Billings)",
    courses: ["equity", "policy"],
    scholars: [
      scholar("Delgado", "source-map"),
      scholar("Stefancic", "source-map"),
      scholar("Ladson-Billings", "source-map"),
      scholar("Crenshaw", "common-anchor")
    ],
    prompt: "Systemic racism, counter-narratives, intersecting identities, dismantling power structures, marginalization.",
    examMove: "Use this lens to analyze how policy and practice reproduce inequity through race, power, and intersecting identities."
  },
  {
    id: "critical-pedagogy-social-theory",
    title: "Critical Pedagogy / Social Theory",
    displayTitle: "Critical Pedagogy / Social Theory (Freire, Apple, hooks)",
    courses: ["equity", "policy"],
    scholars: [
      scholar("Freire", "source-map"),
      scholar("Apple", "source-map"),
      scholar("hooks", "source-map")
    ],
    prompt: "Critical consciousness, problem-posing education, dialogue, praxis, anti-banking concept, ideology critique.",
    examMove: "Use critical pedagogy when the scenario asks who controls knowledge, whose voices count, and how education can become liberatory."
  },
  {
    id: "human-capital",
    title: "Human Capital Theory",
    displayTitle: "Human Capital Theory (Becker)",
    courses: ["policy"],
    scholars: [scholar("Becker", "source-map")],
    prompt: "Education as an investment, return on investment, workforce development, economic growth, productivity.",
    examMove: "Use human capital theory when policy arguments frame education through productivity, labor markets, or economic returns."
  },
  {
    id: "social-reproduction",
    title: "Social Reproduction Theory",
    displayTitle: "Social Reproduction Theory (Bourdieu)",
    courses: ["policy"],
    scholars: [scholar("Bourdieu", "source-map")],
    prompt: "Perpetuating class inequalities, cultural capital, tracking, social dualization.",
    examMove: "Use social reproduction to explain how schools can sustain inequality even while claiming meritocracy."
  },
  {
    id: "ecological-systems",
    title: "Ecological Systems Theory",
    displayTitle: "Ecological Systems Theory (Bronfenbrenner)",
    courses: ["policy"],
    scholars: [scholar("Bronfenbrenner", "source-map")],
    prompt: "Microsystem, mesosystem, exosystem, macrosystem, chronosystem, holistic child development.",
    examMove: "Use ecological systems when a student, family, school, community, and policy environment are all shaping the issue."
  },
  {
    id: "curriculum-models",
    title: "Curriculum Models",
    displayTitle: "Curriculum Models (Tyler, Taba, Saylor & Alexander)",
    courses: ["curriculum"],
    scholars: [
      scholar("Tyler", "source-map"),
      scholar("Taba", "source-map"),
      scholar("Saylor", "source-map"),
      scholar("Alexander", "source-map")
    ],
    prompt: "Deductive/objectives-driven, inductive/grass-roots, continuous feedback, sequence of learning experiences.",
    examMove: "Use curriculum models when the case asks how curriculum decisions are designed, sequenced, evaluated, or revised."
  },
  {
    id: "learning-theories",
    title: "Learning Theories",
    displayTitle: "Learning Theories (Behaviorism, Cognitivism, Constructivism, Humanism)",
    courses: ["curriculum"],
    scholars: [
      scholar("Watson", "common-anchor"),
      scholar("Skinner", "common-anchor"),
      scholar("Piaget", "common-anchor"),
      scholar("Vygotsky", "common-anchor"),
      scholar("Maslow", "common-anchor"),
      scholar("Rogers", "common-anchor")
    ],
    prompt: "Stimulus-response, information processing, active knowledge construction, whole-child development.",
    examMove: "Use learning theories to explain what the instructional design assumes about how students learn."
  },
  {
    id: "policy-cycle-analysis",
    title: "Policy Cycle & Analysis Models",
    displayTitle: "Policy Cycle & Analysis Models (Stewart, Fowler)",
    courses: ["policy"],
    scholars: [
      scholar("Stewart", "source-map"),
      scholar("Fowler", "source-map")
    ],
    prompt: "Problem definition, agenda setting, formulation, implementation, evaluation, feedback loops.",
    examMove: "Use policy cycle models to organize a policy answer from problem framing through evaluation."
  },
  {
    id: "complexity-leadership",
    title: "Complexity Leadership Theory",
    displayTitle: "Complexity Leadership Theory (Uhl-Bien)",
    courses: ["not-mentioned"],
    scholars: [
      scholar("Uhl-Bien", "source-map"),
      scholar("Marion", "common-anchor")
    ],
    prompt: "Knowledge era, dynamic and unpredictable systems, interacting parts, adaptability.",
    examMove: "Use complexity leadership when leadership emerges through networks, adaptation, and nonlinear change."
  },
  {
    id: "community-equity-literacy",
    title: "Community Equity Literacy",
    displayTitle: "Community Equity Literacy (CEL)",
    courses: ["not-mentioned"],
    scholars: [scholar("CEL source", "needs-source")],
    prompt: "School-community relations, grassroots organizing, collaborative partnerships, epistemological grounding, social justice.",
    examMove: "Use CEL when community partnerships and equity-focused knowledge production are central to the response."
  }
];

const state = {
  query: "",
  course: "all",
  tab: "frameworks",
  selectedFramework: "sensemaking",
  selectedAuthor: "Weick",
  compareA: "sensemaking",
  compareB: "four-frames",
  browseOpen: false,
  favoritesOnly: false,
  favorites: readFavorites()
};

function scholar(name, status) {
  return { name, status };
}

function init() {
  renderCourseFilters();
  bindControls();
  syncRoute();
  render();
}

function bindControls() {
  document.getElementById("searchInput").addEventListener("input", (event) => {
    state.query = event.target.value.trim();
    state.browseOpen = Boolean(state.query);
    render();
  });

  document.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.tab = button.dataset.tab;
      state.browseOpen = state.tab !== "compare";
      if (state.tab === "compare") {
        setHash("compare");
      } else if (state.tab === "authors") {
        setHash(`author/${slugify(state.selectedAuthor)}`);
      } else {
        setHash(`framework/${state.selectedFramework}`);
      }
      render();
    });
  });

  document.getElementById("favoritesOnly").addEventListener("click", () => {
    state.favoritesOnly = !state.favoritesOnly;
    render();
  });

  window.addEventListener("hashchange", () => {
    syncRoute();
    render();
  });

  document.addEventListener("click", (event) => {
    const routeTarget = event.target.closest("[data-route]");
    if (routeTarget) {
      state.browseOpen = false;
      setHash(routeTarget.dataset.route);
      requestAnimationFrame(() => {
        document.getElementById("appRoot")?.scrollIntoView({ block: "start" });
      });
    }

    const browseTarget = event.target.closest("[data-browse-toggle]");
    if (browseTarget) {
      state.browseOpen = !state.browseOpen;
      render();
    }

    const favoriteTarget = event.target.closest("[data-favorite]");
    if (favoriteTarget) {
      event.stopPropagation();
      toggleFavorite(favoriteTarget.dataset.favorite);
      render();
    }

    const revealTarget = event.target.closest("[data-reveal]");
    if (revealTarget) {
      const answer = document.getElementById(revealTarget.dataset.reveal);
      if (answer) {
        answer.classList.toggle("is-open");
        revealTarget.textContent = answer.classList.contains("is-open") ? "Hide" : "Reveal";
      }
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target.id === "compareA") {
      state.compareA = event.target.value;
      render();
    }

    if (event.target.id === "compareB") {
      state.compareB = event.target.value;
      render();
    }
  });
}

function renderCourseFilters() {
  const container = document.getElementById("courseFilters");
  const allButton = `<button type="button" class="course-chip is-active" data-course="all"><span class="course-dot" style="--course-color:#23211d"></span>All</button>`;
  container.innerHTML = allButton + courses.map((course) => {
    return `<button type="button" class="course-chip" data-course="${course.id}">
      <span class="course-dot" style="--course-color:${course.color}"></span>${escapeHtml(course.short)}
    </button>`;
  }).join("");

  container.querySelectorAll("[data-course]").forEach((button) => {
    button.addEventListener("click", () => {
      state.course = button.dataset.course;
      state.browseOpen = true;
      render();
    });
  });
}

function syncRoute() {
  const route = location.hash.replace(/^#\/?/, "");
  if (!route) {
    return;
  }

  const [kind, value] = route.split("/");
  if (kind === "framework" && frameworks.some((item) => item.id === value)) {
    state.tab = "frameworks";
    state.selectedFramework = value;
  }

  if (kind === "author" && value) {
    const author = getAuthors().find((item) => slugify(item.name) === value);
    if (author) {
      state.tab = "authors";
      state.selectedAuthor = author.name;
    }
  }

  if (kind === "compare") {
    state.tab = "compare";
  }
}

function setHash(route) {
  const target = `#/${route}`;
  if (location.hash !== target) {
    location.hash = target;
  }
}

function render() {
  updateControlStates();
  const root = document.getElementById("appRoot");
  const filtered = getFilteredFrameworks();
  const authors = getAuthors();

  let view = "";
  if (state.tab === "authors") {
    view = renderAuthorsView(authors);
  } else if (state.tab === "compare") {
    view = renderCompareView();
  } else {
    view = renderFrameworksView(filtered);
  }

  root.innerHTML = view;
}

function updateControlStates() {
  document.querySelectorAll("[data-tab]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === state.tab);
  });

  document.querySelectorAll("[data-course]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.course === state.course);
  });

  document.getElementById("favoritesOnly").classList.toggle("is-active", state.favoritesOnly);
}

function getFilteredFrameworks() {
  const query = normalize(state.query);
  return frameworks.filter((framework) => {
    const matchesCourse = state.course === "all" || framework.courses.includes(state.course);
    const matchesFavorite = !state.favoritesOnly || state.favorites.includes(framework.id);
    const text = normalize([
      framework.displayTitle,
      framework.title,
      framework.prompt,
      framework.examMove,
      framework.scholars.map((item) => item.name).join(" "),
      framework.courses.map((id) => getCourse(id).short).join(" ")
    ].join(" "));
    const matchesQuery = !query || text.includes(query);
    return matchesCourse && matchesFavorite && matchesQuery;
  });
}

function renderStats(filtered, authors) {
  const mediaCount = resources.filter((item) => item.type === "video" || item.type === "image").length;
  const activeCourses = new Set(frameworks.flatMap((item) => item.courses));
  return `<section class="stat-strip" aria-label="Study guide summary">
    <div class="stat-item"><span class="stat-number">${filtered.length}</span><span class="stat-label">Visible Frameworks</span></div>
    <div class="stat-item"><span class="stat-number">${authors.length}</span><span class="stat-label">Scholar Pages</span></div>
    <div class="stat-item"><span class="stat-number">${activeCourses.size}</span><span class="stat-label">Course Lenses</span></div>
    <div class="stat-item"><span class="stat-number">${mediaCount}</span><span class="stat-label">Drive Media</span></div>
  </section>`;
}

function renderFrameworksView(filtered) {
  const selected = filtered.find((item) => item.id === state.selectedFramework) || filtered[0] || frameworks[0];
  state.selectedFramework = selected.id;

  return `<section class="focus-view">
    ${renderBrowseHeader("Frameworks", filtered.length, "Browse Frameworks")}
    ${state.browseOpen ? `<section class="browse-panel" aria-label="Framework browser">
      <div class="browse-grid framework-browse-grid">
        ${filtered.length ? filtered.map((framework) => renderFrameworkCard(framework, selected.id)).join("") : renderNoResults()}
      </div>
    </section>` : ""}
    <section class="detail-panel focus-detail">
      ${renderFrameworkDetail(selected)}
    </section>
  </section>`;
}

function renderFrameworkCard(framework, selectedId) {
  const accent = getCourse(framework.courses[0]).color;
  const favorite = state.favorites.includes(framework.id);
  return `<article class="framework-card ${framework.id === selectedId ? "is-active" : ""}" style="--accent:${accent}" data-route="framework/${framework.id}">
    <button type="button" class="favorite-button ${favorite ? "is-favorite" : ""}" data-favorite="${framework.id}" aria-label="Toggle favorite">${favorite ? "★" : "☆"}</button>
    <h3 class="framework-title">${escapeHtml(framework.displayTitle)}</h3>
    <p class="framework-prompt">${escapeHtml(shorten(framework.prompt, 126))}</p>
    <div class="tag-row">${framework.courses.map(renderCourseTag).join("")}</div>
  </article>`;
}

function renderFrameworkDetail(framework) {
  const accent = getCourse(framework.courses[0]).color;
  const terms = getTerms(framework.prompt);
  const media = getResourcesForFramework(framework.id);
  const related = getRelatedFrameworks(framework);

  return `<article style="--accent:${accent}">
    <div class="detail-hero">
      <div>
        <div class="tag-row">${framework.courses.map(renderCourseTag).join("")}</div>
        <h2 class="detail-title">${escapeHtml(framework.title)}</h2>
        <p class="detail-copy">${escapeHtml(framework.prompt)}</p>
        <div class="scholar-row">${framework.scholars.map(renderScholarTag).join("")}</div>
      </div>
      <aside class="hero-aside">
        <h3>Exam Move</h3>
        <p>${escapeHtml(framework.examMove)}</p>
      </aside>
    </div>

    <div class="section-grid">
      <div class="section-stack">
        <section class="section-block">
          <h2>Key Terms</h2>
          <div class="term-grid">
            ${terms.map((term) => `<div class="term-tile"><strong>${escapeHtml(term)}</strong><span>${escapeHtml(makeTermPrompt(term, framework.title))}</span></div>`).join("")}
          </div>
        </section>

        <section class="section-block">
          <h2>Media & Articles</h2>
          ${media.length ? `<div class="resource-grid">${media.map(renderResource).join("")}</div>` : renderEmptyResources(framework)}
        </section>

        <section class="section-block">
          <h2>Course Crosswalk</h2>
          ${renderCourseMatrix(framework)}
        </section>
      </div>

      <aside class="section-stack">
        <section class="section-block">
          <h2>Study Card</h2>
          ${renderStudyCard(framework)}
        </section>

        <section class="section-block">
          <h2>Connected Lenses</h2>
          ${related.length ? `<div class="connection-grid">${related.map(renderConnectionCard).join("")}</div>` : `<div class="empty-state">No course overlap in the current data.</div>`}
        </section>

        <section class="section-block">
          <h2>Drive</h2>
          ${renderDriveLinks(framework)}
        </section>
      </aside>
    </div>
  </article>`;
}

function renderAuthorsView(authors) {
  const filteredAuthors = getFilteredAuthors(authors);
  const selected = filteredAuthors.find((item) => item.name === state.selectedAuthor) || filteredAuthors[0] || authors[0];
  if (selected) {
    state.selectedAuthor = selected.name;
  }

  return `<section class="focus-view">
    ${renderBrowseHeader("Scholars", filteredAuthors.length, "Browse Scholars")}
    ${state.browseOpen ? `<section class="browse-panel" aria-label="Scholar browser">
      <div class="author-grid">
        ${filteredAuthors.length ? filteredAuthors.map((author) => renderAuthorCard(author, selected.name)).join("") : renderNoResults()}
      </div>
    </section>` : ""}
    <section class="detail-panel focus-detail">
      ${selected ? renderAuthorDetail(selected) : renderNoResults()}
    </section>
  </section>`;
}

function renderBrowseHeader(label, count, buttonLabel) {
  return `<div class="browse-header">
    <div>
      <p class="browse-kicker">${escapeHtml(label)}</p>
      <h2>${state.browseOpen ? `Choose from ${count}` : `Focused ${label.slice(0, -1)}`}</h2>
    </div>
    <button type="button" class="ghost-button browse-toggle" data-browse-toggle>
      ${state.browseOpen ? "Hide Panel" : buttonLabel}
    </button>
  </div>`;
}

function renderAuthorCard(author, selectedName) {
  const frameworkCount = author.frameworks.length;
  const mediaCount = author.resources.filter((resource) => resource.type === "video" || resource.type === "image").length;
  const statusTags = Array.from(new Set(author.statuses)).map((status) => `<span class="tag ${status}">${sourceStatus[status]}</span>`).join("");
  return `<article class="author-card ${author.name === selectedName ? "is-active" : ""}" data-route="author/${slugify(author.name)}">
    <h3 class="author-name">${escapeHtml(author.name)}</h3>
    <div class="author-meta">${frameworkCount} framework${frameworkCount === 1 ? "" : "s"} linked · ${mediaCount} media item${mediaCount === 1 ? "" : "s"}</div>
    <div class="tag-row">${statusTags}</div>
  </article>`;
}

function renderAuthorDetail(author) {
  const frameworksForAuthor = author.frameworks;
  const accent = getCourse(frameworksForAuthor[0]?.courses[0] || "org-leadership").color;

  return `<article style="--accent:${accent}">
    <div class="detail-hero">
      <div>
        <div class="tag-row">${Array.from(new Set(author.statuses)).map((status) => `<span class="tag ${status}">${sourceStatus[status]}</span>`).join("")}</div>
        <h2 class="detail-title">${escapeHtml(author.name)}</h2>
        <p class="detail-copy">${escapeHtml(makeAuthorSummary(author))}</p>
      </div>
      <aside class="hero-aside">
        <h3>Frameworks</h3>
        <p>${frameworksForAuthor.map((framework) => framework.title).join(", ")}</p>
      </aside>
    </div>

    <div class="section-grid">
      <div class="section-stack">
        <section class="section-block">
          <h2>Linked Frameworks</h2>
          <div class="connection-grid">${frameworksForAuthor.map(renderConnectionCard).join("")}</div>
        </section>

        <section class="section-block">
          <h2>Media & Articles</h2>
          ${author.resources.length ? `<div class="resource-grid">${author.resources.map(renderResource).join("")}</div>` : `<div class="empty-state">No Drive media or article links are attached to this scholar yet.</div>`}
        </section>
      </div>

      <aside class="section-stack">
        <section class="section-block">
          <h2>Course Footprint</h2>
          ${renderAuthorNetwork(author)}
        </section>
        <section class="section-block">
          <h2>Study Card</h2>
          ${renderStudyCard(frameworksForAuthor[0])}
        </section>
      </aside>
    </div>
  </article>`;
}

function renderCompareView() {
  const first = frameworks.find((item) => item.id === state.compareA) || frameworks[0];
  const second = frameworks.find((item) => item.id === state.compareB) || frameworks[1];
  const sharedCourses = first.courses.filter((course) => second.courses.includes(course));
  const sharedScholars = first.scholars.map((item) => item.name).filter((name) => second.scholars.some((item) => item.name === name));

  return `<section class="compare-layout">
    <div class="compare-controls">
      <label>First Lens ${renderFrameworkSelect("compareA", first.id)}</label>
      <label>Second Lens ${renderFrameworkSelect("compareB", second.id)}</label>
    </div>
    <div class="compare-grid">
      ${renderCompareCard(first)}
      ${renderCompareCard(second)}
    </div>
    <section class="section-block">
      <h2>Overlap</h2>
      <div class="study-grid">
        <div class="study-card"><strong>Shared Courses</strong><p>${sharedCourses.length ? sharedCourses.map((id) => getCourse(id).short).join(", ") : "No direct course overlap."}</p></div>
        <div class="study-card"><strong>Shared Scholars</strong><p>${sharedScholars.length ? sharedScholars.join(", ") : "No shared scholar in the current data."}</p></div>
        <div class="study-card"><strong>Exam Sentence</strong><p>${escapeHtml(makeCompareSentence(first, second))}</p></div>
      </div>
    </section>
  </section>`;
}

function renderFrameworkSelect(id, selectedId) {
  return `<select id="${id}">${frameworks.map((framework) => `<option value="${framework.id}" ${framework.id === selectedId ? "selected" : ""}>${escapeHtml(framework.title)}</option>`).join("")}</select>`;
}

function renderCompareCard(framework) {
  const accent = getCourse(framework.courses[0]).color;
  return `<article class="compare-card" style="--accent:${accent}">
    <h2>${escapeHtml(framework.title)}</h2>
    <p>${escapeHtml(framework.prompt)}</p>
    <div class="tag-row">${framework.courses.map(renderCourseTag).join("")}</div>
    <div class="scholar-row">${framework.scholars.map(renderScholarTag).join("")}</div>
  </article>`;
}

function renderResource(resource) {
  if (resource.type === "video") {
    return `<article class="resource-card">
      <iframe class="media-frame" src="${resource.previewUrl}" title="${escapeHtml(resource.title)}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>
      ${renderResourceBody(resource)}
    </article>`;
  }

  if (resource.type === "image") {
    return `<figure class="resource-card">
      <iframe class="media-frame" src="${resource.previewUrl}" title="${escapeHtml(resource.title)}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>
      ${renderResourceBody(resource)}
    </figure>`;
  }

  return `<article class="resource-card">${renderResourceBody(resource)}</article>`;
}

function renderResourceBody(resource) {
  return `<figcaption class="resource-body">
    <h3>${escapeHtml(resource.title)}</h3>
    <p>${escapeHtml(resource.sourceLabel)} · ${escapeHtml(resource.fileName || "Drive file")}</p>
    <div class="resource-actions"><a href="${resource.url}" target="_blank" rel="noreferrer">Open in Drive</a></div>
  </figcaption>`;
}

function renderStudyCard(framework) {
  if (!framework) {
    return `<div class="empty-state">Select a framework to see a study card.</div>`;
  }

  const id = `answer-${framework.id}`;
  return `<div class="study-card">
    <strong>Prompt</strong>
    <p>When would ${escapeHtml(framework.title)} be the best lens for a comp exam scenario?</p>
    <button type="button" class="mini-button" data-reveal="${id}">Reveal</button>
    <p id="${id}" class="answer">${escapeHtml(framework.examMove)}</p>
  </div>`;
}

function renderCourseMatrix(framework) {
  return `<table class="course-matrix">
    <thead><tr><th>Course</th><th>Use in This Site</th></tr></thead>
    <tbody>
      ${courses.map((course) => `<tr>
        <td><span class="tag course" style="--course-color:${course.color}">${course.code} · ${escapeHtml(course.short)}</span></td>
        <td>${framework.courses.includes(course.id) ? `<span class="mark" style="--course-color:${course.color}">X</span>` : ""}</td>
      </tr>`).join("")}
    </tbody>
  </table>`;
}

function renderAuthorNetwork(author) {
  const counts = new Map(courses.map((course) => [course.id, 0]));
  author.frameworks.forEach((framework) => {
    framework.courses.forEach((course) => counts.set(course, (counts.get(course) || 0) + 1));
  });
  const max = Math.max(...Array.from(counts.values()), 1);

  return `<div class="network-strip">
    ${courses.filter((course) => counts.get(course.id)).map((course) => {
      const count = counts.get(course.id);
      const width = Math.max(18, Math.round((count / max) * 100));
      return `<div class="network-row">
        <div class="network-label">${course.code}</div>
        <div class="network-bar" aria-label="${course.short}: ${count}">
          <div class="network-fill" style="--course-color:${course.color}; width:${width}%"></div>
        </div>
      </div>`;
    }).join("")}
  </div>`;
}

function renderConnectionCard(framework) {
  const accent = getCourse(framework.courses[0]).color;
  return `<article class="connection-card" style="--accent:${accent}" data-route="framework/${framework.id}">
    <h3>${escapeHtml(framework.title)}</h3>
    <p>${escapeHtml(shorten(framework.examMove, 132))}</p>
  </article>`;
}

function renderDriveLinks(framework) {
  const links = [];
  if (framework.folderUrl) {
    links.push(`<a class="text-link" href="${framework.folderUrl}" target="_blank" rel="noreferrer">Open scholar folder</a>`);
  }
  links.push(`<a class="text-link" href="https://docs.google.com/spreadsheets/d/1wn_BWuq4_fWelGVZYV4xpXP4AA3zP_qwmGgM4q7Rehk/edit?usp=drivesdk" target="_blank" rel="noreferrer">Open curriculum map</a>`);
  return `<div class="study-card"><strong>Source Links</strong><p>${links.join("<br>")}</p></div>`;
}

function renderCourseTag(courseId) {
  const course = getCourse(courseId);
  return `<span class="tag course" style="--course-color:${course.color}">${course.short}</span>`;
}

function renderScholarTag(item) {
  const label = sourceStatus[item.status] || "Scholar";
  return `<span class="tag ${item.status}" data-route="author/${slugify(item.name)}">${escapeHtml(item.name)} · ${label}</span>`;
}

function renderEmptyResources(framework) {
  const hasFolder = Boolean(framework.folderUrl);
  return `<div class="empty-state">
    No Drive media or article links are attached to this framework yet.${hasFolder ? ` <a class="text-link" href="${framework.folderUrl}" target="_blank" rel="noreferrer">Open its Drive folder</a>` : ""}
  </div>`;
}

function renderNoResults() {
  return `<div class="empty-state">No matches for the current search and filter.</div>`;
}

function getAuthors() {
  const map = new Map();
  frameworks.forEach((framework) => {
    framework.scholars.forEach((item) => {
      if (!map.has(item.name)) {
        map.set(item.name, {
          name: item.name,
          statuses: new Set(),
          frameworks: [],
          resources: []
        });
      }
      const author = map.get(item.name);
      author.statuses.add(item.status);
      if (!author.frameworks.some((existing) => existing.id === framework.id)) {
        author.frameworks.push(framework);
      }
    });
  });

  resources.forEach((resource) => {
    resource.scholars.forEach((name) => {
      if (!map.has(name)) {
        map.set(name, {
          name,
          statuses: new Set(),
          frameworks: [],
          resources: []
        });
      }
      const author = map.get(name);
      author.statuses.add("drive-video");
      author.resources.push(resource);
      resource.frameworkIds
        .map((id) => frameworks.find((framework) => framework.id === id))
        .filter(Boolean)
        .forEach((framework) => {
          if (!author.frameworks.some((existing) => existing.id === framework.id)) {
            author.frameworks.push(framework);
          }
        });
    });
  });

  return Array.from(map.values())
    .map((author) => ({ ...author, statuses: Array.from(author.statuses) }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

function getFilteredAuthors(authors) {
  const query = normalize(state.query);
  return authors.filter((author) => {
    const courseMatch = state.course === "all" || author.frameworks.some((framework) => framework.courses.includes(state.course));
    const text = normalize([
      author.name,
      author.frameworks.map((framework) => framework.displayTitle).join(" "),
      author.frameworks.map((framework) => framework.prompt).join(" ")
    ].join(" "));
    return courseMatch && (!query || text.includes(query));
  });
}

function getResourcesForFramework(frameworkId) {
  return resources.filter((resource) => resource.frameworkIds.includes(frameworkId));
}

function getRelatedFrameworks(framework) {
  const courseSet = new Set(framework.courses);
  return frameworks
    .filter((item) => item.id !== framework.id && item.courses.some((course) => courseSet.has(course)))
    .slice(0, 6);
}

function getCourse(id) {
  return courses.find((course) => course.id === id) || courses[0];
}

function getTerms(prompt) {
  return prompt
    .split(",")
    .map((term) => term.trim().replace(/\.$/, ""))
    .filter(Boolean)
    .slice(0, 8);
}

function makeTermPrompt(term, frameworkTitle) {
  return `Connect this term to ${frameworkTitle} in one sentence.`;
}

function makeAuthorSummary(author) {
  const frameworkTitles = author.frameworks.map((framework) => framework.title).join(", ");
  const courseNames = Array.from(new Set(author.frameworks.flatMap((framework) => framework.courses))).map((id) => getCourse(id).short).join(", ");
  if (!frameworkTitles) {
    return `${author.name} has media attached but no framework link yet.`;
  }
  return `${author.name} is linked here to ${frameworkTitles}. Course footprint: ${courseNames}.`;
}

function makeCompareSentence(first, second) {
  return `${first.title} helps explain ${first.examMove.toLowerCase()} ${second.title} adds another lens: ${second.examMove.toLowerCase()}`;
}

function shorten(text, length) {
  if (text.length <= length) {
    return text;
  }
  return `${text.slice(0, length - 1).trim()}...`;
}

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function slugify(value) {
  return normalize(value).replace(/\s+/g, "-");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function readFavorites() {
  try {
    return JSON.parse(localStorage.getItem("edl-study-favorites") || "[]");
  } catch {
    return [];
  }
}

function toggleFavorite(id) {
  const set = new Set(state.favorites);
  if (set.has(id)) {
    set.delete(id);
  } else {
    set.add(id);
  }
  state.favorites = Array.from(set);
  localStorage.setItem("edl-study-favorites", JSON.stringify(state.favorites));
}

init();
