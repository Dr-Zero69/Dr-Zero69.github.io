/* Site content. Edit this file to change what the site says.
   Items with  todo: true  render with a dashed outline and a TBD tag
   until the real detail is filled in. */
window.SITE = {
  meta: {
    name: "ANURODH JHA",
    index: "PROFILE — INDEX Nº 001",
    place: "GREENSBORO, NC — 36.07° N & 79.79° W",
    tagline: "Environmental Epidemiology · Machine Learning · Geospatial Analysis",
    affiliation: "PhD Candidate, Data Science · North Carolina A&T State University",
    rotating: [
      "Predicting residential soil metals, and reporting honestly when they will not be predicted.",
      "PFAS mixtures and a liver enzyme that NHANES had never measured before 2021.",
      "Small-area stroke prevalence from soil, housing, roads and demographics.",
      "Teaching language models to read a urinary biomonitoring panel against a reference set."
    ],
    currently: "CURRENTLY ▸ dissertation on pollutant distribution, exposure risk and health outcomes · May 2027",
    github: "Dr-Zero69",
    links: [
      { label: "GITHUB", href: "https://github.com/Dr-Zero69" },
      { label: "LINKEDIN", href: "https://www.linkedin.com/in/anurodh-jha-690105145/" },
      { label: "NC A&T", href: "https://www.ncat.edu/" },
      { label: "NHANES", href: "https://www.cdc.gov/nchs/nhanes/" },
      { label: "CDC", href: "https://www.cdc.gov/" },
      { label: "RESEARCHGATE", href: "https://www.researchgate.net/profile/Anurodh-Jha-2" },
      { label: "GOOGLE SCHOLAR", href: "https://scholar.google.com/citations?user=ks33bDwAAAAJ" },
      { label: "RESUME", href: "Anurodh_Jha_resume.pdf" },
      { label: "EMAIL", href: "mailto:anurodhjha01@gmail.com" }
    ]
  },

  whoami: {
    lines: [
      "PhD candidate, North Carolina A&T State University, Greensboro, NC. Environmental Health & Disease Lab.",
      "I work where environmental measurements, biomonitoring data and predictive models meet, and I care whether a model survives honest validation: blocked, nested, weighted, uncertain."
    ],
    facts: [
      { k: "FOCUS", v: "Exposure science · Mixture epidemiology · Spatial ML · Agentic AI · LLMs · RAG" },
      { k: "DATA", v: "Soil metals · Serum PFAS · Urinary biomonitoring · CDC 500 Cities · Census & TIGER" },
      { k: "STATUS", v: "Prelims submitted · three papers published, November 2026 · open to collaboration", accent: true },
      { k: "RESUME", v: "Anurodh_Jha_resume.pdf · PDF, updated November 2026", href: "Anurodh_Jha_resume.pdf" }
    ]
  },

  education: [
    { years: "2024 — 2027 (exp.)", degree: "PhD, Data Science", place: "North Carolina A&T State University · Greensboro, NC",
      note: "Environmental Health & Disease Lab. Dissertation on pollutant distribution, exposure risk and health outcomes. Preliminary exams submitted 2026. Expected May 2027." },
    { years: "2022 — 2024", degree: "MS, Technology Management", place: "North Carolina A&T State University · Greensboro, NC",
      note: "Research assistant on firebrand detection and trajectory prediction (OpenCV, Kalman filtering). Completed May 2024." },
    { years: "— 2019", degree: "Bachelor's, Fire Engineering", place: "National Fire Service College · Nagpur, India",
      note: "Completed May 2019." }
  ],

  experience: [
    { years: "Aug 2024 — present", role: "Research Assistant, PhD", place: "Environmental Health & Disease Lab · North Carolina A&T State University · Greensboro, NC",
      bullets: [
        "Published three first-author, peer-reviewed papers in 2026 (Environments, Toxics, IJERPH) on residential soil metals, PFAS mixtures and small-area stroke prevalence; now building an NHANES-based reference set (2011–2018) to score how language models interpret urinary biomonitoring panels.",
        "Built and benchmarked 10 multi-output machine learning models (Extra Trees, Random Forest, neural-network ensembles) to predict 5 soil metals at 475 residential sites from 27 predictors; a 30-realization validation framework (10 random, 20 spatially blocked partitions) showed random splits overstated lead accuracy (R² 0.59 vs 0.02; AUC 0.87 vs 0.56 at the EPA 100 mg/kg screening level) and exposed a 1.8× lead overprediction when the model was transferred to a second city.",
        "Audited and rebuilt the end-to-end geospatial pipeline (ArcGIS Pro, Python): census-tract matching reassigned 102 of 475 samples, missing predictors were reconstructed from public records, and seed handling was fixed so every result reproduces.",
        "Modeled city-wide stroke prevalence by linking CDC 500 Cities tract-level outcomes to soil, built-environment and census predictors from 475 georeferenced sites across 36 tracts; nested leave-one-tract-out comparison of 7 regression models and a matched 11-algorithm benchmark selected tuned Extra Trees (pooled R² = 0.574) and showed that a point-level split reporting R² = 0.750 fell to −0.244 once each tract's locations were held out together.",
        "Led a mixture analysis of serum PFAS and butyrylcholinesterase in 2,142 US adults (NHANES 2021–2023): survey-weighted quantile g-computation and single-PFAS regression as primary analyses, with exploratory WQS over 100 repeated holdouts and BKMR run as 78 parallel MCMC chains on a computing cluster (195,000 posterior draws per model) with R-hat and effective-sample-size diagnostics reported in full."
      ] },
    { years: "Jun — Aug 2026", role: "Data Science Intern", place: "LexisNexis · Raleigh, NC",
      bullets: [
        "Engineered an observability workflow for an LLM-powered agentic AI system (Python, Flask BFF, Google ADK), surfacing tool calls, outputs and error status from backend agent events in the frontend.",
        "Replaced manual terminal-log inspection with a UI that lets developers trace agent execution, diagnose tool failures and verify instruction adherence.",
        "Worked within an 8-member data science team on the architecture behind Lexis+ AI and agent-based applications; presented the team\u2019s work to 15–20 senior developers and leaders across the US, Mexico, Canada and the UK, earning an Above Expectations rating."
      ] },
    { years: "Sep 2022 — May 2024", role: "Research Assistant, Master\u2019s", place: "North Carolina A&T State University · Greensboro, NC",
      bullets: [
        "Engineered a computer vision pipeline (OpenCV, Kalman filter) for real-time detection, tracking and trajectory prediction of firebrands, cutting trajectory error from 79% to 15.7%.",
        "Characterised firebrand physical properties and error sources, producing standardised preprocessing steps for reproducible predictive workflows.",
        "Presented findings at ASEE and NFPA national conferences."
      ] },
    { years: "Jul 2019 — Jul 2022", role: "Fire Officer, Aircraft Rescue and Firefighting", place: "Bangalore International Airport · Bangalore, India",
      bullets: [
        "Applied risk analysis to incident datasets to optimise training schedules and built dashboards for leadership decision-making.",
        "Analysed incident and response-time data in Python, identified delay drivers and implemented interventions that cut response times by 10%.",
        "Built a cost-benefit model for fire suppression system replacement, saving $20,000 annually; supervised and trained a 20-member ARFF team per shift."
      ] }
  ],

  areas: [
    { title: "EXPOSURE SCIENCE", text: "Where pollutants are, how much, and who is near them: residential soil metals, serum PFAS, urinary biomonitoring." },
    { title: "MIXTURE EPIDEMIOLOGY", text: "Joint effects of correlated exposures in complex survey data, with design-based inference and honest sensitivity analyses." },
    { title: "SPATIAL MACHINE LEARNING", text: "Tree ensembles and penalised models under spatially blocked and nested validation, kriging, Moran's I, SHAP." },
    { title: "AGENTIC AI · LLMS · RAG", text: "Reference sets and evaluation pipelines so language models interpreting health data can be scored against truth." }
  ],

  publications: [
    { n: "01", title: "Soil metals → small-area stroke prevalence",
      full: "Exploratory Geospatial Machine-Learning Prediction of Model-Based Small-Area Stroke Prevalence Using Soil, Demographic, and Built-Environment Predictors",
      authors: "Jha A, Obeng-Gyasi E", journal: "International Journal of Environmental Research and Public Health", cite: "2026, 23(12), 1442", doi: "10.3390/ijerph23121442",
      q: "Can household soil metals, soil properties, housing, roads and demographics predict modeled stroke prevalence by census tract?",
      how: "Extra Trees, Random Forest, XGBoost and Ridge under nested leave-one-tract-out validation; point-level R² of 0.750 fell to −0.244 once tracts were held out together; honest about 36 tracts.",
      tags: "PYTHON · SCIKIT-LEARN · SHAP · ARCGIS PRO · KRIGING · MORAN'S I", status: "PUBLISHED" },
    { n: "02", title: "PFAS mixtures × butyrylcholinesterase",
      full: "Per- and Polyfluoroalkyl Substances and Circulating Butyrylcholinesterase in U.S. Adults: A Cross-Sectional Mixture Analysis of NHANES 2021–2023",
      authors: "Jha A, Obeng-Gyasi E", journal: "Toxics", cite: "2026, 14(12), 1031", doi: "10.3390/toxics14121031",
      q: "Serum PFAS and circulating BChE in U.S. adults, using the NHANES 2021–2023 cycle that measured the enzyme for the first time.",
      how: "Survey-weighted quantile g-computation and single-PFAS models as primary analyses; WQS and BKMR as exploratory checks.",
      tags: "R · SURVEY · QGCOMP · GWQS · BKMR", status: "PUBLISHED" },
    { n: "03", title: "Element-specific predictability of residential soil metals",
      full: "Covariate-Based Prediction of Residential Soil Metals Does Not Survive Spatially Blocked Validation: A Multi-Output Machine Learning Proof-of-Concept in a Medium-Sized U.S. City",
      authors: "Jha A, Obeng-Gyasi E", journal: "Environments", cite: "2026, 13(12), 650", doi: "10.3390/environments13120650",
      q: "Multi-output machine learning for Pb, Cd, Zn, Se and Cu from covariates alone, tested with spatial blocking and an external city.",
      how: "Shows which elements carry covariate signal and which do not, and why random CV overstates all of them.",
      tags: "PYTHON · RANDOM FOREST · SPATIAL CV · GEOPANDAS", status: "PUBLISHED" },
    { n: "04", title: "Language models × urinary biomonitoring",
      q: "An NHANES-based reference set so that LLMs interpreting urinary biomonitoring results can be scored against truth.",
      how: "Phase 0 complete: analyte and cycle selection, detection audit, joint cohort. Phase 1: weighted percentiles.",
      tags: "NHANES 2011–2018 · PYTHON · DESIGN-BASED ESTIMATION · LLM EVALUATION", status: "IN PROGRESS" }
  ],

  projects: [
    { n: "05", title: "Valorant win-rate prediction",
      l1: "Player performance statistics (K/D, kills, deaths, assists, maps, agents) as predictors of win rate.",
      l2: "Feature engineering and model comparison in a notebook, because epidemiologists also play games.",
      tags: "JUPYTER · PYTHON · SCIKIT-LEARN", repo: "Dr-Zero69/Valorant-Win-Rate-Prediction" },
    { n: "06", title: "Firebrand trajectory predictor",
      l1: "Predicting where wind-borne embers land, an input to wildfire spread and structure-ignition risk.",
      l2: "Physics-informed features with a learned trajectory model.",
      tags: "PYTHON · SIMULATION", repo: "Dr-Zero69/Firebrand-Trajectory-Predictor" },
    { n: "07", title: "Battery heating and heater signal",
      l1: "Thermal behaviour of a battery pack and the control signal that keeps it in its operating window.",
      l2: "Signal processing and modelling of heater response.",
      tags: "PYTHON", repo: "Dr-Zero69/Battery-heating-and-heater-signal" }
  ],

  stack: [
    { k: "LANGUAGES", v: "Python (NumPy, pandas, scikit-learn, PyTorch, OpenCV) · R · SQL · PowerShell · C#" },
    { k: "MODELLING", v: "scikit-learn · Random Forest / Extra Trees · Ridge · SHAP · nested & spatial CV" },
    { k: "MIXTURES", v: "survey · qgcomp · gWQS · bkmr · design-based inference, domain analysis, FDR control" },
    { k: "GEOSPATIAL", v: "ArcGIS Pro · geopandas · ordinary kriging · Moran's I · spatial folds · TIGER/Line" },
    { k: "DATA", v: "NHANES · CDC PLACES / 500 Cities · Census & ACS · county GIS · XRF soil campaigns" },
    { k: "WRITING", v: "Word & Zotero automation (lxml, CSL) · reproducible, script-verified manuscripts" },
    { k: "AI", v: "Agentic AI workflows · LLM evaluation · RAG pipelines · Google ADK · agent observability · Claude API & Code · Azure AI" },
    { k: "TOOLING", v: "Jupyter · Git · VS Code · Linux · Flask · Tableau · Excel" }
  ],

  timeline: [
    { year: "2022", text: "Joined GitHub. First notebooks." },
    { year: "2024", text: "Firebrand trajectory predictor · Azure AI Vision labs · first spatial models." },
    { year: "2025", text: "Battery heater-signal modelling · Valorant win-rate prediction · soil metal analyses begin." },
    { year: "2026", text: "Three papers published: Toxics, IJERPH, Environments · prelims · LLM Phase 0.", now: true },
    { year: "2027", text: "Phase 1 reference percentiles · full dissertation draft · defense · graduation (May)." }
  ],

  hobbies: [
    { title: "FITNESS", text: "Gym most mornings and long runs when the weather allows. It keeps the rest of the week in order." },
    { title: "COOKING", text: "I like trying my hand at different cuisines. My specials are chole bhature and pav bhaji, and friends have learned to show up hungry." },
    { title: "MUSIC · WRITING", text: "Music on most of the day, and creative writing in the evenings when there is a quiet hour to spare." },
    { title: "GAMES", text: "Rocket League for the quick sessions. Souls and roguelike games for the long ones: Bloodborne, Dead Cells and whatever is punishing me this month." },
    { title: "VOLUNTEERING", text: "Event coordination at the NC Folk Festival and STEM career talks for the NC A&T Summer Youth Program." },
    { title: "ADVENTURE", text: "Kayaking, hiking and motorcycling. Any excuse to be outside and a little further from the desk." }
  ],

  footer: {
    status: "STATUS — RESEARCH, COOK, WORKOUT AND WORK ON MY 1000 HOBBIES :D",
    quote: "\"If the held-out error is good, check the folds.\" — Dr. Zero",
    right: "Greensboro, NC   ·   © 2026"
  }
};
