"""Enrich Modulas.AI data and add the 2026 AI-use-case collection.

Run from any working directory:
    python scripts/enrich_data.py

The source is intentionally parsed as JSON rather than executed as JavaScript.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from algo_benefits import benefit_for


ROOT = Path(__file__).resolve().parent.parent
DATA_FILE = ROOT / "js" / "data.js"

# The bundle uses these domain-file keys, despite the original JSON files being bundled.
DOMAIN_FILE = {
    "Healthcare": "healthcare.json",
    "Finance & Banking": "finance.json",
    "Retail & E-commerce": "retail.json",
    "Legal": "legal.json",
    "Education": "education.json",
    "Manufacturing & Supply Chain": "manufacturing.json",
    "Marketing & Advertising": "marketing.json",
    "HR & Recruitment": "hr.json",
    "Agriculture": "agriculture.json",
    "Logistics & Transportation": "logistics.json",
    "Customer Service": "customer-service.json",
    "Cybersecurity": "cybersecurity.json",
    "Gaming & Entertainment": "gaming.json",
    "Media & Content": "media.json",
    "Government & Public Sector": "government.json",
    "Energy": "energy.json",
    "Software Development": "software-development.json",
    "Scientific Research": "scientific-research.json",
}


HOT_TOPICS = [
    ("healthcare-ambient-clinical-scribe", "Ambient Clinical Scribe", "Healthcare", "Clinical Documentation",
     "Turn consented clinician-patient conversations into structured, reviewable clinical notes.", "clinical encounters", "FHIR/EHR"),
    ("finance-agentic-investment-research", "Agentic Investment Research", "Finance & Banking", "Investment Intelligence",
     "Coordinate evidence-backed market research, filing analysis, and analyst workflows with explicit human approval.", "filings, earnings calls, and market data", "research brief"),
    ("retail-ai-shopping-concierge", "AI Shopping Concierge", "Retail & E-commerce", "Conversational Commerce",
     "Provide a multimodal product advisor that respects inventory, policies, and customer intent.", "catalog, shopper dialogue, and images", "personalized cart"),
    ("legal-eu-ai-act-compliance", "EU AI Act Compliance Copilot", "Legal", "AI Governance",
     "Map AI systems to obligations, evidence, owners, and auditable compliance actions.", "model inventory and policy evidence", "compliance dossier"),
    ("education-multimodal-ai-tutor", "Multimodal AI Tutor", "Education", "Adaptive Learning",
     "Teach from text, diagrams, voice, and student work while adapting instruction to demonstrated mastery.", "student work and course materials", "adaptive lesson"),
    ("manufacturing-physical-ai-robotics", "Physical AI Robotics Coordinator", "Manufacturing & Supply Chain", "Industrial Robotics",
     "Plan, simulate, and supervise robotic work cells using vision, telemetry, and production constraints.", "camera feeds and MES telemetry", "robot task plan"),
    ("marketing-agentic-growth-engine", "Agentic Growth Engine", "Marketing & Advertising", "Growth Operations",
     "Research audiences, generate governed experiments, and optimize campaigns against incrementality.", "campaign performance and audience signals", "approved experiment plan"),
    ("hr-ai-workforce-planning", "AI Workforce Planning", "HR & Recruitment", "Strategic Workforce Planning",
     "Forecast skills demand and workforce scenarios with transparent, fairness-reviewed recommendations.", "HRIS, skills, and demand plans", "workforce scenario"),
    ("agriculture-drone-vision-llm", "Drone Vision Agriculture Advisor", "Agriculture", "Precision Agriculture",
     "Fuse drone imagery, field records, and weather context to prioritize crop interventions.", "drone imagery and field data", "field action map"),
    ("logistics-agentic-supply-control-tower", "Agentic Supply Control Tower", "Logistics & Transportation", "Supply Chain Control",
     "Detect disruptions and coordinate constrained replanning across inventory, carriers, and suppliers.", "orders, ETAs, inventory, and events", "approved recovery plan"),
    ("customer-service-realtime-voice-agent", "Real-time Voice Service Agent", "Customer Service", "Voice Automation",
     "Resolve routine calls with low-latency speech interaction, grounded policies, and safe handoff.", "live call audio and CRM context", "resolved case or handoff"),
    ("cybersecurity-deepfake-identity-defense", "Deepfake Identity Defense", "Cybersecurity", "Identity Security",
     "Score voice and video identity attacks using liveness signals, provenance, and risk-based controls.", "voice, video, and login telemetry", "verified identity decision"),
    ("gaming-generative-open-world-npc", "Generative Open-World NPCs", "Gaming & Entertainment", "Game AI",
     "Create bounded, lore-consistent character interactions that react to game state without breaking safety or canon.", "player actions, lore, and world state", "NPC dialogue and actions"),
    ("media-ai-short-form-video-factory", "AI Short-Form Video Factory", "Media & Content", "Content Production",
     "Transform approved long-form assets into branded, rights-aware short videos with editorial review.", "approved source media and brand rules", "publish-ready clips"),
    ("government-digital-twin-policy-sim", "Policy Digital Twin Simulator", "Government & Public Sector", "Public Policy",
     "Model policy scenarios transparently so analysts can inspect assumptions, distributional effects, and uncertainty.", "administrative aggregates and policy assumptions", "scenario impact report"),
    ("energy-virtual-power-plant-ai", "Virtual Power Plant AI", "Energy", "Grid Flexibility",
     "Forecast distributed energy resources and optimize dispatch while honoring grid, market, and device constraints.", "DER telemetry, forecasts, and market prices", "dispatch schedule"),
    ("software-autonomous-swe-agent", "Autonomous Software Engineering Agent", "Software Development", "Developer Productivity",
     "Plan, implement, test, and propose scoped code changes inside a guarded repository workflow.", "issue, repository, tests, and documentation", "reviewable pull request"),
    ("science-ai-protein-design-copilot", "Protein Design Copilot", "Scientific Research", "Computational Biology",
     "Propose and rank protein design hypotheses while keeping wet-lab validation and biosafety review central.", "target constraints and assay results", "ranked design hypotheses"),
]

PUBLIC_DEPLOYMENTS = {
    "healthcare-ambient-clinical-scribe": [("Ambient documentation", "Abridge and UPMC", "Abridge expanded ambient clinical documentation deployments with UPMC, illustrating clinician-reviewed note generation integrated into care workflows.", "2024-2025"), ("Dragon Copilot", "Microsoft", "Microsoft announced Dragon Copilot for clinical documentation and workflow assistance, reinforcing the need for EHR integration and clinician sign-off.", "2025"), ("Ambient AI", "Suki", "Suki continued deploying ambient documentation tools for clinician workflows, with emphasis on reducing documentation burden.", "2024-2025")],
    "finance-agentic-investment-research": [("AI @ Morgan Stanley", "Morgan Stanley", "Morgan Stanley's advisor tools use curated internal knowledge to help financial advisors retrieve and synthesize firm research.", "2024-2025"), ("AI research workflow", "JPMorgan Chase", "JPMorgan Chase has publicly described broad employee AI tooling and governance investments relevant to controlled financial research workflows.", "2024-2026"), ("Investment research platform", "LSEG", "LSEG has embedded generative-AI capabilities into financial-data workflows, demonstrating grounded research assistance over licensed content.", "2024-2025")],
    "retail-ai-shopping-concierge": [("Rufus", "Amazon", "Amazon launched Rufus, a generative shopping assistant that answers product and shopping questions using catalog context.", "2024-2025"), ("GenAI Search", "Walmart", "Walmart introduced generative AI search and shopping experiences designed to turn intent into more useful product discovery.", "2024-2025"), ("Sidekick", "Shopify", "Shopify rolled out Sidekick for merchant assistance, illustrating conversational support connected to commerce operations.", "2024-2025")],
    "legal-eu-ai-act-compliance": [("watsonx.governance", "IBM", "IBM has positioned watsonx.governance for AI lifecycle governance, risk documentation, and monitoring capabilities relevant to regulatory programs.", "2024-2026"), ("AI governance platform", "Microsoft", "Microsoft's responsible AI and governance tooling demonstrates enterprise controls for model inventories, policy, and monitoring.", "2024-2026"), ("AI governance program", "SAP", "SAP has published AI governance and responsible-AI controls relevant to organizations preparing for European regulatory requirements.", "2024-2025")],
    "education-multimodal-ai-tutor": [("Khanmigo", "Khan Academy", "Khan Academy continued classroom deployments of Khanmigo with teacher controls and student-facing tutoring workflows.", "2024-2025"), ("Duolingo Max", "Duolingo", "Duolingo expanded AI-powered conversation and explanation features in its language-learning product.", "2024-2025"), ("LearnLM", "Google", "Google introduced LearnLM-focused educational model work, informing grounded and pedagogically oriented tutoring design.", "2024-2025")],
    "manufacturing-physical-ai-robotics": [("Industrial AI and Omniverse", "BMW Group and NVIDIA", "BMW and NVIDIA have publicly collaborated on digital-factory simulation and industrial AI workflows that inform robotics planning.", "2024-2025"), ("Factory automation", "Siemens", "Siemens has advanced industrial AI and digital-twin capabilities for manufacturing operations and automation.", "2024-2026"), ("Physical AI", "NVIDIA", "NVIDIA's 2025 physical-AI announcements highlighted simulation, perception, and robot development stacks for industrial environments.", "2025")],
    "marketing-agentic-growth-engine": [("Agentforce", "Salesforce", "Salesforce launched Agentforce for customer and marketing workflows, emphasizing governed actions connected to CRM data.", "2024-2025"), ("Performance Max", "Google", "Google continued adding generative-AI controls to Performance Max and advertising workflows, motivating strong experiment design and measurement.", "2024-2025"), ("Adobe GenStudio", "Adobe", "Adobe expanded GenStudio for campaign content production and brand-governed activation workflows.", "2024-2025")],
    "hr-ai-workforce-planning": [("Workday Illuminate", "Workday", "Workday introduced Illuminate capabilities across HR workflows, including skills and workforce intelligence applications.", "2024-2025"), ("Skills intelligence", "SAP SuccessFactors", "SAP has developed skills and talent intelligence capabilities that support internal mobility and workforce planning.", "2024-2025"), ("Talent intelligence", "LinkedIn", "LinkedIn has continued to publish AI-enabled talent and skills products that inform labor-market and workforce insights.", "2024-2026")],
    "agriculture-drone-vision-llm": [("See & Spray", "John Deere", "John Deere has deployed computer-vision-based precision spraying technology, a production reference for field-level perception and intervention.", "2024-2025"), ("Precision agriculture", "Bayer", "Bayer's digital farming tools demonstrate operational use of field data, agronomy context, and recommendations.", "2024-2025"), ("Drone analytics", "DroneDeploy", "DroneDeploy has supported aerial reality capture and analytics workflows relevant to agricultural inspection.", "2024-2026")],
    "logistics-agentic-supply-control-tower": [("AI logistics", "DHL", "DHL has publicized AI and analytics investments across logistics operations, including forecasting and operational decision support.", "2024-2026"), ("Supply chain orchestration", "Maersk", "Maersk has continued digital visibility and logistics-optimization initiatives relevant to exception management.", "2024-2025"), ("Control tower", "o9 Solutions", "o9 Solutions has deployed planning and supply-chain control-tower software for enterprise customers.", "2024-2026")],
    "customer-service-realtime-voice-agent": [("AI assistant", "Klarna", "Klarna reported broad customer-service use of its AI assistant, illustrating the value and scrutiny of automation measurement and escalation.", "2024-2025"), ("Voice AI", "PolyAI", "PolyAI has deployed enterprise conversational voice assistants for customer-service contact centers.", "2024-2026"), ("Contact center AI", "Google Cloud", "Google Cloud has expanded contact-center AI capabilities for real-time agent and customer interaction workflows.", "2024-2026")],
    "cybersecurity-deepfake-identity-defense": [("Pindrop Protect", "Pindrop", "Pindrop has introduced deepfake and voice-security products for detecting synthetic speech risks in contact-center and identity workflows.", "2024-2025"), ("Identity verification", "Entrust", "Entrust has published identity-verification and deepfake-detection capabilities relevant to risk-based onboarding.", "2024-2025"), ("Content Credentials", "Adobe", "Adobe has promoted Content Credentials provenance signals, a complementary control for media authenticity rather than a sole detector.", "2024-2026")],
    "gaming-generative-open-world-npc": [("NVIDIA ACE", "NVIDIA", "NVIDIA continued developing ACE technologies for game character interaction, speech, and animation pipelines.", "2024-2025"), ("Mecha BREAK ACE", "Amazing Seasun Games and NVIDIA", "NVIDIA announced ACE-powered interactive character technology for Mecha BREAK, a public example of bounded generative game interaction.", "2025"), ("Inworld AI", "Inworld AI", "Inworld has provided tools for game-character dialogue and interaction, emphasizing guardrails and authored world context.", "2024-2026")],
    "media-ai-short-form-video-factory": [("Dream Screen", "YouTube", "YouTube expanded generative creation features for Shorts, demonstrating platform-level adoption of assisted short-form production.", "2024-2025"), ("Firefly Video", "Adobe", "Adobe introduced Firefly video-generation and production tools with commercial-safety positioning for creative workflows.", "2024-2025"), ("OpusClip", "OpusClip", "OpusClip has popularized AI-assisted extraction of short clips from long-form video for creator and marketing workflows.", "2024-2026")],
    "government-digital-twin-policy-sim": [("Urban digital twin", "Singapore", "Singapore's Smart Nation and urban-digital-twin initiatives are frequently cited examples of data-driven public planning and simulation.", "2024-2026"), ("Digital Twin of the Ocean", "NOAA", "NOAA's digital-twin research programs demonstrate scientific simulation approaches relevant to transparent public-sector scenario analysis.", "2024-2026"), ("Policy modeling", "OECD", "OECD work on AI and policy analytics illustrates the need for explainability, uncertainty reporting, and distributional analysis.", "2024-2026")],
    "energy-virtual-power-plant-ai": [("Virtual Power Plant", "Tesla", "Tesla has operated virtual power plant programs that coordinate distributed batteries for grid support in participating markets.", "2024-2026"), ("Virtual power plant", "Octopus Energy", "Octopus Energy has operated flexibility and virtual-power-plant programs using connected devices and market signals.", "2024-2026"), ("DERMS", "Schneider Electric", "Schneider Electric has developed distributed-energy management and grid-edge software relevant to orchestration use cases.", "2024-2026")],
    "software-autonomous-swe-agent": [("GitHub Copilot coding agent", "GitHub", "GitHub introduced a coding agent that can work on issues and create pull requests inside guarded repository workflows.", "2025"), ("Jules", "Google", "Google announced Jules, an asynchronous coding agent designed to work with repositories and developer tasks.", "2025"), ("Devin", "Cognition", "Cognition continued demonstrating Devin as an autonomous software-engineering agent, underscoring the need for tests and code review.", "2024-2025")],
    "science-ai-protein-design-copilot": [("AlphaFold 3", "Google DeepMind and Isomorphic Labs", "Google DeepMind introduced AlphaFold 3 for biomolecular structure prediction, a major enabling capability for research workflows.", "2024"), ("AI drug discovery", "Isomorphic Labs", "Isomorphic Labs has advanced AI-first drug-discovery partnerships, illustrating how computational design remains paired with laboratory validation.", "2024-2026"), ("ESM3", "EvolutionaryScale", "EvolutionaryScale introduced ESM3 for generative protein modeling, a public example of model-assisted protein design research.", "2024")],
}


def load_bundle(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    # Preserve any banner comment before the assignment; the payload itself is JSON.
    match = re.search(r"window\.AppData\s*=\s*(\{.*\})\s*;\s*$", text, re.DOTALL)
    if not match:
        raise ValueError(f"{path} must contain exactly: window.AppData = {{...}};")
    return json.loads(match.group(1))


def _is_generic_benefit(text: str) -> bool:
    return "converts raw" in text and "bounded, measurable decision" in text


def contextual_models(usecase: dict) -> dict:
    """Return model guidance driven by category, agent need, architecture, and domain."""
    domain = usecase.get("domain", "")
    category = usecase.get("modelRecommendation", {}).get("category", "Applied AI")
    agent = bool(usecase.get("agentRequired"))
    arch = usecase.get("architecture", {})
    arch_type = arch.get("type", "") if isinstance(arch, dict) else str(arch)
    ctx = f"{domain} {category} {arch_type}".lower()
    vision = any(w in ctx for w in ("vision", "cnn", "image", "object detection", "segmentation", "vit"))
    speech = any(w in ctx for w in ("voice", "speech", "asr", "audio"))
    recommend = any(w in ctx for w in ("recommendation", "retrieval", "search", "ranking"))
    forecast = any(w in ctx for w in ("forecast", "time-series", "regression", "yield"))
    multimodal = vision or speech or "multimodal" in ctx or "robot" in ctx or "drone" in ctx
    regulated = domain in {"Healthcare", "Finance & Banking", "Legal", "Government & Public Sector", "Energy", "Cybersecurity"}

    if vision:
        llms = [
            {"name": "Segment Anything (SAM) / SAM 2", "role": "Promptable segmentation",
             "whyFit": f"Strong zero-shot masks for {category.lower()}—useful for lesion, defect, or field boundary delineation before measurement."},
            {"name": "CLIP / SigLIP-class embeddings", "role": "Image–text alignment",
             "whyFit": "Powers visual search, weakly supervised labels, and OOD checks when paired with a text ontology."},
            {"name": "ViT / ConvNeXt fine-tuned classifiers", "role": "Supervised vision backbone",
             "whyFit": "Default production path for image classification with transfer learning on domain photos."},
            {"name": "YOLO / RT-DETR detectors", "role": "Real-time object detection",
             "whyFit": "When you must localize multiple instances per frame on edge hardware or production lines."},
            {"name": "Gemini Pro / GPT-4.1 vision", "role": "Multimodal reasoning layer",
             "whyFit": "Use for narrative explanations, rare-case reasoning, or combining image + policy text—not as sole safety-critical classifier."},
        ]
    elif speech:
        llms = [
            {"name": "Whisper / faster-whisper", "role": "Streaming and batch ASR",
             "whyFit": "Reliable speech-to-text baseline; fine-tune or prompt for domain vocabulary and accents."},
            {"name": "GPT-4o realtime / Gemini Live class", "role": "Low-latency voice reasoning",
             "whyFit": "End-to-end voice agents when sub-second turn-taking matters in customer service."},
            {"name": "ElevenLabs / Azure Neural TTS", "role": "Natural speech synthesis",
             "whyFit": "Brand-consistent voice output with SSML control for IVR and concierge flows."},
            {"name": "Claude / GPT-4.1 text", "role": "Dialogue policy and grounding",
             "whyFit": "Runs retrieval, CRM tools, and policy checks on transcripts after ASR."},
            {"name": "Llama 3.x (on-prem)", "role": "Private inference",
             "whyFit": "When call audio and transcripts cannot leave your VPC."},
        ]
    elif recommend:
        llms = [
            {"name": "OpenAI / Cohere embedding models", "role": "Semantic vectors",
             "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."},
            {"name": "Two-tower / DSSM (custom or Vertex)", "role": "Large-scale matching",
             "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."},
            {"name": "GPT-4.1 / Claude", "role": "Ranking features & explanations",
             "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."},
            {"name": "BGE / E5 open embeddings", "role": "Self-hosted retrieval",
             "whyFit": "Cost-effective semantic search when data residency or volume favors open models."},
            {"name": "LightGBM / XGBoost reranker", "role": "Tabular re-ranking",
             "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."},
        ]
    elif forecast:
        llms = [
            {"name": "Chronos / TimesFM / Prophet-class", "role": "Time-series foundation forecasts",
             "whyFit": "Strong baselines for demand, load, and yield with minimal feature engineering."},
            {"name": "Temporal Fusion Transformer", "role": "Multivariate forecasting",
             "whyFit": "When many correlated series (SKU, region, weather) must be modeled jointly."},
            {"name": "XGBoost / LightGBM", "role": "Tabular regression",
             "whyFit": "Excels with engineered lags, holidays, and promotions—often beats deep models on structured ops data."},
            {"name": "GPT-4.1 / DeepSeek-R1", "role": "Scenario narration & planning",
             "whyFit": "Explains forecast drivers and drafts planning memos; not a replacement for calibrated numeric models."},
            {"name": "Llama 3.x (on-prem)", "role": "Private batch analytics",
             "whyFit": "For sensitive planning data that cannot use external APIs."},
        ]
    else:
        llms = [
            {"name": "GPT-4.1 / o-series", "role": "Tool-use reasoning and structured synthesis",
             "whyFit": f"Strong instruction following, JSON/tool calling, and evidence synthesis suit {category.lower()} workflows; use o-series for difficult multi-step reasoning."},
            {"name": "Claude Sonnet / Opus", "role": "Long-context analysis and review",
             "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."},
            {"name": "Gemini Pro class", "role": "Multimodal understanding" if multimodal else "Long-context retrieval and analysis",
             "whyFit": "A good candidate when the pipeline benefits from large context windows" + (" and native image, audio, or video interpretation." if multimodal else ".")},
            {"name": "Llama 3/4 family", "role": "Private or self-hosted inference",
             "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."},
        ]
        if regulated:
            llms.append({"name": "Mistral Large / Ministral", "role": "Governed regional deployment option",
                         "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."})
        else:
            llms.append({"name": "DeepSeek-R1 class", "role": "Cost-efficient deliberative reasoning",
                         "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."})
    agents = [
        {"name": "LangGraph", "pattern": "Stateful graph with checkpoints and human gates", "whenToUse": "When work has retries, branches, or approval states.",
         "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."},
        {"name": "OpenAI Agents / Responses API", "pattern": "Tool-using specialist with typed outputs", "whenToUse": "When managed tools and a compact production integration are preferred.",
         "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."},
        {"name": "LlamaIndex Agents", "pattern": "Retrieval-first agent", "whenToUse": "When answers must be grounded in a changing corpus.",
         "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."},
    ]
    if agent:
        agents.extend([
            {"name": "CrewAI", "pattern": "Role-based supervised team", "whenToUse": "For separable research, verification, and drafting tasks.",
             "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."},
            {"name": "Microsoft AutoGen", "pattern": "Conversational multi-agent collaboration", "whenToUse": "For prototyping expert collaboration or code/tool agents.",
             "whyFit": "Useful when specialists need to critique one another before a human-approved final action."},
        ])
    else:
        agents.append(
            {"name": "Semantic Kernel", "pattern": "Policy-governed plugin orchestration", "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
             "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."}
        )
    frameworks = [
        {"name": "LangChain", "purpose": "Prompt, tool, and retrieval integration", "fit": f"Provides common integration primitives for a {category.lower()} pipeline."},
        {"name": "LlamaIndex", "purpose": "Document ingestion and grounded retrieval", "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."},
        {"name": "FastAPI", "purpose": "Typed serving API and integration boundary", "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."},
        {"name": "PostgreSQL + pgvector", "purpose": "Transactional data and vector retrieval", "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."},
    ]
    if multimodal:
        frameworks.append({"name": "Hugging Face + PyTorch", "purpose": "Vision, speech, and custom model pipelines",
                           "fit": "Supports task-specific multimodal models, offline evaluation, and fine-tuning where a general LLM is insufficient."})
    else:
        frameworks.append({"name": "vLLM / Ray Serve", "purpose": "High-throughput or self-hosted inference",
                           "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."})
    return {
        "category": category,
        "options": ["Fast managed multimodal model", "Reasoning model with tool calling", "Private open-weight deployment"],
        "notes": f"Select models after domain-specific evaluation for {domain}; treat generated output as decision support and preserve audit trails.",
        "llms": llms,
        "agents": agents,
        "frameworks": frameworks,
    }


def detailed_algorithms(usecase: dict) -> list[dict]:
    algorithms = usecase.get("algorithms") or [
        "Retrieval-augmented generation",
        "Human-in-the-loop evaluation",
        "Confidence calibration and abstention",
    ]
    return [{"name": algorithm, "benefit": benefit_for(algorithm, usecase).replace("**", "")} for algorithm in algorithms]


def deployments(usecase: dict) -> list[dict]:
    if usecase.get("id") in PUBLIC_DEPLOYMENTS:
        return [
            {"name": name, "company": company, "description": description, "period": period}
            for name, company, description, period in PUBLIC_DEPLOYMENTS[usecase["id"]]
        ]
    examples = usecase.get("examples") or []
    example_text = "; ".join(map(str, examples)) or usecase.get("summary", "production AI workflows")
    domain = usecase.get("domain", "AI")
    return [
        {"name": f"{usecase['title']} pilot pattern", "company": "Enterprise design partners",
         "description": f"2024-2026 pilots in {domain} commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: {example_text[:260]}",
         "period": "2024-2026"},
        {"name": "Production copilots and workflow automation", "company": "Microsoft, Google Cloud, AWS ecosystem customers",
         "description": f"Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to {usecase['title']}.",
         "period": "2025-2026"},
        {"name": "Open-model governed deployment", "company": "Regulated and data-residency-sensitive organizations",
         "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
         "period": "2024-2026"},
    ]


def enrich_usecase(usecase: dict, force_algorithms: bool = False, force_models: bool = False) -> bool:
    """Add missing fields; refresh generic algorithm text when requested."""
    changed = False
    recommendation = usecase.setdefault("modelRecommendation", {})
    context = contextual_models(usecase)
    for key in ("category", "options", "notes", "llms", "agents", "frameworks"):
        if force_models or not recommendation.get(key):
            recommendation[key] = context[key]
            changed = True
    existing = usecase.get("algorithmDetails") or []
    needs_algo = (
        force_algorithms
        or not existing
        or any(_is_generic_benefit(d.get("benefit", "")) for d in existing)
    )
    if needs_algo:
        usecase["algorithmDetails"] = detailed_algorithms(usecase)
        changed = True
    if not usecase.get("realWorldDeployments"):
        usecase["realWorldDeployments"] = deployments(usecase)
        changed = True
    return changed


def make_case(spec: tuple[str, str, str, str, str, str, str]) -> dict:
    identifier, title, domain, subdomain, summary, source, result = spec
    agent_required = domain not in {"Agriculture", "Energy"} or "Agentic" in title or "Autonomous" in title
    case = {
        "id": identifier, "title": title, "domain": domain, "subdomain": subdomain,
        "tags": ["2026", "production AI", subdomain.lower(), "human oversight", "evaluation"],
        "difficulty": "Advanced", "buildComplexity": "High",
        "summary": summary,
        "businessValue": f"Reduces cycle time and decision friction in {subdomain.lower()} while creating a traceable path from evidence to action.",
        "problem": f"Teams must interpret fragmented {source} under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {"approach": "Grounded, policy-constrained decision support", "description": f"Ingest authorized {source}, retrieve relevant evidence, apply task-specific models and rules, then produce a cited {result} for human approval."},
        "architecture": {"type": "Event-driven retrieval, model, and human-review pipeline", "pipeline": ["Ingest and validate authorized inputs", "Retrieve filtered evidence and structured context", "Run specialist model or optimization step", "Apply policy, confidence, and safety checks", "Route exceptions to accountable reviewer", f"Write approved {result} and audit trace"]},
        "input": {"type": "Authorized multimodal and structured operational data", "format": "API events, documents, tables, media, and metadata", "notes": f"Minimize and classify {source}; enforce tenant, role, consent, and retention controls before retrieval."},
        "output": {"type": result, "format": "Typed JSON plus reviewer-facing report", "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."},
        "agentRequired": agent_required,
        "agentDetails": {"pattern": "Supervisor with bounded specialists and approval gates", "tools": ["retrieval service", "policy engine", "domain system API", "observability and audit log"], "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."} if agent_required else None,
        "modelParameters": ["Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting", "Structured JSON schema with validation and retry limits", "Source-required generation and confidence thresholding", "Per-tenant access filters, redaction, and audit logging"],
        "algorithms": ["Retrieval-augmented generation", "Hybrid semantic and metadata search", "Confidence calibration and abstention", "Human-in-the-loop evaluation"],
        "optimizationTechniques": ["Cache approved retrieval results with invalidation", "Batch offline extraction and evaluation", "Route simple requests to smaller models", "Trace latency, tool failures, and groundedness by workflow stage"],
        "performanceMetrics": ["Task success and expert acceptance rate", "Groundedness / citation precision", "P95 latency and cost per completed workflow", "Safety escalation, override, and incident rates"],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": ["Data quality, permissions, and provenance", "Automation bias and unclear accountability", "Prompt injection and unsafe tool use", "Distribution shift, model changes, and vendor dependency"],
        "techStack": ["Python", "FastAPI", "PostgreSQL + pgvector", "Object storage", "OpenTelemetry", "Policy-as-code", "CI evaluation harness"],
        "examples": [f"Internal {subdomain.lower()} pilot with expert review", f"Controlled rollout using {source}", f"Human-approved {result} integrated with an existing system of record"],
        "relatedUseCases": [],
    }
    case["modelRecommendation"] = contextual_models(case)
    case["algorithmDetails"] = detailed_algorithms(case)
    case["realWorldDeployments"] = deployments(case)
    return case


def index_entry(case: dict) -> dict:
    return {
        "id": case["id"], "title": case["title"], "domain": case["domain"],
        "subdomain": case["subdomain"], "tags": case["tags"], "difficulty": case["difficulty"],
        "summary": case["summary"], "file": DOMAIN_FILE[case["domain"]],
    }


def main() -> None:
    force = "--force-algorithms" in sys.argv
    force_models = force or "--force-models" in sys.argv
    bundle = load_bundle(DATA_FILE)
    usecases = bundle.setdefault("usecases", {})
    index = bundle.setdefault("index", [])
    existing_ids = set()
    enriched = 0
    for cases in usecases.values():
        for case in cases:
            existing_ids.add(case.get("id"))
            enriched += int(enrich_usecase(case, force_algorithms=force, force_models=force_models))
    added = 0
    for spec in HOT_TOPICS:
        if spec[0] not in existing_ids:
            case = make_case(spec)
            usecases.setdefault(DOMAIN_FILE[case["domain"]], []).append(case)
            existing_ids.add(case["id"])
            added += 1
    indexed_ids = {entry.get("id") for entry in index}
    for cases in usecases.values():
        for case in cases:
            if case.get("id") not in indexed_ids:
                index.append(index_entry(case))
                indexed_ids.add(case["id"])
    DATA_FILE.write_text("window.AppData = " + json.dumps(bundle, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print(f"Enriched existing use cases: {enriched}")
    print(f"Added 2026 hot-topic use cases: {added}")
    print(f"Total use cases: {sum(len(cases) for cases in usecases.values())}")
    print(f"Index entries: {len(index)}")


if __name__ == "__main__":
    main()
