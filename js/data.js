window.AppData = {
  "domains": [
    {
      "id": "healthcare",
      "name": "Healthcare",
      "description": "Clinical decision support, imaging, documentation, and patient care.",
      "icon": "heart-pulse",
      "color": "#0d9488",
      "file": "healthcare.json"
    },
    {
      "id": "finance",
      "name": "Finance & Banking",
      "description": "Fraud detection, credit risk, advisory, and transaction intelligence.",
      "icon": "landmark",
      "color": "#2563eb",
      "file": "finance.json"
    },
    {
      "id": "retail",
      "name": "Retail & E-commerce",
      "description": "Personalization, demand forecasting, visual search, and merchandising.",
      "icon": "shopping-bag",
      "color": "#db2777",
      "file": "retail.json"
    },
    {
      "id": "legal",
      "name": "Legal",
      "description": "Contract analysis, research, compliance, and document review.",
      "icon": "scale",
      "color": "#7c3aed",
      "file": "legal.json"
    },
    {
      "id": "education",
      "name": "Education",
      "description": "Tutoring, assessment, adaptive learning, and content generation.",
      "icon": "graduation-cap",
      "color": "#ea580c",
      "file": "education.json"
    },
    {
      "id": "manufacturing",
      "name": "Manufacturing & Supply Chain",
      "description": "Predictive maintenance, quality inspection, and planning.",
      "icon": "factory",
      "color": "#64748b",
      "file": "manufacturing.json"
    },
    {
      "id": "marketing",
      "name": "Marketing & Advertising",
      "description": "Content generation, audience targeting, and campaign optimization.",
      "icon": "megaphone",
      "color": "#e11d48",
      "file": "marketing.json"
    },
    {
      "id": "hr",
      "name": "HR & Recruitment",
      "description": "Resume screening, interview assistance, and workforce analytics.",
      "icon": "users",
      "color": "#0891b2",
      "file": "hr.json"
    },
    {
      "id": "agriculture",
      "name": "Agriculture",
      "description": "Crop monitoring, yield prediction, and precision farming.",
      "icon": "sprout",
      "color": "#16a34a",
      "file": "agriculture.json"
    },
    {
      "id": "logistics",
      "name": "Logistics & Transportation",
      "description": "Route optimization, ETA prediction, and fleet intelligence.",
      "icon": "truck",
      "color": "#ca8a04",
      "file": "logistics.json"
    },
    {
      "id": "customer-service",
      "name": "Customer Service",
      "description": "Chatbots, ticket routing, sentiment analysis, and agent assist.",
      "icon": "headphones",
      "color": "#4f46e5",
      "file": "customer-service.json"
    },
    {
      "id": "cybersecurity",
      "name": "Cybersecurity",
      "description": "Threat detection, phishing defense, and anomaly monitoring.",
      "icon": "shield",
      "color": "#dc2626",
      "file": "cybersecurity.json"
    },
    {
      "id": "gaming",
      "name": "Gaming & Entertainment",
      "description": "NPC behavior, content generation, matchmaking, and moderation.",
      "icon": "gamepad-2",
      "color": "#9333ea",
      "file": "gaming.json"
    },
    {
      "id": "media",
      "name": "Media & Content",
      "description": "Summarization, recommendation, tagging, and creative generation.",
      "icon": "clapperboard",
      "color": "#c026d3",
      "file": "media.json"
    },
    {
      "id": "government",
      "name": "Government & Public Sector",
      "description": "Citizen services, document processing, and policy analysis.",
      "icon": "building-2",
      "color": "#1d4ed8",
      "file": "government.json"
    },
    {
      "id": "real-estate",
      "name": "Real Estate",
      "description": "Valuation, listing copy, lead scoring, and property search.",
      "icon": "home",
      "color": "#0f766e",
      "file": "real-estate.json"
    },
    {
      "id": "energy",
      "name": "Energy",
      "description": "Load forecasting, grid optimization, and anomaly detection.",
      "icon": "zap",
      "color": "#f59e0b",
      "file": "energy.json"
    },
    {
      "id": "insurance",
      "name": "Insurance",
      "description": "Claims automation, underwriting, and fraud detection.",
      "icon": "umbrella",
      "color": "#0284c7",
      "file": "insurance.json"
    },
    {
      "id": "software-dev",
      "name": "Software Development",
      "description": "Code assistance, review, testing, and documentation.",
      "icon": "code-2",
      "color": "#334155",
      "file": "software-dev.json"
    },
    {
      "id": "scientific-research",
      "name": "Scientific Research",
      "description": "Literature mining, hypothesis support, and experiment analysis.",
      "icon": "flask-conical",
      "color": "#5b21b6",
      "file": "scientific-research.json"
    }
  ],
  "index": [
    {
      "id": "healthcare-diagnostic-imaging-assist",
      "title": "AI-Assisted Diagnostic Imaging Analysis",
      "domain": "Healthcare",
      "domainId": "healthcare",
      "subdomain": "Medical Imaging",
      "tags": [
        "computer vision",
        "classification",
        "high-stakes",
        "regulated"
      ],
      "difficulty": "Advanced",
      "summary": "Assist radiologists by flagging anomalies in X-rays, MRIs, and CT scans for prioritized review.",
      "inputType": "Image",
      "outputType": "Classification + Heatmap",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "healthcare.json"
    },
    {
      "id": "healthcare-clinical-notes-summarization",
      "title": "Clinical Notes Summarization",
      "domain": "Healthcare",
      "domainId": "healthcare",
      "subdomain": "Clinical Documentation",
      "tags": [
        "NLP",
        "summarization",
        "RAG",
        "HIPAA"
      ],
      "difficulty": "Intermediate",
      "summary": "Condense lengthy clinical notes into concise, clinician-ready summaries with citations.",
      "inputType": "Text",
      "outputType": "Generated text",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "healthcare.json"
    },
    {
      "id": "healthcare-patient-triage-chatbot",
      "title": "Patient Symptom Triage Chatbot",
      "domain": "Healthcare",
      "domainId": "healthcare",
      "subdomain": "Patient Engagement",
      "tags": [
        "conversational AI",
        "agents",
        "triage",
        "safety"
      ],
      "difficulty": "Advanced",
      "summary": "Guide patients through symptom questions and route to self-care, telehealth, or urgent care.",
      "inputType": "Text",
      "outputType": "Classification + Generated text",
      "agentRequired": true,
      "buildComplexity": "High",
      "file": "healthcare.json"
    },
    {
      "id": "healthcare-drug-interaction-checker",
      "title": "Drug Interaction & Medication Safety Checker",
      "domain": "Healthcare",
      "domainId": "healthcare",
      "subdomain": "Pharmacy / Clinical Decision Support",
      "tags": [
        "knowledge graph",
        "NLP",
        "safety",
        "structured data"
      ],
      "difficulty": "Intermediate",
      "summary": "Detect dangerous drug–drug and drug–condition interactions from medication lists and notes.",
      "inputType": "Text / Tabular",
      "outputType": "Structured JSON",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "healthcare.json"
    },
    {
      "id": "finance-fraud-detection",
      "title": "Real-Time Transaction Fraud Detection",
      "domain": "Finance & Banking",
      "domainId": "finance",
      "subdomain": "Risk & Fraud",
      "tags": [
        "classical ML",
        "anomaly detection",
        "real-time",
        "tabular"
      ],
      "difficulty": "Advanced",
      "summary": "Score payment transactions in milliseconds to block or challenge likely fraud.",
      "inputType": "Tabular / Events",
      "outputType": "Classification score",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "finance.json"
    },
    {
      "id": "finance-credit-risk-scoring",
      "title": "Credit Risk Scoring & Underwriting Assist",
      "domain": "Finance & Banking",
      "domainId": "finance",
      "subdomain": "Lending",
      "tags": [
        "tabular ML",
        "explainability",
        "regulated"
      ],
      "difficulty": "Advanced",
      "summary": "Predict default risk and generate underwriting rationales for loan decisions.",
      "inputType": "Tabular",
      "outputType": "Score + explanation",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "finance.json"
    },
    {
      "id": "finance-document-extraction",
      "title": "Financial Document Data Extraction",
      "domain": "Finance & Banking",
      "domainId": "finance",
      "subdomain": "Operations / KYC",
      "tags": [
        "OCR",
        "document AI",
        "structured extraction"
      ],
      "difficulty": "Intermediate",
      "summary": "Extract fields from invoices, bank statements, and KYC documents into structured records.",
      "inputType": "Image / Document",
      "outputType": "Structured JSON",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "finance.json"
    },
    {
      "id": "finance-chatbot-advisory",
      "title": "Personal Finance Advisory Chatbot",
      "domain": "Finance & Banking",
      "domainId": "finance",
      "subdomain": "Wealth / Retail Banking",
      "tags": [
        "RAG",
        "agents",
        "conversational AI"
      ],
      "difficulty": "Intermediate",
      "summary": "Answer product and personal-finance questions grounded in bank policies and customer accounts.",
      "inputType": "Text",
      "outputType": "Generated text",
      "agentRequired": true,
      "buildComplexity": "Medium",
      "file": "finance.json"
    },
    {
      "id": "retail-product-recommendations",
      "title": "Personalized Product Recommendations",
      "domain": "Retail & E-commerce",
      "domainId": "retail",
      "subdomain": "Merchandising",
      "tags": [
        "recommendations",
        "embeddings",
        "personalization"
      ],
      "difficulty": "Intermediate",
      "summary": "Rank products for each shopper using behavior, catalog embeddings, and business rules.",
      "inputType": "Tabular / Behavioral events",
      "outputType": "Ranked list",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "retail.json"
    },
    {
      "id": "retail-visual-search",
      "title": "Visual Product Search",
      "domain": "Retail & E-commerce",
      "domainId": "retail",
      "subdomain": "Discovery",
      "tags": [
        "computer vision",
        "embeddings",
        "search"
      ],
      "difficulty": "Intermediate",
      "summary": "Let shoppers upload a photo and find visually similar products in the catalog.",
      "inputType": "Image",
      "outputType": "Ranked product list",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "retail.json"
    },
    {
      "id": "retail-demand-forecasting",
      "title": "Demand Forecasting for Inventory",
      "domain": "Retail & E-commerce",
      "domainId": "retail",
      "subdomain": "Supply Planning",
      "tags": [
        "time-series",
        "forecasting",
        "tabular"
      ],
      "difficulty": "Advanced",
      "summary": "Forecast SKU-level demand to optimize inventory, promotions, and replenishment.",
      "inputType": "Tabular / Time-series",
      "outputType": "Forecast series",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "retail.json"
    },
    {
      "id": "retail-customer-review-insights",
      "title": "Customer Review Insight Mining",
      "domain": "Retail & E-commerce",
      "domainId": "retail",
      "subdomain": "Voice of Customer",
      "tags": [
        "NLP",
        "sentiment",
        "topic modeling"
      ],
      "difficulty": "Beginner",
      "summary": "Mine product reviews for themes, sentiment, and actionable product issues.",
      "inputType": "Text",
      "outputType": "Structured insights",
      "agentRequired": false,
      "buildComplexity": "Low",
      "file": "retail.json"
    },
    {
      "id": "legal-contract-analysis",
      "title": "Contract Clause Analysis & Risk Flagging",
      "domain": "Legal",
      "domainId": "legal",
      "subdomain": "Contract Lifecycle",
      "tags": [
        "NLP",
        "RAG",
        "document AI",
        "high-stakes"
      ],
      "difficulty": "Advanced",
      "summary": "Extract key clauses, compare to playbooks, and flag risky deviations in contracts.",
      "inputType": "Document / Text",
      "outputType": "Structured JSON + annotations",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "legal.json"
    },
    {
      "id": "legal-research-assistant",
      "title": "Legal Research Assistant",
      "domain": "Legal",
      "domainId": "legal",
      "subdomain": "Research",
      "tags": [
        "RAG",
        "agents",
        "citation"
      ],
      "difficulty": "Intermediate",
      "summary": "Answer legal research questions with cited statutes, cases, and secondary sources.",
      "inputType": "Text",
      "outputType": "Generated text",
      "agentRequired": true,
      "buildComplexity": "Medium",
      "file": "legal.json"
    },
    {
      "id": "legal-compliance-monitoring",
      "title": "Regulatory Compliance Monitoring",
      "domain": "Legal",
      "domainId": "legal",
      "subdomain": "Compliance",
      "tags": [
        "NLP",
        "monitoring",
        "RAG",
        "agents"
      ],
      "difficulty": "Advanced",
      "summary": "Monitor regulatory updates and map them to internal policies and controls.",
      "inputType": "Text",
      "outputType": "Structured alerts",
      "agentRequired": true,
      "buildComplexity": "High",
      "file": "legal.json"
    },
    {
      "id": "education-adaptive-tutor",
      "title": "Adaptive AI Tutoring System",
      "domain": "Education",
      "domainId": "education",
      "subdomain": "Personalized Learning",
      "tags": [
        "agents",
        "RAG",
        "education",
        "dialogue"
      ],
      "difficulty": "Advanced",
      "summary": "Personalize tutoring dialogues that adapt difficulty and explain concepts with worked examples.",
      "inputType": "Text / Multimodal",
      "outputType": "Generated text + mastery JSON",
      "agentRequired": true,
      "buildComplexity": "High",
      "file": "education.json"
    },
    {
      "id": "education-essay-feedback",
      "title": "Automated Essay Feedback",
      "domain": "Education",
      "domainId": "education",
      "subdomain": "Assessment",
      "tags": [
        "NLP",
        "generation",
        "education"
      ],
      "difficulty": "Intermediate",
      "summary": "Provide rubric-aligned feedback on student writing with actionable revision suggestions.",
      "inputType": "Text",
      "outputType": "Structured feedback",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "education.json"
    },
    {
      "id": "education-content-generator",
      "title": "Curriculum & Lesson Content Generator",
      "domain": "Education",
      "domainId": "education",
      "subdomain": "Content Authoring",
      "tags": [
        "generation",
        "RAG",
        "education"
      ],
      "difficulty": "Beginner",
      "summary": "Generate lesson outlines, quizzes, and worksheets aligned to learning standards.",
      "inputType": "Text",
      "outputType": "Generated text",
      "agentRequired": false,
      "buildComplexity": "Low",
      "file": "education.json"
    },
    {
      "id": "education-plagiarism-detection",
      "title": "Plagiarism & AI-Writing Detection Assist",
      "domain": "Education",
      "domainId": "education",
      "subdomain": "Academic Integrity",
      "tags": [
        "NLP",
        "classification",
        "embeddings"
      ],
      "difficulty": "Intermediate",
      "summary": "Flag potentially plagiarized or AI-generated submissions for instructor review.",
      "inputType": "Text",
      "outputType": "Classification + evidence",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "education.json"
    },
    {
      "id": "manufacturing-predictive-maintenance",
      "title": "Predictive Maintenance",
      "domain": "Manufacturing & Supply Chain",
      "domainId": "manufacturing",
      "subdomain": "Asset Reliability",
      "tags": [
        "IoT",
        "time-series",
        "anomaly detection"
      ],
      "difficulty": "Advanced",
      "summary": "Predict equipment failures early from sensor streams, maintenance history, and operating context.",
      "inputType": "Time-series / IoT",
      "outputType": "Risk forecast",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "manufacturing.json"
    },
    {
      "id": "manufacturing-quality-inspection",
      "title": "Vision Quality Inspection",
      "domain": "Manufacturing & Supply Chain",
      "domainId": "manufacturing",
      "subdomain": "Quality Assurance",
      "tags": [
        "computer vision",
        "defect detection",
        "edge AI"
      ],
      "difficulty": "Advanced",
      "summary": "Inspect products and assemblies for defects using images from production-line cameras.",
      "inputType": "Image",
      "outputType": "Inspection result",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "manufacturing.json"
    },
    {
      "id": "manufacturing-demand-planning",
      "title": "Manufacturing Demand Planning",
      "domain": "Manufacturing & Supply Chain",
      "domainId": "manufacturing",
      "subdomain": "Production Planning",
      "tags": [
        "forecasting",
        "S&OP",
        "inventory"
      ],
      "difficulty": "Advanced",
      "summary": "Forecast demand by product and region to align production, procurement, and capacity plans.",
      "inputType": "Time-series / Tabular",
      "outputType": "Forecast plan",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "manufacturing.json"
    },
    {
      "id": "marketing-content-generation",
      "title": "Marketing Content Generation",
      "domain": "Marketing & Advertising",
      "domainId": "marketing",
      "subdomain": "Content Operations",
      "tags": [
        "LLM",
        "copywriting",
        "brand safety"
      ],
      "difficulty": "Intermediate",
      "summary": "Draft channel-specific campaign copy, briefs, and creative variants under brand controls.",
      "inputType": "Text / Structured brief",
      "outputType": "Generated content",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "marketing.json"
    },
    {
      "id": "marketing-audience-targeting",
      "title": "Audience Targeting and Propensity Modeling",
      "domain": "Marketing & Advertising",
      "domainId": "marketing",
      "subdomain": "Audience Strategy",
      "tags": [
        "propensity modeling",
        "segmentation",
        "privacy"
      ],
      "difficulty": "Advanced",
      "summary": "Select eligible audiences and rank customers by propensity for a campaign objective.",
      "inputType": "Tabular / Behavioral events",
      "outputType": "Audience scores",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "marketing.json"
    },
    {
      "id": "marketing-sentiment-listening",
      "title": "Social Sentiment Listening",
      "domain": "Marketing & Advertising",
      "domainId": "marketing",
      "subdomain": "Brand Intelligence",
      "tags": [
        "NLP",
        "sentiment",
        "topic modeling"
      ],
      "difficulty": "Intermediate",
      "summary": "Monitor public conversation for brand sentiment, topics, and emerging reputation risks.",
      "inputType": "Text",
      "outputType": "Insight feed",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "marketing.json"
    },
    {
      "id": "hr-resume-screening",
      "title": "Resume Screening Assist",
      "domain": "HR & Recruitment",
      "domainId": "hr",
      "subdomain": "Talent Acquisition",
      "tags": [
        "document AI",
        "matching",
        "fairness"
      ],
      "difficulty": "Intermediate",
      "summary": "Extract job-relevant qualifications and rank applications for recruiter review.",
      "inputType": "Document / Text",
      "outputType": "Recruiter assist",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "hr.json"
    },
    {
      "id": "hr-interview-assistant",
      "title": "Interview Preparation Assistant",
      "domain": "HR & Recruitment",
      "domainId": "hr",
      "subdomain": "Talent Acquisition",
      "tags": [
        "LLM",
        "interviews",
        "structured hiring"
      ],
      "difficulty": "Beginner",
      "summary": "Help interviewers create structured, role-relevant questions and scorecard prompts.",
      "inputType": "Text",
      "outputType": "Interview kit",
      "agentRequired": false,
      "buildComplexity": "Low",
      "file": "hr.json"
    },
    {
      "id": "hr-attrition-prediction",
      "title": "Workforce Attrition Risk Analysis",
      "domain": "HR & Recruitment",
      "domainId": "hr",
      "subdomain": "People Analytics",
      "tags": [
        "tabular ML",
        "retention",
        "privacy"
      ],
      "difficulty": "Advanced",
      "summary": "Identify workforce-level retention risks and drivers for HR-led intervention planning.",
      "inputType": "Tabular / HRIS",
      "outputType": "Risk insights",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "hr.json"
    },
    {
      "id": "agriculture-crop-disease-detection",
      "title": "Crop Disease Detection",
      "domain": "Agriculture",
      "domainId": "agriculture",
      "subdomain": "Precision Agriculture",
      "tags": [
        "computer vision",
        "plant health",
        "mobile"
      ],
      "difficulty": "Intermediate",
      "summary": "Identify likely crop diseases and nutrient-stress symptoms from field and leaf imagery.",
      "inputType": "Image + metadata",
      "outputType": "Diagnosis assist",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "agriculture.json"
    },
    {
      "id": "agriculture-yield-prediction",
      "title": "Crop Yield Prediction",
      "domain": "Agriculture",
      "domainId": "agriculture",
      "subdomain": "Farm Analytics",
      "tags": [
        "forecasting",
        "remote sensing",
        "geospatial"
      ],
      "difficulty": "Advanced",
      "summary": "Forecast field-level yield using historical production, weather, soil, and satellite observations.",
      "inputType": "Geospatial / Time-series",
      "outputType": "Yield forecast",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "agriculture.json"
    },
    {
      "id": "logistics-route-optimization",
      "title": "Vehicle Route Optimization",
      "domain": "Logistics & Transportation",
      "domainId": "logistics",
      "subdomain": "Last-Mile Operations",
      "tags": [
        "operations research",
        "routing",
        "optimization"
      ],
      "difficulty": "Advanced",
      "summary": "Build feasible, cost-efficient delivery routes under capacity, time-window, and driver constraints.",
      "inputType": "Geospatial / Tabular",
      "outputType": "Route plan",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "logistics.json"
    },
    {
      "id": "logistics-eta-prediction",
      "title": "Shipment ETA Prediction",
      "domain": "Logistics & Transportation",
      "domainId": "logistics",
      "subdomain": "Transportation Visibility",
      "tags": [
        "time-series",
        "geospatial",
        "regression"
      ],
      "difficulty": "Intermediate",
      "summary": "Predict arrival times for shipments using live location, route, carrier, and disruption signals.",
      "inputType": "Event stream / Geospatial",
      "outputType": "ETA forecast",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "logistics.json"
    },
    {
      "id": "logistics-warehouse-picking",
      "title": "Warehouse Picking Optimization",
      "domain": "Logistics & Transportation",
      "domainId": "logistics",
      "subdomain": "Warehouse Operations",
      "tags": [
        "optimization",
        "computer vision",
        "slotting"
      ],
      "difficulty": "Advanced",
      "summary": "Optimize pick paths, batch orders, and optionally verify picks with vision or scanners.",
      "inputType": "Tabular / Graph",
      "outputType": "Pick plan",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "logistics.json"
    },
    {
      "id": "customer-service-chatbot",
      "title": "Customer Service Chatbot",
      "domain": "Customer Service",
      "domainId": "customer-service",
      "subdomain": "Self-Service Support",
      "tags": [
        "RAG",
        "agents",
        "conversational AI"
      ],
      "difficulty": "Advanced",
      "summary": "Resolve eligible customer questions using trusted knowledge and authenticated account tools.",
      "inputType": "Text / Voice transcript",
      "outputType": "Support response",
      "agentRequired": true,
      "buildComplexity": "High",
      "file": "customer-service.json"
    },
    {
      "id": "customer-service-ticket-routing",
      "title": "Support Ticket Routing",
      "domain": "Customer Service",
      "domainId": "customer-service",
      "subdomain": "Case Management",
      "tags": [
        "NLP",
        "classification",
        "workflow"
      ],
      "difficulty": "Intermediate",
      "summary": "Classify incoming cases by intent, urgency, language, and skill requirement for fast assignment.",
      "inputType": "Text / Tabular",
      "outputType": "Routing decision",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "customer-service.json"
    },
    {
      "id": "customer-service-agent-assist",
      "title": "Real-Time Agent Assist",
      "domain": "Customer Service",
      "domainId": "customer-service",
      "subdomain": "Agent Productivity",
      "tags": [
        "RAG",
        "agents",
        "summarization"
      ],
      "difficulty": "Advanced",
      "summary": "Surface grounded guidance, next-best actions, and summaries to human support agents during conversations.",
      "inputType": "Text / Speech transcript",
      "outputType": "Agent assist",
      "agentRequired": true,
      "buildComplexity": "High",
      "file": "customer-service.json"
    },
    {
      "id": "customer-service-sentiment-analysis",
      "title": "Customer Support Sentiment Analysis",
      "domain": "Customer Service",
      "domainId": "customer-service",
      "subdomain": "Quality and Insights",
      "tags": [
        "NLP",
        "sentiment",
        "QA"
      ],
      "difficulty": "Beginner",
      "summary": "Measure customer sentiment and escalation signals across support interactions.",
      "inputType": "Text / Transcript",
      "outputType": "Insights",
      "agentRequired": false,
      "buildComplexity": "Low",
      "file": "customer-service.json"
    },
    {
      "id": "cybersecurity-phishing-detection",
      "title": "Phishing Detection",
      "domain": "Cybersecurity",
      "domainId": "cybersecurity",
      "subdomain": "Email Security",
      "tags": [
        "security",
        "NLP",
        "classification"
      ],
      "difficulty": "Intermediate",
      "summary": "Detect suspicious email and messaging content, URLs, and sender patterns before users act.",
      "inputType": "Email / Text",
      "outputType": "Security verdict",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "cybersecurity.json"
    },
    {
      "id": "cybersecurity-anomaly-detection",
      "title": "Security Anomaly Detection",
      "domain": "Cybersecurity",
      "domainId": "cybersecurity",
      "subdomain": "Detection Engineering",
      "tags": [
        "SIEM",
        "anomaly detection",
        "UEBA"
      ],
      "difficulty": "Advanced",
      "summary": "Find unusual authentication, endpoint, and network behavior that may indicate compromise.",
      "inputType": "Security event stream",
      "outputType": "Security alert",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "cybersecurity.json"
    },
    {
      "id": "cybersecurity-soc-copilot",
      "title": "SOC Investigation Copilot",
      "domain": "Cybersecurity",
      "domainId": "cybersecurity",
      "subdomain": "Security Operations",
      "tags": [
        "agents",
        "RAG",
        "incident response"
      ],
      "difficulty": "Advanced",
      "summary": "Assist analysts by summarizing alerts, retrieving runbooks, and executing read-only investigation queries.",
      "inputType": "Security alert / Text",
      "outputType": "Investigation draft",
      "agentRequired": true,
      "buildComplexity": "High",
      "file": "cybersecurity.json"
    },
    {
      "id": "gaming-npc-dialogue",
      "title": "Dynamic NPC Dialogue",
      "domain": "Gaming & Entertainment",
      "domainId": "gaming",
      "subdomain": "Game AI",
      "tags": [
        "LLM",
        "agents",
        "dialogue"
      ],
      "difficulty": "Advanced",
      "summary": "Create context-aware NPC conversations constrained by game lore, character state, and gameplay safety.",
      "inputType": "Text / Game state",
      "outputType": "NPC turn",
      "agentRequired": true,
      "buildComplexity": "High",
      "file": "gaming.json"
    },
    {
      "id": "gaming-content-moderation",
      "title": "Game Content Moderation",
      "domain": "Gaming & Entertainment",
      "domainId": "gaming",
      "subdomain": "Trust and Safety",
      "tags": [
        "moderation",
        "multimodal",
        "classification"
      ],
      "difficulty": "Advanced",
      "summary": "Detect harmful text, voice, images, and user-generated content for policy-based enforcement review.",
      "inputType": "Multimodal content",
      "outputType": "Moderation decision",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "gaming.json"
    },
    {
      "id": "media-content-recommendation",
      "title": "Media Content Recommendation",
      "domain": "Media & Content",
      "domainId": "media",
      "subdomain": "Personalization",
      "tags": [
        "recommendations",
        "embeddings",
        "ranking"
      ],
      "difficulty": "Advanced",
      "summary": "Rank videos, articles, music, or podcasts for each user using behavior, content, and editorial constraints.",
      "inputType": "Behavioral / Catalog",
      "outputType": "Ranked feed",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "media.json"
    },
    {
      "id": "media-content-generation",
      "title": "Media Content Generation",
      "domain": "Media & Content",
      "domainId": "media",
      "subdomain": "Editorial Production",
      "tags": [
        "LLM",
        "generation",
        "editorial"
      ],
      "difficulty": "Intermediate",
      "summary": "Draft editorial outlines, metadata, summaries, and repurposed content from approved source material.",
      "inputType": "Text / Multimodal",
      "outputType": "Editorial draft",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "media.json"
    },
    {
      "id": "media-image-tagging",
      "title": "Media Image Tagging",
      "domain": "Media & Content",
      "domainId": "media",
      "subdomain": "Digital Asset Management",
      "tags": [
        "computer vision",
        "metadata",
        "search"
      ],
      "difficulty": "Intermediate",
      "summary": "Automatically tag media images with objects, scenes, people cues, and safety metadata for discovery workflows.",
      "inputType": "Image",
      "outputType": "Image metadata",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "media.json"
    },
    {
      "id": "government-citizen-services-bot",
      "title": "Citizen Services Assistant",
      "domain": "Government & Public Sector",
      "domainId": "government",
      "subdomain": "Digital Services",
      "tags": [
        "RAG",
        "agents",
        "accessibility"
      ],
      "difficulty": "Advanced",
      "summary": "Guide residents through eligible public-service information and form workflows using authoritative sources.",
      "inputType": "Text / Voice",
      "outputType": "Service guidance",
      "agentRequired": true,
      "buildComplexity": "High",
      "file": "government.json"
    },
    {
      "id": "government-policy-analysis",
      "title": "Policy Analysis Assistant",
      "domain": "Government & Public Sector",
      "domainId": "government",
      "subdomain": "Policy Research",
      "tags": [
        "RAG",
        "document AI",
        "analysis"
      ],
      "difficulty": "Advanced",
      "summary": "Analyze proposed policies against statutes, public comments, evidence, and prior programs for staff review.",
      "inputType": "Documents / Tabular",
      "outputType": "Policy brief",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "government.json"
    },
    {
      "id": "real-estate-valuation",
      "title": "Real Estate Valuation Estimate",
      "domain": "Real Estate",
      "domainId": "real-estate",
      "subdomain": "Property Valuation",
      "tags": [
        "regression",
        "geospatial",
        "tabular ML"
      ],
      "difficulty": "Advanced",
      "summary": "Estimate a property's market value range from comparable sales, attributes, and local market conditions.",
      "inputType": "Tabular / Geospatial",
      "outputType": "Valuation estimate",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "real-estate.json"
    },
    {
      "id": "real-estate-listing-generator",
      "title": "Real Estate Listing Generator",
      "domain": "Real Estate",
      "domainId": "real-estate",
      "subdomain": "Listing Operations",
      "tags": [
        "LLM",
        "generation",
        "compliance"
      ],
      "difficulty": "Beginner",
      "summary": "Draft property listing descriptions from verified property facts, photos, and brokerage style rules.",
      "inputType": "Structured property data / Images",
      "outputType": "Listing draft",
      "agentRequired": false,
      "buildComplexity": "Low",
      "file": "real-estate.json"
    },
    {
      "id": "energy-load-forecasting",
      "title": "Energy Load Forecasting",
      "domain": "Energy",
      "domainId": "energy",
      "subdomain": "Grid Planning",
      "tags": [
        "forecasting",
        "time-series",
        "weather"
      ],
      "difficulty": "Advanced",
      "summary": "Forecast electrical load by feeder, region, and horizon using weather, calendar, and usage signals.",
      "inputType": "Time-series / Weather",
      "outputType": "Load forecast",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "energy.json"
    },
    {
      "id": "energy-grid-anomaly",
      "title": "Grid Anomaly Detection",
      "domain": "Energy",
      "domainId": "energy",
      "subdomain": "Grid Operations",
      "tags": [
        "anomaly detection",
        "SCADA",
        "time-series"
      ],
      "difficulty": "Advanced",
      "summary": "Detect abnormal grid conditions from SCADA, AMI, and asset telemetry for operator investigation.",
      "inputType": "Industrial time-series",
      "outputType": "Operator alert",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "energy.json"
    },
    {
      "id": "insurance-claims-automation",
      "title": "Claims Intake Automation",
      "domain": "Insurance",
      "domainId": "insurance",
      "subdomain": "Claims Operations",
      "tags": [
        "document AI",
        "workflow",
        "classification"
      ],
      "difficulty": "Intermediate",
      "summary": "Extract claim information from submitted documents and route straightforward cases for adjuster review.",
      "inputType": "Documents / Images",
      "outputType": "Claim intake record",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "insurance.json"
    },
    {
      "id": "insurance-fraud-claims",
      "title": "Claims Fraud Detection",
      "domain": "Insurance",
      "domainId": "insurance",
      "subdomain": "Special Investigations",
      "tags": [
        "fraud detection",
        "graph analytics",
        "anomaly detection"
      ],
      "difficulty": "Advanced",
      "summary": "Prioritize claims for fraud investigation using claim, network, and behavioral signals.",
      "inputType": "Tabular / Graph",
      "outputType": "Investigation priority",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "insurance.json"
    },
    {
      "id": "insurance-underwriting-assist",
      "title": "Underwriting Assistant",
      "domain": "Insurance",
      "domainId": "insurance",
      "subdomain": "Underwriting",
      "tags": [
        "RAG",
        "document AI",
        "risk assessment"
      ],
      "difficulty": "Advanced",
      "summary": "Summarize submission information and surface underwriting-relevant evidence for human underwriters.",
      "inputType": "Documents / Tabular",
      "outputType": "Underwriter brief",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "insurance.json"
    },
    {
      "id": "software-code-assistant",
      "title": "Software Code Assistant",
      "domain": "Software Development",
      "domainId": "software-dev",
      "subdomain": "Developer Productivity",
      "tags": [
        "LLM",
        "agents",
        "code generation"
      ],
      "difficulty": "Advanced",
      "summary": "Assist developers with repository-aware code changes, tests, and explanations using scoped development tools.",
      "inputType": "Code / Text",
      "outputType": "Code change",
      "agentRequired": true,
      "buildComplexity": "High",
      "file": "software-dev.json"
    },
    {
      "id": "software-code-review",
      "title": "Automated Code Review Assist",
      "domain": "Software Development",
      "domainId": "software-dev",
      "subdomain": "Quality Engineering",
      "tags": [
        "LLM",
        "static analysis",
        "code review"
      ],
      "difficulty": "Intermediate",
      "summary": "Review pull-request diffs for likely bugs, maintainability issues, and missing tests with actionable evidence.",
      "inputType": "Source code / Diff",
      "outputType": "Review suggestions",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "software-dev.json"
    },
    {
      "id": "software-test-generation",
      "title": "Automated Test Generation",
      "domain": "Software Development",
      "domainId": "software-dev",
      "subdomain": "Quality Engineering",
      "tags": [
        "LLM",
        "testing",
        "program analysis"
      ],
      "difficulty": "Intermediate",
      "summary": "Generate unit and integration-test candidates from code behavior, specifications, and observed failures.",
      "inputType": "Source code / Tests",
      "outputType": "Test patch",
      "agentRequired": false,
      "buildComplexity": "Medium",
      "file": "software-dev.json"
    },
    {
      "id": "software-docs-generation",
      "title": "Software Documentation Generation",
      "domain": "Software Development",
      "domainId": "software-dev",
      "subdomain": "Documentation",
      "tags": [
        "LLM",
        "RAG",
        "documentation"
      ],
      "difficulty": "Beginner",
      "summary": "Draft API references, developer guides, changelogs, and code explanations from verified repository sources.",
      "inputType": "Code / Text",
      "outputType": "Documentation draft",
      "agentRequired": false,
      "buildComplexity": "Low",
      "file": "software-dev.json"
    },
    {
      "id": "science-literature-mining",
      "title": "Scientific Literature Mining",
      "domain": "Scientific Research",
      "domainId": "scientific-research",
      "subdomain": "Research Intelligence",
      "tags": [
        "agents",
        "RAG",
        "knowledge graphs"
      ],
      "difficulty": "Advanced",
      "summary": "Search, screen, extract, and synthesize scientific literature into traceable evidence maps for researchers.",
      "inputType": "Scientific text / Metadata",
      "outputType": "Evidence synthesis",
      "agentRequired": true,
      "buildComplexity": "High",
      "file": "scientific-research.json"
    },
    {
      "id": "science-experiment-analysis",
      "title": "Experiment Analysis Assistant",
      "domain": "Scientific Research",
      "domainId": "scientific-research",
      "subdomain": "Data Analysis",
      "tags": [
        "statistics",
        "ML",
        "scientific computing"
      ],
      "difficulty": "Advanced",
      "summary": "Assist researchers in validating datasets, selecting analyses, and producing reproducible result summaries.",
      "inputType": "Tabular / Scientific data",
      "outputType": "Analysis report",
      "agentRequired": false,
      "buildComplexity": "High",
      "file": "scientific-research.json"
    },
    {
      "id": "agriculture-drone-vision-llm",
      "title": "Drone Vision Agriculture Advisor",
      "domain": "Agriculture",
      "subdomain": "Precision Agriculture",
      "tags": [
        "2026",
        "production AI",
        "precision agriculture",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Fuse drone imagery, field records, and weather context to prioritize crop interventions.",
      "file": "agriculture.json"
    },
    {
      "id": "customer-service-realtime-voice-agent",
      "title": "Real-time Voice Service Agent",
      "domain": "Customer Service",
      "subdomain": "Voice Automation",
      "tags": [
        "2026",
        "production AI",
        "voice automation",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Resolve routine calls with low-latency speech interaction, grounded policies, and safe handoff.",
      "file": "customer-service.json"
    },
    {
      "id": "cybersecurity-deepfake-identity-defense",
      "title": "Deepfake Identity Defense",
      "domain": "Cybersecurity",
      "subdomain": "Identity Security",
      "tags": [
        "2026",
        "production AI",
        "identity security",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Score voice and video identity attacks using liveness signals, provenance, and risk-based controls.",
      "file": "cybersecurity.json"
    },
    {
      "id": "education-multimodal-ai-tutor",
      "title": "Multimodal AI Tutor",
      "domain": "Education",
      "subdomain": "Adaptive Learning",
      "tags": [
        "2026",
        "production AI",
        "adaptive learning",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Teach from text, diagrams, voice, and student work while adapting instruction to demonstrated mastery.",
      "file": "education.json"
    },
    {
      "id": "energy-virtual-power-plant-ai",
      "title": "Virtual Power Plant AI",
      "domain": "Energy",
      "subdomain": "Grid Flexibility",
      "tags": [
        "2026",
        "production AI",
        "grid flexibility",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Forecast distributed energy resources and optimize dispatch while honoring grid, market, and device constraints.",
      "file": "energy.json"
    },
    {
      "id": "finance-agentic-investment-research",
      "title": "Agentic Investment Research",
      "domain": "Finance & Banking",
      "subdomain": "Investment Intelligence",
      "tags": [
        "2026",
        "production AI",
        "investment intelligence",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Coordinate evidence-backed market research, filing analysis, and analyst workflows with explicit human approval.",
      "file": "finance.json"
    },
    {
      "id": "gaming-generative-open-world-npc",
      "title": "Generative Open-World NPCs",
      "domain": "Gaming & Entertainment",
      "subdomain": "Game AI",
      "tags": [
        "2026",
        "production AI",
        "game ai",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Create bounded, lore-consistent character interactions that react to game state without breaking safety or canon.",
      "file": "gaming.json"
    },
    {
      "id": "government-digital-twin-policy-sim",
      "title": "Policy Digital Twin Simulator",
      "domain": "Government & Public Sector",
      "subdomain": "Public Policy",
      "tags": [
        "2026",
        "production AI",
        "public policy",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Model policy scenarios transparently so analysts can inspect assumptions, distributional effects, and uncertainty.",
      "file": "government.json"
    },
    {
      "id": "healthcare-ambient-clinical-scribe",
      "title": "Ambient Clinical Scribe",
      "domain": "Healthcare",
      "subdomain": "Clinical Documentation",
      "tags": [
        "2026",
        "production AI",
        "clinical documentation",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Turn consented clinician-patient conversations into structured, reviewable clinical notes.",
      "file": "healthcare.json"
    },
    {
      "id": "hr-ai-workforce-planning",
      "title": "AI Workforce Planning",
      "domain": "HR & Recruitment",
      "subdomain": "Strategic Workforce Planning",
      "tags": [
        "2026",
        "production AI",
        "strategic workforce planning",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Forecast skills demand and workforce scenarios with transparent, fairness-reviewed recommendations.",
      "file": "hr.json"
    },
    {
      "id": "legal-eu-ai-act-compliance",
      "title": "EU AI Act Compliance Copilot",
      "domain": "Legal",
      "subdomain": "AI Governance",
      "tags": [
        "2026",
        "production AI",
        "ai governance",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Map AI systems to obligations, evidence, owners, and auditable compliance actions.",
      "file": "legal.json"
    },
    {
      "id": "logistics-agentic-supply-control-tower",
      "title": "Agentic Supply Control Tower",
      "domain": "Logistics & Transportation",
      "subdomain": "Supply Chain Control",
      "tags": [
        "2026",
        "production AI",
        "supply chain control",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Detect disruptions and coordinate constrained replanning across inventory, carriers, and suppliers.",
      "file": "logistics.json"
    },
    {
      "id": "manufacturing-physical-ai-robotics",
      "title": "Physical AI Robotics Coordinator",
      "domain": "Manufacturing & Supply Chain",
      "subdomain": "Industrial Robotics",
      "tags": [
        "2026",
        "production AI",
        "industrial robotics",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Plan, simulate, and supervise robotic work cells using vision, telemetry, and production constraints.",
      "file": "manufacturing.json"
    },
    {
      "id": "marketing-agentic-growth-engine",
      "title": "Agentic Growth Engine",
      "domain": "Marketing & Advertising",
      "subdomain": "Growth Operations",
      "tags": [
        "2026",
        "production AI",
        "growth operations",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Research audiences, generate governed experiments, and optimize campaigns against incrementality.",
      "file": "marketing.json"
    },
    {
      "id": "media-ai-short-form-video-factory",
      "title": "AI Short-Form Video Factory",
      "domain": "Media & Content",
      "subdomain": "Content Production",
      "tags": [
        "2026",
        "production AI",
        "content production",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Transform approved long-form assets into branded, rights-aware short videos with editorial review.",
      "file": "media.json"
    },
    {
      "id": "retail-ai-shopping-concierge",
      "title": "AI Shopping Concierge",
      "domain": "Retail & E-commerce",
      "subdomain": "Conversational Commerce",
      "tags": [
        "2026",
        "production AI",
        "conversational commerce",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Provide a multimodal product advisor that respects inventory, policies, and customer intent.",
      "file": "retail.json"
    },
    {
      "id": "science-ai-protein-design-copilot",
      "title": "Protein Design Copilot",
      "domain": "Scientific Research",
      "subdomain": "Computational Biology",
      "tags": [
        "2026",
        "production AI",
        "computational biology",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Propose and rank protein design hypotheses while keeping wet-lab validation and biosafety review central.",
      "file": "scientific-research.json"
    },
    {
      "id": "software-autonomous-swe-agent",
      "title": "Autonomous Software Engineering Agent",
      "domain": "Software Development",
      "subdomain": "Developer Productivity",
      "tags": [
        "2026",
        "production AI",
        "developer productivity",
        "human oversight",
        "evaluation"
      ],
      "difficulty": "Advanced",
      "summary": "Plan, implement, test, and propose scoped code changes inside a guarded repository workflow.",
      "file": "software-development.json"
    }
  ],
  "glossary": [
    {
      "id": "rag",
      "term": "RAG (Retrieval-Augmented Generation)",
      "definition": "A pattern that retrieves relevant documents from a knowledge base, then feeds them into an LLM so answers are grounded in your data rather than only the model's training memory."
    },
    {
      "id": "embeddings",
      "term": "Embeddings",
      "definition": "Numeric vector representations of text, images, or other data that capture semantic meaning so similar items land close together in vector space for search and clustering."
    },
    {
      "id": "fine-tuning",
      "term": "Fine-tuning",
      "definition": "Further training a pretrained model on domain-specific examples so it adopts specialized language, format, or behavior without training from scratch."
    },
    {
      "id": "lora",
      "term": "LoRA / PEFT",
      "definition": "Parameter-Efficient Fine-Tuning methods (including LoRA) that adapt a model by training small adapter layers instead of updating all weights—cheaper and easier to deploy."
    },
    {
      "id": "agents",
      "term": "AI Agents",
      "definition": "Systems that plan multi-step work, call tools/APIs, keep memory, and iterate toward a goal rather than answering in a single model call."
    },
    {
      "id": "react-pattern",
      "term": "ReAct Pattern",
      "definition": "An agent loop of Reasoning + Acting: think about the next step, call a tool, observe the result, then repeat until the task is done."
    },
    {
      "id": "quantization",
      "term": "Quantization",
      "definition": "Reducing model weight precision (e.g., 16-bit → 8-bit or 4-bit) to cut memory and latency, enabling edge or cost-efficient deployment with some accuracy trade-off."
    },
    {
      "id": "temperature",
      "term": "Temperature",
      "definition": "A sampling parameter controlling randomness. Lower values (~0–0.3) are more deterministic; higher values (~0.7–1.0) produce more varied creative output."
    },
    {
      "id": "top-p",
      "term": "Top-p (Nucleus Sampling)",
      "definition": "Limits token sampling to the smallest set of tokens whose cumulative probability exceeds p. Often used with temperature to balance diversity and coherence."
    },
    {
      "id": "hallucination",
      "term": "Hallucination",
      "definition": "When a generative model produces plausible but incorrect or fabricated information. Mitigated with RAG grounding, citations, constraints, and evaluation."
    },
    {
      "id": "chunking",
      "term": "Chunking",
      "definition": "Splitting long documents into smaller segments for embedding and retrieval. Chunk size and overlap strongly affect RAG quality."
    },
    {
      "id": "vector-db",
      "term": "Vector Database",
      "definition": "A store optimized for similarity search over embeddings, used to retrieve the most relevant chunks for RAG and semantic search."
    },
    {
      "id": "human-in-the-loop",
      "term": "Human-in-the-Loop (HITL)",
      "definition": "Keeping a human reviewer in the workflow for approval, correction, or escalation—especially important for high-stakes or regulated domains."
    },
    {
      "id": "multimodal",
      "term": "Multimodal",
      "definition": "Models or systems that process more than one input type (text, image, audio, video, tabular) in a unified pipeline."
    },
    {
      "id": "prompt-engineering",
      "term": "Prompt Engineering",
      "definition": "Designing instructions, examples, and constraints so a model reliably produces the desired format and quality without changing model weights."
    },
    {
      "id": "distillation",
      "term": "Model Distillation",
      "definition": "Training a smaller student model to mimic a larger teacher model's behavior for faster, cheaper inference."
    },
    {
      "id": "cosine-similarity",
      "term": "Cosine Similarity",
      "definition": "A measure of how aligned two vectors are; widely used to rank embedding search results by semantic closeness."
    },
    {
      "id": "auc-roc",
      "term": "AUC-ROC",
      "definition": "Area Under the Receiver Operating Characteristic curve—a classification metric summarizing true-positive vs false-positive trade-offs across thresholds."
    },
    {
      "id": "groundedness",
      "term": "Groundedness Score",
      "definition": "An evaluation measure of how well generated answers are supported by retrieved or provided source documents."
    },
    {
      "id": "classical-ml",
      "term": "Classical ML",
      "definition": "Non-LLM machine learning approaches such as gradient boosting, logistic regression, and random forests—often best for structured tabular prediction."
    }
  ],
  "paths": [
    {
      "id": "healthcare-foundations",
      "title": "Healthcare AI Foundations",
      "domain": "healthcare",
      "description": "Start with documentation assist, then clinical NLP, then high-stakes imaging.",
      "steps": [
        "healthcare-clinical-notes-summarization",
        "healthcare-patient-triage-chatbot",
        "healthcare-drug-interaction-checker",
        "healthcare-diagnostic-imaging-assist"
      ]
    },
    {
      "id": "finance-risk-path",
      "title": "Finance Risk & Intelligence Path",
      "domain": "finance",
      "description": "Progress from document extraction to fraud and credit risk systems.",
      "steps": [
        "finance-document-extraction",
        "finance-chatbot-advisory",
        "finance-fraud-detection",
        "finance-credit-risk-scoring"
      ]
    },
    {
      "id": "retail-growth-path",
      "title": "Retail Personalization Path",
      "domain": "retail",
      "description": "Build from recommendations to forecasting and visual commerce.",
      "steps": [
        "retail-product-recommendations",
        "retail-customer-review-insights",
        "retail-demand-forecasting",
        "retail-visual-search"
      ]
    },
    {
      "id": "legal-ops-path",
      "title": "Legal Ops Learning Path",
      "domain": "legal",
      "description": "Move from research assist to contract review and compliance monitoring.",
      "steps": [
        "legal-research-assistant",
        "legal-contract-analysis",
        "legal-compliance-monitoring"
      ]
    },
    {
      "id": "edu-path",
      "title": "EdTech Builder Path",
      "domain": "education",
      "description": "From content generation to tutoring and adaptive assessment.",
      "steps": [
        "education-content-generator",
        "education-essay-feedback",
        "education-adaptive-tutor",
        "education-plagiarism-detection"
      ]
    },
    {
      "id": "security-path",
      "title": "Security AI Path",
      "domain": "cybersecurity",
      "description": "Begin with phishing defense, then SOC assist and threat hunting.",
      "steps": [
        "cybersecurity-phishing-detection",
        "cybersecurity-soc-copilot",
        "cybersecurity-anomaly-detection"
      ]
    },
    {
      "id": "devops-path",
      "title": "Developer AI Path",
      "domain": "software-dev",
      "description": "Code assist, review, test generation, then docs automation.",
      "steps": [
        "software-code-assistant",
        "software-code-review",
        "software-test-generation",
        "software-docs-generation"
      ]
    },
    {
      "id": "customer-path",
      "title": "Support AI Path",
      "domain": "customer-service",
      "description": "Ticket routing to agent assist to full conversational support.",
      "steps": [
        "customer-service-ticket-routing",
        "customer-service-sentiment-analysis",
        "customer-service-agent-assist",
        "customer-service-chatbot"
      ]
    }
  ],
  "usecases": {
    "agriculture.json": [
      {
        "id": "agriculture-crop-disease-detection",
        "title": "Crop Disease Detection",
        "domain": "Agriculture",
        "subdomain": "Precision Agriculture",
        "tags": [
          "computer vision",
          "plant health",
          "mobile"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Identify likely crop diseases and nutrient-stress symptoms from field and leaf imagery.",
        "businessValue": "Enable faster scouting and targeted treatment while reducing crop losses.",
        "problem": "Growers cannot inspect every plant and symptoms can be confused with pests or nutrient deficiencies.",
        "whyAiFit": "Vision classifiers recognize visual patterns and can triage images for agronomist review.",
        "solution": "Validate images, classify disease candidates, show confidence and treatment guidance, and escalate uncertain cases.",
        "architecture": {
          "type": "Mobile vision classification with expert escalation",
          "pipeline": [
            {
              "step": "Image Capture",
              "detail": "Collect leaf or canopy photos with crop and location context",
              "kind": "input"
            },
            {
              "step": "Quality Check",
              "detail": "Detect blur, poor framing, and insufficient lighting",
              "kind": "process"
            },
            {
              "step": "Diagnosis Assist",
              "detail": "Classify disease and localize symptomatic regions",
              "kind": "process"
            },
            {
              "step": "Guidance Retrieval",
              "detail": "Retrieve region-approved agronomy guidance",
              "kind": "process"
            },
            {
              "step": "Expert Escalation",
              "detail": "Send low-confidence or severe cases to agronomist",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Image + metadata",
          "format": "Leaf/canopy images, crop, growth stage, coarse location",
          "notes": "Request multiple views where possible."
        },
        "output": {
          "type": "Diagnosis assist",
          "format": "Disease candidates, confidence, annotated image, next steps",
          "notes": "Not a pesticide prescription without local approval."
        },
        "modelRecommendation": {
          "category": "Computer Vision Classification",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Agriculture; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "Segment Anything (SAM) / SAM 2",
              "role": "Promptable segmentation",
              "whyFit": "Strong zero-shot masks for computer vision classification—useful for lesion, defect, or field boundary delineation before measurement."
            },
            {
              "name": "CLIP / SigLIP-class embeddings",
              "role": "Image–text alignment",
              "whyFit": "Powers visual search, weakly supervised labels, and OOD checks when paired with a text ontology."
            },
            {
              "name": "ViT / ConvNeXt fine-tuned classifiers",
              "role": "Supervised vision backbone",
              "whyFit": "Default production path for image classification with transfer learning on domain photos."
            },
            {
              "name": "YOLO / RT-DETR detectors",
              "role": "Real-time object detection",
              "whyFit": "When you must localize multiple instances per frame on edge hardware or production lines."
            },
            {
              "name": "Gemini Pro / GPT-4.1 vision",
              "role": "Multimodal reasoning layer",
              "whyFit": "Use for narrative explanations, rare-case reasoning, or combining image + policy text—not as sole safety-critical classifier."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a computer vision classification pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "Hugging Face + PyTorch",
              "purpose": "Vision, speech, and custom model pipelines",
              "fit": "Supports task-specific multimodal models, offline evaluation, and fine-tuning where a general LLM is insufficient."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Image resolution",
          "Confidence threshold",
          "Crop taxonomy",
          "Escalation threshold"
        ],
        "algorithms": [
          "Image classification",
          "Segmentation",
          "Out-of-distribution detection"
        ],
        "optimizationTechniques": [
          "Field-data augmentation",
          "Active learning",
          "On-device quantization"
        ],
        "performanceMetrics": [
          "Disease recall",
          "Top-k accuracy",
          "Expert agreement",
          "Escalation rate"
        ],
        "evaluationLoop": "Validate with agronomist-labeled images from target regions and seasons.",
        "challenges": [
          "Look-alike symptoms",
          "Lighting",
          "Regional disease shifts",
          "Sparse rare-disease labels"
        ],
        "techStack": [
          "Mobile app",
          "Vision inference API",
          "Agronomy knowledge base",
          "GIS service"
        ],
        "examples": [
          "Vineyard scouting",
          "Greenhouse monitoring",
          "Smallholder advisory"
        ],
        "relatedUseCases": [
          "agriculture-yield-prediction",
          "manufacturing-quality-inspection"
        ],
        "algorithmDetails": [
          {
            "name": "Image classification",
            "benefit": "In Crop Disease Detection (Agriculture · Precision Agriculture), In a Computer Vision Classification setup, Assigns whole-image labels for triage at scale—disease, defect, content safety—before expert review. Transfer learning from strong backbones reduces labeled data needs. Add OOD detection when cameras or domains shift."
          },
          {
            "name": "Segmentation",
            "benefit": "In Crop Disease Detection (Agriculture · Precision Agriculture), In a Computer Vision Classification setup, Pixel-level masks delineate lesions, defects, or land cover for measurement and treatment maps. More informative than bounding boxes when area and shape matter. Annotate consistently across labelers to avoid noisy masks."
          },
          {
            "name": "Out-of-distribution detection",
            "benefit": "In Crop Disease Detection (Agriculture · Precision Agriculture), In a Computer Vision Classification setup, Detects inputs unlike training data—new crop strain, camera, or attack pattern. Triggers abstention or human review instead of confident wrong answers. Monitor OOD rate as early drift signal."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Crop Disease Detection pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Agriculture commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Vineyard scouting; Greenhouse monitoring; Smallholder advisory",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Crop Disease Detection.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "agriculture-yield-prediction",
        "title": "Crop Yield Prediction",
        "domain": "Agriculture",
        "subdomain": "Farm Analytics",
        "tags": [
          "forecasting",
          "remote sensing",
          "geospatial"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Forecast field-level yield using historical production, weather, soil, and satellite observations.",
        "businessValue": "Improve harvest logistics, contracting, insurance planning, and input decisions.",
        "problem": "Yield depends on interacting weather, management, soil, and crop-stage factors that vary by field.",
        "whyAiFit": "Geospatial and temporal models integrate these signals to estimate yield and uncertainty.",
        "solution": "Join field boundaries to multi-source observations, forecast yield intervals, and explain key drivers.",
        "architecture": {
          "type": "Geospatial time-series regression",
          "pipeline": [
            {
              "step": "Data Assembly",
              "detail": "Join field boundaries, harvest history, weather, soil, and imagery",
              "kind": "input"
            },
            {
              "step": "Feature Extraction",
              "detail": "Derive vegetation indices, weather aggregates, and management features",
              "kind": "process"
            },
            {
              "step": "Yield Forecast",
              "detail": "Predict yield distribution by field and crop",
              "kind": "process"
            },
            {
              "step": "Uncertainty Check",
              "detail": "Flag extrapolation and low-confidence forecasts",
              "kind": "process"
            },
            {
              "step": "Planning Export",
              "detail": "Share forecasts with growers and operations",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Geospatial / Time-series",
          "format": "Field polygons, weather grids, imagery, yield records",
          "notes": "Normalize units and field boundary changes."
        },
        "output": {
          "type": "Yield forecast",
          "format": "Field yield point estimate, interval, drivers",
          "notes": "Refresh through the growing season."
        },
        "modelRecommendation": {
          "category": "Geospatial Regression / Time-Series Forecasting",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Agriculture; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "Chronos / TimesFM / Prophet-class",
              "role": "Time-series foundation forecasts",
              "whyFit": "Strong baselines for demand, load, and yield with minimal feature engineering."
            },
            {
              "name": "Temporal Fusion Transformer",
              "role": "Multivariate forecasting",
              "whyFit": "When many correlated series (SKU, region, weather) must be modeled jointly."
            },
            {
              "name": "XGBoost / LightGBM",
              "role": "Tabular regression",
              "whyFit": "Excels with engineered lags, holidays, and promotions—often beats deep models on structured ops data."
            },
            {
              "name": "GPT-4.1 / DeepSeek-R1",
              "role": "Scenario narration & planning",
              "whyFit": "Explains forecast drivers and drafts planning memos; not a replacement for calibrated numeric models."
            },
            {
              "name": "Llama 3.x (on-prem)",
              "role": "Private batch analytics",
              "whyFit": "For sensitive planning data that cannot use external APIs."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a geospatial regression / time-series forecasting pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Forecast date",
          "Spatial resolution",
          "Training seasons",
          "Prediction interval"
        ],
        "algorithms": [
          "Gradient boosting",
          "Spatial cross-validation",
          "Bayesian uncertainty estimation"
        ],
        "optimizationTechniques": [
          "Satellite compositing",
          "Weather-data imputation",
          "Hierarchical pooling"
        ],
        "performanceMetrics": [
          "MAE",
          "MAPE",
          "Interval coverage",
          "Field-level bias",
          "Planning accuracy"
        ],
        "evaluationLoop": "Backtest by season and geography; compare against grower estimates and actual harvest.",
        "challenges": [
          "Missing harvest labels",
          "Cloud cover",
          "Extreme weather",
          "Field boundary drift"
        ],
        "techStack": [
          "GIS platform",
          "Weather API",
          "Raster processing",
          "Forecast dashboard"
        ],
        "examples": [
          "Grain procurement",
          "Harvest scheduling",
          "Regional production outlooks"
        ],
        "relatedUseCases": [
          "agriculture-crop-disease-detection",
          "energy-load-forecasting"
        ],
        "algorithmDetails": [
          {
            "name": "Gradient boosting",
            "benefit": "In Crop Yield Prediction (Agriculture · Farm Analytics), In a Geospatial Regression / Time-Series Forecasting setup, Ensemble of decision trees excels on tabular data with mixed types, missing values, and nonlinear interactions. Strong default for fraud, credit, churn, and yield prediction with SHAP explainability. Use monotonic constraints when business rules require directional consistency."
          },
          {
            "name": "Spatial cross-validation",
            "benefit": "In Crop Yield Prediction (Agriculture · Farm Analytics), In a Geospatial Regression / Time-Series Forecasting setup, Validation folds respect geography—prevents optimistic yield or risk models that leak nearby fields. Mandatory for geospatial ML generalization claims. Report performance on held-out regions."
          },
          {
            "name": "Bayesian uncertainty estimation",
            "benefit": "In Crop Yield Prediction (Agriculture · Farm Analytics), In a Geospatial Regression / Time-Series Forecasting setup, Provides prediction intervals and posterior uncertainty for forecasts and classifiers. Helps planners reserve capacity, price risk, and abstain when data is thin. Especially important in healthcare, energy, and finance where overconfidence is costly."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Crop Yield Prediction pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Agriculture commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Grain procurement; Harvest scheduling; Regional production outlooks",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Crop Yield Prediction.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "agriculture-drone-vision-llm",
        "title": "Drone Vision Agriculture Advisor",
        "domain": "Agriculture",
        "subdomain": "Precision Agriculture",
        "tags": [
          "2026",
          "production AI",
          "precision agriculture",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Fuse drone imagery, field records, and weather context to prioritize crop interventions.",
        "businessValue": "Reduces cycle time and decision friction in precision agriculture while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented drone imagery and field data under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized drone imagery and field data, retrieve relevant evidence, apply task-specific models and rules, then produce a cited field action map for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved field action map and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify drone imagery and field data; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "field action map",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal precision agriculture pilot with expert review",
          "Controlled rollout using drone imagery and field data",
          "Human-approved field action map integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Agriculture; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Drone Vision Agriculture Advisor (Agriculture · Precision Agriculture), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In Drone Vision Agriculture Advisor (Agriculture · Precision Agriculture), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In Drone Vision Agriculture Advisor (Agriculture · Precision Agriculture), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In Drone Vision Agriculture Advisor (Agriculture · Precision Agriculture), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "See & Spray",
            "company": "John Deere",
            "description": "John Deere has deployed computer-vision-based precision spraying technology, a production reference for field-level perception and intervention.",
            "period": "2024-2025"
          },
          {
            "name": "Precision agriculture",
            "company": "Bayer",
            "description": "Bayer's digital farming tools demonstrate operational use of field data, agronomy context, and recommendations.",
            "period": "2024-2025"
          },
          {
            "name": "Drone analytics",
            "company": "DroneDeploy",
            "description": "DroneDeploy has supported aerial reality capture and analytics workflows relevant to agricultural inspection.",
            "period": "2024-2026"
          }
        ]
      }
    ],
    "customer-service.json": [
      {
        "id": "customer-service-chatbot",
        "title": "Customer Service Chatbot",
        "domain": "Customer Service",
        "subdomain": "Self-Service Support",
        "tags": [
          "RAG",
          "agents",
          "conversational AI"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Resolve eligible customer questions using trusted knowledge and authenticated account tools.",
        "businessValue": "Deflect repetitive contacts while improving response speed and always enabling human escalation.",
        "problem": "Support agents spend time on common requests, but generic answers can be incorrect or unsafe.",
        "whyAiFit": "RAG grounds answers in current policies and an agent can execute limited, audited workflows.",
        "solution": "Classify intent, retrieve policy context, use approved tools after authentication, and transfer with conversation context.",
        "architecture": {
          "type": "RAG support agent with tool use",
          "pipeline": [
            {
              "step": "Conversation Intake",
              "detail": "Detect intent, language, urgency, and authentication state",
              "kind": "input"
            },
            {
              "step": "Knowledge Retrieval",
              "detail": "Fetch current policy and product documentation",
              "kind": "process"
            },
            {
              "step": "Tool Execution",
              "detail": "Use scoped account, order, or case tools when authorized",
              "kind": "process"
            },
            {
              "step": "Response and Guardrails",
              "detail": "Answer with citations or ask for clarification",
              "kind": "process"
            },
            {
              "step": "Human Handoff",
              "detail": "Transfer complex, risky, or low-confidence cases with summary",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text / Voice transcript",
          "format": "Customer message, authenticated context, channel metadata",
          "notes": "Minimize PII in model context."
        },
        "output": {
          "type": "Support response",
          "format": "Customer reply, citations, tool actions, handoff summary",
          "notes": "Require confirmation for consequential actions."
        },
        "modelRecommendation": {
          "category": "Large Language Model with RAG and Tools",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Customer Service; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model with rag and tools workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model with rag and tools pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Intent-router and tool-using support agent",
          "tools": [
            "Knowledge search",
            "CRM/case lookup",
            "Order-status API",
            "Identity verification",
            "Human handoff queue"
          ],
          "notes": "Use least-privilege tools; confirm account-changing actions and escalate policy exceptions."
        },
        "modelParameters": [
          "Temperature 0.1-0.4",
          "Retrieval top-k",
          "Tool timeout",
          "Escalation threshold"
        ],
        "algorithms": [
          "Hybrid retrieval",
          "Intent classification",
          "Function calling"
        ],
        "optimizationTechniques": [
          "Citation requirements",
          "Prompt-injection defense",
          "Conversation summarization"
        ],
        "performanceMetrics": [
          "Containment rate",
          "Grounded-answer rate",
          "CSAT",
          "Escalation accuracy",
          "Unsafe-action rate"
        ],
        "evaluationLoop": "Test against curated support scenarios, red-team tool use, and review sampled production chats.",
        "challenges": [
          "Prompt injection",
          "Stale policies",
          "Authentication gaps",
          "Over-automation"
        ],
        "techStack": [
          "Help-center CMS",
          "Vector index",
          "LLM gateway",
          "CRM",
          "Audit logs"
        ],
        "examples": [
          "Order tracking",
          "Subscription changes",
          "Troubleshooting guides"
        ],
        "relatedUseCases": [
          "customer-service-agent-assist",
          "customer-service-ticket-routing"
        ],
        "algorithmDetails": [
          {
            "name": "Hybrid retrieval",
            "benefit": "In Customer Service Chatbot (Customer Service · Self-Service Support), In a Large Language Model with RAG and Tools setup, Combines keyword (BM25) and semantic search so exact IDs and paraphrases both hit. Reduces missed retrieval on SKUs, statutes, and error codes. Tune fusion weights per collection with offline eval."
          },
          {
            "name": "Intent classification",
            "benefit": "In Customer Service Chatbot (Customer Service · Self-Service Support), In a Large Language Model with RAG and Tools setup, Routes user utterances to the right skill, department, or workflow—foundation of chatbots and IVR. High accuracy on top intents cuts misroutes and handle time. Continuously retrain on production misclassification logs."
          },
          {
            "name": "Function calling",
            "benefit": "In Customer Service Chatbot (Customer Service · Self-Service Support), In a Large Language Model with RAG and Tools setup, Lets LLMs invoke typed APIs (lookup order, book appointment) instead of guessing facts. Reduces hallucination when answers must come from systems of record. Validate arguments with schemas and permission checks per call."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Customer Service Chatbot pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Customer Service commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Order tracking; Subscription changes; Troubleshooting guides",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Customer Service Chatbot.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "customer-service-ticket-routing",
        "title": "Support Ticket Routing",
        "domain": "Customer Service",
        "subdomain": "Case Management",
        "tags": [
          "NLP",
          "classification",
          "workflow"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Classify incoming cases by intent, urgency, language, and skill requirement for fast assignment.",
        "businessValue": "Reduce time to first response and misrouted tickets.",
        "problem": "Manual triage is slow and inconsistent during spikes or across many product lines.",
        "whyAiFit": "Text classifiers learn routing patterns from resolved tickets and can expose confidence for review.",
        "solution": "Extract ticket signals, predict queue and priority, apply deterministic policy rules, and learn from reassignment outcomes.",
        "architecture": {
          "type": "NLP classification + workflow rules",
          "pipeline": [
            {
              "step": "Ticket Intake",
              "detail": "Capture message, channel, customer tier, and attachments",
              "kind": "input"
            },
            {
              "step": "Signal Extraction",
              "detail": "Detect intent, language, product, urgency, and entities",
              "kind": "process"
            },
            {
              "step": "Route Prediction",
              "detail": "Predict best queue, skills, and priority",
              "kind": "process"
            },
            {
              "step": "Policy Override",
              "detail": "Apply SLA, safety, and VIP routing rules",
              "kind": "process"
            },
            {
              "step": "Assignment Feedback",
              "detail": "Capture reassignments and resolution outcomes",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text / Tabular",
          "format": "Ticket text, metadata, historic routing and outcomes",
          "notes": "Redact sensitive content before training."
        },
        "output": {
          "type": "Routing decision",
          "format": "Queue, priority, confidence, rationale tags",
          "notes": "Allow agent/dispatcher correction."
        },
        "modelRecommendation": {
          "category": "Text Classification",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Customer Service; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit text classification workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a text classification pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Confidence threshold",
          "Priority rules",
          "Queue capacity",
          "Language model"
        ],
        "algorithms": [
          "Text classification",
          "Entity extraction",
          "Cost-sensitive learning"
        ],
        "optimizationTechniques": [
          "Class balancing",
          "Active learning from reassignments",
          "Queue-capacity aware routing"
        ],
        "performanceMetrics": [
          "Routing accuracy",
          "Reassignment rate",
          "First-response SLA",
          "Resolution time"
        ],
        "evaluationLoop": "Time-split evaluation with shadow routing and supervisor review before automation.",
        "challenges": [
          "Changing queues",
          "Sparse rare intents",
          "Sensitive content",
          "Feedback-loop bias"
        ],
        "techStack": [
          "Helpdesk platform",
          "NLP service",
          "Queue engine",
          "Analytics dashboard"
        ],
        "examples": [
          "IT helpdesk triage",
          "Returns routing",
          "Multilingual support"
        ],
        "relatedUseCases": [
          "customer-service-chatbot",
          "customer-service-sentiment-analysis"
        ],
        "algorithmDetails": [
          {
            "name": "Text classification",
            "benefit": "In Support Ticket Routing (Customer Service · Case Management), In a Text Classification setup, Assigns categories to documents, tickets, or messages at scale. Foundation for routing, moderation, and analytics. Monitor per-class precision when classes are imbalanced."
          },
          {
            "name": "Entity extraction",
            "benefit": "In Support Ticket Routing (Customer Service · Case Management), In a Text Classification setup, Identifies names, dates, amounts, and domain entities in unstructured text for indexing and rules. Feeds knowledge graphs and retrieval filters. Domain gazetteers and fine-tuning improve recall on jargon."
          },
          {
            "name": "Cost-sensitive learning",
            "benefit": "In Support Ticket Routing (Customer Service · Case Management), In a Text Classification setup, Weights errors by business cost—missing fraud is far worse than a false alert. Improves decision thresholds for imbalanced classification. Define cost matrices with operations, not only data science defaults."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Support Ticket Routing pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Customer Service commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: IT helpdesk triage; Returns routing; Multilingual support",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Support Ticket Routing.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "customer-service-agent-assist",
        "title": "Real-Time Agent Assist",
        "domain": "Customer Service",
        "subdomain": "Agent Productivity",
        "tags": [
          "RAG",
          "agents",
          "summarization"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Surface grounded guidance, next-best actions, and summaries to human support agents during conversations.",
        "businessValue": "Improve handle time and answer consistency without removing the human decision-maker.",
        "problem": "Agents navigate many systems while interpreting fast-moving customer conversations.",
        "whyAiFit": "Speech/text understanding and retrieval can identify context and present relevant policies in real time.",
        "solution": "Transcribe or ingest chat, retrieve contextual knowledge, propose tool actions, and let the agent approve all actions.",
        "architecture": {
          "type": "Real-time copilot with human approval",
          "pipeline": [
            {
              "step": "Conversation Stream",
              "detail": "Ingest chat or low-latency speech transcript",
              "kind": "input"
            },
            {
              "step": "Context Build",
              "detail": "Identify issue, account state, sentiment, and prior cases",
              "kind": "process"
            },
            {
              "step": "Knowledge Retrieval",
              "detail": "Fetch policy, troubleshooting, and similar resolved cases",
              "kind": "process"
            },
            {
              "step": "Assist Suggestion",
              "detail": "Draft response, checklist, summary, and proposed actions",
              "kind": "process"
            },
            {
              "step": "Agent Approval",
              "detail": "Agent edits, approves tools, and records outcome",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text / Speech transcript",
          "format": "Live conversation plus authorized CRM context",
          "notes": "Meet recording-consent and latency requirements."
        },
        "output": {
          "type": "Agent assist",
          "format": "Cited suggestions, draft response, action proposal, recap",
          "notes": "Agent remains responsible for final action."
        },
        "modelRecommendation": {
          "category": "Large Language Model with RAG and Tools",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Customer Service; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model with rag and tools workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model with rag and tools pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Real-time retrieval and approval-gated action copilot",
          "tools": [
            "CRM lookup",
            "Knowledge search",
            "Case history",
            "Order tools",
            "Agent desktop UI"
          ],
          "notes": "Suggestions are advisory; require explicit agent approval for every tool action."
        },
        "modelParameters": [
          "Latency budget",
          "Temperature",
          "Retrieval top-k",
          "Suggestion cadence"
        ],
        "algorithms": [
          "Streaming ASR",
          "Hybrid retrieval",
          "Tool calling",
          "Conversation summarization"
        ],
        "optimizationTechniques": [
          "Response caching",
          "Incremental context compression",
          "Citation highlighting"
        ],
        "performanceMetrics": [
          "Average handle time",
          "Agent acceptance",
          "CSAT",
          "Knowledge adherence",
          "Suggestion latency"
        ],
        "evaluationLoop": "Compare against a controlled agent cohort and review incorrect suggestions weekly.",
        "challenges": [
          "Transcript errors",
          "Latency",
          "Automation bias",
          "PII exposure"
        ],
        "techStack": [
          "Contact-center platform",
          "Streaming ASR",
          "Vector store",
          "CRM",
          "Agent desktop"
        ],
        "examples": [
          "Troubleshooting copilot",
          "Call wrap-up summaries",
          "Retention-offer guidance"
        ],
        "relatedUseCases": [
          "customer-service-chatbot",
          "customer-service-ticket-routing"
        ],
        "algorithmDetails": [
          {
            "name": "Streaming ASR",
            "benefit": "In Real-Time Agent Assist (Customer Service · Agent Productivity), In a Large Language Model with RAG and Tools setup, Transcribes speech in real time for voice agents and ambient documentation. Low-latency models with punctuation and diarization improve downstream NLU. Handle accents and domain vocabulary with custom language models."
          },
          {
            "name": "Hybrid retrieval",
            "benefit": "In Real-Time Agent Assist (Customer Service · Agent Productivity), In a Large Language Model with RAG and Tools setup, Combines keyword (BM25) and semantic search so exact IDs and paraphrases both hit. Reduces missed retrieval on SKUs, statutes, and error codes. Tune fusion weights per collection with offline eval."
          },
          {
            "name": "Tool calling",
            "benefit": "In Real-Time Agent Assist (Customer Service · Agent Productivity), In a Large Language Model with RAG and Tools setup, Invokes external functions from LLM plans—lookup, book, file ticket. Typed schemas prevent malformed API calls. Enforce OAuth scopes and idempotency keys per tool."
          },
          {
            "name": "Conversation summarization",
            "benefit": "In Real-Time Agent Assist (Customer Service · Agent Productivity), In a Large Language Model with RAG and Tools setup, Distills long support or clinical dialogues into structured case notes with action items. Preserves commitments, dates, and escalation reasons analysts need. Timestamp and speaker attribution reduce misattribution risk."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Real-Time Agent Assist pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Customer Service commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Troubleshooting copilot; Call wrap-up summaries; Retention-offer guidance",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Real-Time Agent Assist.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "customer-service-sentiment-analysis",
        "title": "Customer Support Sentiment Analysis",
        "domain": "Customer Service",
        "subdomain": "Quality and Insights",
        "tags": [
          "NLP",
          "sentiment",
          "QA"
        ],
        "difficulty": "Beginner",
        "buildComplexity": "Low",
        "summary": "Measure customer sentiment and escalation signals across support interactions.",
        "businessValue": "Prioritize recovery opportunities and identify systemic product or policy issues.",
        "problem": "Quality teams cannot manually review all conversations and surveys arrive too late.",
        "whyAiFit": "Classifiers detect emotional signals, topics, and changes in sentiment across interactions.",
        "solution": "Analyze transcripts post-contact or near real time, flag high-risk cases, and aggregate trends for quality teams.",
        "architecture": {
          "type": "NLP classification and trend analytics",
          "pipeline": [
            {
              "step": "Interaction Ingest",
              "detail": "Load chat, email, call transcript, and outcome data",
              "kind": "input"
            },
            {
              "step": "Text Preparation",
              "detail": "Redact PII and segment customer versus agent turns",
              "kind": "process"
            },
            {
              "step": "Sentiment Scoring",
              "detail": "Classify sentiment, emotion, and escalation risk",
              "kind": "process"
            },
            {
              "step": "Quality Alerts",
              "detail": "Route urgent recovery opportunities to supervisors",
              "kind": "process"
            },
            {
              "step": "Trend Reporting",
              "detail": "Aggregate drivers by product, queue, and period",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text / Transcript",
          "format": "Support conversations with outcome metadata",
          "notes": "Separate agent and customer speaker turns."
        },
        "output": {
          "type": "Insights",
          "format": "Sentiment scores, alert flags, aggregate themes",
          "notes": "Use human review for disciplinary decisions."
        },
        "modelRecommendation": {
          "category": "Text Classification",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Customer Service; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit text classification workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a text classification pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Alert threshold",
          "Aggregation window",
          "Language coverage",
          "Confidence threshold"
        ],
        "algorithms": [
          "Sentiment classification",
          "Emotion detection",
          "Topic clustering"
        ],
        "optimizationTechniques": [
          "PII redaction",
          "Domain fine-tuning",
          "Human-in-the-loop alert triage"
        ],
        "performanceMetrics": [
          "Sentiment F1",
          "Alert precision",
          "Recovery rate",
          "QA coverage"
        ],
        "evaluationLoop": "Use QA-labeled interactions and supervisor feedback on alerts.",
        "challenges": [
          "Sarcasm",
          "Speech transcription errors",
          "Cultural nuance",
          "Employee monitoring concerns"
        ],
        "techStack": [
          "Contact-center data lake",
          "NLP service",
          "QA dashboard",
          "Case workflow"
        ],
        "examples": [
          "Churn-risk callbacks",
          "Policy friction reports",
          "Supervisor coaching"
        ],
        "relatedUseCases": [
          "marketing-sentiment-listening",
          "customer-service-agent-assist"
        ],
        "algorithmDetails": [
          {
            "name": "Sentiment classification",
            "benefit": "In Customer Support Sentiment Analysis (Customer Service · Quality and Insights), In a Text Classification setup, Categorical positive/neutral/negative labels for routing and dashboards. Fast models handle high-volume streams in real time. Validate on domain slang and multilingual inputs if applicable."
          },
          {
            "name": "Emotion detection",
            "benefit": "In Customer Support Sentiment Analysis (Customer Service · Quality and Insights), In a Text Classification setup, Estimates affect from text or speech for routing, coaching, or safety escalation. Use cautiously—cultural and individual variation is high; avoid automated punitive decisions. Best as a signal alongside intent and policy checks."
          },
          {
            "name": "Topic clustering",
            "benefit": "In Customer Support Sentiment Analysis (Customer Service · Quality and Insights), In a Text Classification setup, Discovers emergent themes in unstructured feedback without predefined codes. Helps product and policy teams spot new issues early. Name clusters with human review before executive reporting."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Customer Support Sentiment Analysis pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Customer Service commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Churn-risk callbacks; Policy friction reports; Supervisor coaching",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Customer Support Sentiment Analysis.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "customer-service-realtime-voice-agent",
        "title": "Real-time Voice Service Agent",
        "domain": "Customer Service",
        "subdomain": "Voice Automation",
        "tags": [
          "2026",
          "production AI",
          "voice automation",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Resolve routine calls with low-latency speech interaction, grounded policies, and safe handoff.",
        "businessValue": "Reduces cycle time and decision friction in voice automation while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented live call audio and CRM context under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized live call audio and CRM context, retrieve relevant evidence, apply task-specific models and rules, then produce a cited resolved case or handoff for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved resolved case or handoff and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify live call audio and CRM context; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "resolved case or handoff",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal voice automation pilot with expert review",
          "Controlled rollout using live call audio and CRM context",
          "Human-approved resolved case or handoff integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Customer Service; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Real-time Voice Service Agent (Customer Service · Voice Automation), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In Real-time Voice Service Agent (Customer Service · Voice Automation), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In Real-time Voice Service Agent (Customer Service · Voice Automation), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In Real-time Voice Service Agent (Customer Service · Voice Automation), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "AI assistant",
            "company": "Klarna",
            "description": "Klarna reported broad customer-service use of its AI assistant, illustrating the value and scrutiny of automation measurement and escalation.",
            "period": "2024-2025"
          },
          {
            "name": "Voice AI",
            "company": "PolyAI",
            "description": "PolyAI has deployed enterprise conversational voice assistants for customer-service contact centers.",
            "period": "2024-2026"
          },
          {
            "name": "Contact center AI",
            "company": "Google Cloud",
            "description": "Google Cloud has expanded contact-center AI capabilities for real-time agent and customer interaction workflows.",
            "period": "2024-2026"
          }
        ]
      }
    ],
    "cybersecurity.json": [
      {
        "id": "cybersecurity-phishing-detection",
        "title": "Phishing Detection",
        "domain": "Cybersecurity",
        "subdomain": "Email Security",
        "tags": [
          "security",
          "NLP",
          "classification"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Detect suspicious email and messaging content, URLs, and sender patterns before users act.",
        "businessValue": "Reduce account compromise, malware delivery, and fraud losses.",
        "problem": "Attackers vary language and infrastructure faster than static rules can keep up.",
        "whyAiFit": "Multi-signal classifiers combine content, link, sender, and behavioral features to identify risk.",
        "solution": "Score inbound messages, quarantine high-risk items, explain indicators, and route uncertain cases to analysts.",
        "architecture": {
          "type": "Multi-signal security classification",
          "pipeline": [
            {
              "step": "Message Ingest",
              "detail": "Capture headers, body, URLs, attachments, and sender signals",
              "kind": "input"
            },
            {
              "step": "Feature Extraction",
              "detail": "Analyze authentication, domains, text, and URL reputation",
              "kind": "process"
            },
            {
              "step": "Risk Scoring",
              "detail": "Classify phishing likelihood and campaign similarity",
              "kind": "process"
            },
            {
              "step": "Policy Action",
              "detail": "Deliver, warn, quarantine, or block based on threshold",
              "kind": "process"
            },
            {
              "step": "Analyst Feedback",
              "detail": "Feed adjudications into detection tuning",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Email / Text",
          "format": "Headers, MIME content, URLs, attachment metadata",
          "notes": "Sandbox attachments separately."
        },
        "output": {
          "type": "Security verdict",
          "format": "Risk score, disposition, indicators, explanation",
          "notes": "Preserve original message for investigation."
        },
        "modelRecommendation": {
          "category": "Security Classification / NLP",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Cybersecurity; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit security classification / nlp workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a security classification / nlp pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Quarantine threshold",
          "URL reputation TTL",
          "Attachment policy",
          "Model refresh rate"
        ],
        "algorithms": [
          "Text classification",
          "URL lexical analysis",
          "Graph anomaly detection"
        ],
        "optimizationTechniques": [
          "Adversarial training",
          "Ensemble thresholds",
          "Analyst-feedback learning"
        ],
        "performanceMetrics": [
          "Phish recall",
          "False-positive rate",
          "Time to verdict",
          "User-reported phish rate"
        ],
        "evaluationLoop": "Use red-team and historical labeled campaigns; continuously sample quarantine decisions.",
        "challenges": [
          "Adversarial evasion",
          "Business-email compromise",
          "False positives",
          "Privacy"
        ],
        "techStack": [
          "Secure email gateway",
          "URL sandbox",
          "Threat intel",
          "SIEM"
        ],
        "examples": [
          "Invoice fraud detection",
          "Credential-harvest blocking",
          "User-report triage"
        ],
        "relatedUseCases": [
          "cybersecurity-anomaly-detection",
          "cybersecurity-soc-copilot"
        ],
        "algorithmDetails": [
          {
            "name": "Text classification",
            "benefit": "In Phishing Detection (Cybersecurity · Email Security), In a Security Classification / NLP setup, Assigns categories to documents, tickets, or messages at scale. Foundation for routing, moderation, and analytics. Monitor per-class precision when classes are imbalanced."
          },
          {
            "name": "URL lexical analysis",
            "benefit": "In Phishing Detection (Cybersecurity · Email Security), In a Security Classification / NLP setup, Inspects URLs for suspicious patterns, homoglyphs, and redirect chains—fast phishing triage. Complements ML with deterministic expert features. Low latency at email and web gateways."
          },
          {
            "name": "Graph anomaly detection",
            "benefit": "In Phishing Detection (Cybersecurity · Email Security), In a Security Classification / NLP setup, Finds unusual subgraphs (money mule rings, abnormal supplier clusters) that tabular models miss. Leverages topology and attribute features jointly. Investigate alerts with graph visualization for analysts."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Phishing Detection pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Cybersecurity commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Invoice fraud detection; Credential-harvest blocking; User-report triage",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Phishing Detection.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "cybersecurity-anomaly-detection",
        "title": "Security Anomaly Detection",
        "domain": "Cybersecurity",
        "subdomain": "Detection Engineering",
        "tags": [
          "SIEM",
          "anomaly detection",
          "UEBA"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Find unusual authentication, endpoint, and network behavior that may indicate compromise.",
        "businessValue": "Improve detection coverage for novel attacks and prioritize analyst investigation.",
        "problem": "Rule-only detections miss unknown attack patterns and create overwhelming alert volumes.",
        "whyAiFit": "Behavioral baselines identify deviations across users, hosts, and network entities.",
        "solution": "Normalize telemetry, model baseline behavior, score anomalies, correlate related events, and send evidence-rich alerts.",
        "architecture": {
          "type": "Streaming UEBA and anomaly detection",
          "pipeline": [
            {
              "step": "Telemetry Ingest",
              "detail": "Collect identity, endpoint, cloud, and network events",
              "kind": "input"
            },
            {
              "step": "Entity Modeling",
              "detail": "Resolve users, hosts, services, and sessions",
              "kind": "process"
            },
            {
              "step": "Baseline Learning",
              "detail": "Learn peer-group and temporal behavior profiles",
              "kind": "process"
            },
            {
              "step": "Anomaly Correlation",
              "detail": "Score deviations and link related signals",
              "kind": "process"
            },
            {
              "step": "SOC Queue",
              "detail": "Prioritize explainable alerts for investigation",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Security event stream",
          "format": "Normalized logs, flows, identity events, EDR telemetry",
          "notes": "Maintain event lineage and clock synchronization."
        },
        "output": {
          "type": "Security alert",
          "format": "Risk score, entities, evidence timeline, recommended triage",
          "notes": "Do not automatically contain based solely on anomaly score."
        },
        "modelRecommendation": {
          "category": "Anomaly Detection / Graph Analytics",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Cybersecurity; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit anomaly detection / graph analytics workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a anomaly detection / graph analytics pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Baseline window",
          "Peer group",
          "Alert threshold",
          "Correlation window"
        ],
        "algorithms": [
          "Isolation forest",
          "Autoencoders",
          "Graph analytics",
          "Change-point detection"
        ],
        "optimizationTechniques": [
          "Entity normalization",
          "Alert deduplication",
          "Analyst feedback calibration"
        ],
        "performanceMetrics": [
          "True-positive rate",
          "Alerts per analyst",
          "Mean time to detect",
          "False-positive rate"
        ],
        "evaluationLoop": "Replay confirmed incidents and run SOC shadow mode before alerting changes.",
        "challenges": [
          "Concept drift",
          "Incomplete telemetry",
          "Alert fatigue",
          "Privileged-user rarity"
        ],
        "techStack": [
          "SIEM",
          "Data lake",
          "Feature store",
          "SOAR",
          "Case management"
        ],
        "examples": [
          "Impossible travel",
          "Lateral-movement anomalies",
          "Cloud privilege abuse"
        ],
        "relatedUseCases": [
          "cybersecurity-phishing-detection",
          "cybersecurity-soc-copilot"
        ],
        "algorithmDetails": [
          {
            "name": "Isolation forest",
            "benefit": "In Security Anomaly Detection (Cybersecurity · Detection Engineering), In an Anomaly Detection / Graph Analytics setup, Unsupervised anomaly detection isolating outliers in few splits—fast on high-dimensional tabular data. Works well for fraud and sensor spikes without many labels. Ensemble trees for stability; tune contamination prior."
          },
          {
            "name": "Autoencoders",
            "benefit": "In Security Anomaly Detection (Cybersecurity · Detection Engineering), In an Anomaly Detection / Graph Analytics setup, Learn compressed representations of normal input; high reconstruction error signals anomalies or defects. Useful for multivariate sensor streams and manufacturing quality where labels are scarce. Pair with threshold calibration and human review on borderline reconstructions."
          },
          {
            "name": "Graph analytics",
            "benefit": "In Security Anomaly Detection (Cybersecurity · Detection Engineering), In an Anomaly Detection / Graph Analytics setup, Computes centrality, communities, and paths over relationship data—suppliers, citations, accounts. Surfaces hidden dependencies in supply chain and financial crime. Combine with time-aware edges for evolving networks."
          },
          {
            "name": "Change-point detection",
            "benefit": "In Security Anomaly Detection (Cybersecurity · Detection Engineering), In an Anomaly Detection / Graph Analytics setup, Locates when statistical properties of a time series change (demand regime, failure mode). Enables automatic retraining triggers and root-cause timelines. Use in monitoring pipelines to separate noise from structural breaks."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Security Anomaly Detection pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Cybersecurity commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Impossible travel; Lateral-movement anomalies; Cloud privilege abuse",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Security Anomaly Detection.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "cybersecurity-soc-copilot",
        "title": "SOC Investigation Copilot",
        "domain": "Cybersecurity",
        "subdomain": "Security Operations",
        "tags": [
          "agents",
          "RAG",
          "incident response"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Assist analysts by summarizing alerts, retrieving runbooks, and executing read-only investigation queries.",
        "businessValue": "Reduce analyst toil and improve investigation consistency while preserving approval gates.",
        "problem": "SOC analysts pivot across many tools and alerts faster than they can document and correlate them.",
        "whyAiFit": "Tool-using agents can gather evidence, reason over runbooks, and draft investigations with citations.",
        "solution": "Plan read-only evidence collection, correlate findings, draft a timeline, and require analyst approval for containment.",
        "architecture": {
          "type": "Tool-using investigation agent with approval gates",
          "pipeline": [
            {
              "step": "Alert Intake",
              "detail": "Parse alert, entities, severity, and initial evidence",
              "kind": "input"
            },
            {
              "step": "Runbook Retrieval",
              "detail": "Fetch versioned detection playbook and prior incidents",
              "kind": "process"
            },
            {
              "step": "Evidence Collection",
              "detail": "Run scoped SIEM, EDR, identity, and threat-intel queries",
              "kind": "process"
            },
            {
              "step": "Case Synthesis",
              "detail": "Build cited timeline, hypotheses, and recommended next steps",
              "kind": "process"
            },
            {
              "step": "Analyst Approval",
              "detail": "Analyst verifies findings and authorizes any response action",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Security alert / Text",
          "format": "Alert payload, entity IDs, analyst question",
          "notes": "Separate read-only from response credentials."
        },
        "output": {
          "type": "Investigation draft",
          "format": "Evidence timeline, queries, confidence, proposed actions",
          "notes": "Analyst approval required for containment."
        },
        "modelRecommendation": {
          "category": "Large Language Model with RAG and Security Tools",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Cybersecurity; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model with rag and security tools workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model with rag and security tools pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Planner-executor SOC copilot with analyst approval",
          "tools": [
            "SIEM search",
            "EDR read API",
            "Identity lookup",
            "Threat-intelligence lookup",
            "Case-management API"
          ],
          "notes": "Default to read-only tools. Require named analyst approval and strong authorization for containment."
        },
        "modelParameters": [
          "Tool-call budget",
          "Retrieval top-k",
          "Maximum query scope",
          "Confidence threshold"
        ],
        "algorithms": [
          "RAG",
          "Entity correlation",
          "Tool planning",
          "Evidence summarization"
        ],
        "optimizationTechniques": [
          "Read-only credentials",
          "Query allowlists",
          "Citation enforcement",
          "Prompt-injection isolation"
        ],
        "performanceMetrics": [
          "Investigation time",
          "Evidence accuracy",
          "Analyst acceptance",
          "Unsafe tool-action rate"
        ],
        "evaluationLoop": "Use incident replay exercises, red-team prompt injection tests, and analyst review of every pilot case.",
        "challenges": [
          "Prompt injection in logs",
          "Sensitive evidence",
          "Hallucinated findings",
          "Overbroad queries"
        ],
        "techStack": [
          "SIEM",
          "EDR",
          "SOAR",
          "Threat intel",
          "Case system",
          "Immutable audit logs"
        ],
        "examples": [
          "Alert triage",
          "Phishing investigation",
          "Cloud incident timeline"
        ],
        "relatedUseCases": [
          "cybersecurity-anomaly-detection",
          "cybersecurity-phishing-detection"
        ],
        "algorithmDetails": [
          {
            "name": "RAG",
            "benefit": "In SOC Investigation Copilot (Cybersecurity · Security Operations), In a Large Language Model with RAG and Security Tools setup, Retrieval-augmented generation grounds answers in your documents before the LLM responds. Cuts hallucination on policies, products, and clinical protocols. Tune chunking, reranking, and citation requirements per domain."
          },
          {
            "name": "Entity correlation",
            "benefit": "In SOC Investigation Copilot (Cybersecurity · Security Operations), In a Large Language Model with RAG and Security Tools setup, Links related entities (accounts, devices, suppliers) across events to reveal fraud rings or supply disruptions. Graph features boost detection beyond isolated transaction scores. Investigate clusters with analyst workflows, not auto-block alone."
          },
          {
            "name": "Tool planning",
            "benefit": "In SOC Investigation Copilot (Cybersecurity · Security Operations), In a Large Language Model with RAG and Security Tools setup, Decides which tools to use in what order before execution—reduces wasted API calls in agents. Planner models or heuristics with cost budgets improve reliability. Log plans for replay and debugging."
          },
          {
            "name": "Evidence summarization",
            "benefit": "In SOC Investigation Copilot (Cybersecurity · Security Operations), In a Large Language Model with RAG and Security Tools setup, Compresses multiple source documents into decision-ready briefs with traceable citations. Analysts review faster without losing provenance. Mandatory in investment research, legal, and clinical decision support."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "SOC Investigation Copilot pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Cybersecurity commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Alert triage; Phishing investigation; Cloud incident timeline",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to SOC Investigation Copilot.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "cybersecurity-deepfake-identity-defense",
        "title": "Deepfake Identity Defense",
        "domain": "Cybersecurity",
        "subdomain": "Identity Security",
        "tags": [
          "2026",
          "production AI",
          "identity security",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Score voice and video identity attacks using liveness signals, provenance, and risk-based controls.",
        "businessValue": "Reduces cycle time and decision friction in identity security while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented voice, video, and login telemetry under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized voice, video, and login telemetry, retrieve relevant evidence, apply task-specific models and rules, then produce a cited verified identity decision for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved verified identity decision and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify voice, video, and login telemetry; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "verified identity decision",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal identity security pilot with expert review",
          "Controlled rollout using voice, video, and login telemetry",
          "Human-approved verified identity decision integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Cybersecurity; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Deepfake Identity Defense (Cybersecurity · Identity Security), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In Deepfake Identity Defense (Cybersecurity · Identity Security), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In Deepfake Identity Defense (Cybersecurity · Identity Security), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In Deepfake Identity Defense (Cybersecurity · Identity Security), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Pindrop Protect",
            "company": "Pindrop",
            "description": "Pindrop has introduced deepfake and voice-security products for detecting synthetic speech risks in contact-center and identity workflows.",
            "period": "2024-2025"
          },
          {
            "name": "Identity verification",
            "company": "Entrust",
            "description": "Entrust has published identity-verification and deepfake-detection capabilities relevant to risk-based onboarding.",
            "period": "2024-2025"
          },
          {
            "name": "Content Credentials",
            "company": "Adobe",
            "description": "Adobe has promoted Content Credentials provenance signals, a complementary control for media authenticity rather than a sole detector.",
            "period": "2024-2026"
          }
        ]
      }
    ],
    "education.json": [
      {
        "id": "education-adaptive-tutor",
        "title": "Adaptive AI Tutoring System",
        "domain": "Education",
        "subdomain": "Personalized Learning",
        "tags": [
          "agents",
          "RAG",
          "education",
          "dialogue"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Personalize tutoring dialogues that adapt difficulty and explain concepts with worked examples.",
        "businessValue": "Improve learning outcomes and scale 1:1 support beyond teacher bandwidth.",
        "problem": "One-size-fits-all instruction leaves many learners stuck or bored.",
        "whyAiFit": "LLMs can generate explanations while mastery models track knowledge gaps.",
        "solution": "Agent selects learning objectives, retrieves curriculum content, and tutors with Socratic prompts.",
        "architecture": {
          "type": "Multi-step tutoring agent + knowledge tracing",
          "pipeline": [
            {
              "step": "Learner State",
              "detail": "Mastery profile + recent errors",
              "kind": "input"
            },
            {
              "step": "Curriculum Retrieval",
              "detail": "RAG over lesson materials",
              "kind": "process"
            },
            {
              "step": "Tutor Turn",
              "detail": "Socratic question or explanation",
              "kind": "process"
            },
            {
              "step": "Mastery Update",
              "detail": "Update knowledge estimates",
              "kind": "process"
            },
            {
              "step": "Teacher Dashboard",
              "detail": "Progress and intervention flags",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text / Multimodal",
          "format": "Chat + optional image of homework",
          "notes": "Age-appropriate constraints required."
        },
        "output": {
          "type": "Generated text + mastery JSON",
          "format": "Dialogue + skill scores + next activities",
          "notes": "Avoid giving full answers when practice is intended."
        },
        "modelRecommendation": {
          "category": "Large Language Model + Knowledge Tracing",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Education; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model + knowledge tracing workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model + knowledge tracing pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Planner-executor tutoring loop",
          "tools": [
            "Curriculum search",
            "Problem generator",
            "Hint engine",
            "Mastery model API"
          ],
          "notes": "Include teacher override and content filters for minors."
        },
        "modelParameters": [
          "Temperature 0.4–0.7 for explanations",
          "Max hints before reveal",
          "Context window for dialogue"
        ],
        "algorithms": [
          "Knowledge tracing",
          "Retrieval",
          "Socratic prompting"
        ],
        "optimizationTechniques": [
          "Curriculum grounding",
          "Hint scaffolding policies",
          "Cache common misconceptions"
        ],
        "performanceMetrics": [
          "Learning gain",
          "Hint effectiveness",
          "Engagement time",
          "Teacher override rate",
          "Safety incidents"
        ],
        "evaluationLoop": "Item-response pre/post tests; teacher review of sampled dialogues; A/B on hint policies.",
        "challenges": [
          "Cheating shortcuts",
          "Age safety",
          "Curriculum misalignment",
          "Bias in examples"
        ],
        "techStack": [
          "LMS integration",
          "Vector curriculum store",
          "Dialogue orchestration",
          "Teacher analytics"
        ],
        "examples": [
          "Math homework tutors",
          "Language practice bots",
          "Exam prep coaches"
        ],
        "relatedUseCases": [
          "education-essay-feedback",
          "education-content-generator",
          "education-plagiarism-detection"
        ],
        "algorithmDetails": [
          {
            "name": "Knowledge tracing",
            "benefit": "In Adaptive AI Tutoring System (Education · Personalized Learning), In a Large Language Model + Knowledge Tracing setup, Models learner mastery over skills across attempts—powers adaptive tutoring sequencing. Predicts which concept to teach next and who needs intervention. Validate on learning outcomes, not click-through alone."
          },
          {
            "name": "Retrieval",
            "benefit": "In Adaptive AI Tutoring System (Education · Personalized Learning), In a Large Language Model + Knowledge Tracing setup, Fetches relevant context from indexes, APIs, or graphs before decision or generation. Right retrieval beats larger models alone for domain QA. Log which sources were used for compliance replay."
          },
          {
            "name": "Socratic prompting",
            "benefit": "In Adaptive AI Tutoring System (Education · Personalized Learning), In a Large Language Model + Knowledge Tracing setup, Asks guiding questions instead of giving answers—improves learning retention in tutors. Prevents academic dishonesty while building mastery. Combine with knowledge tracing for pacing."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Adaptive AI Tutoring System pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Education commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Math homework tutors; Language practice bots; Exam prep coaches",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Adaptive AI Tutoring System.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "education-essay-feedback",
        "title": "Automated Essay Feedback",
        "domain": "Education",
        "subdomain": "Assessment",
        "tags": [
          "NLP",
          "generation",
          "education"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Provide rubric-aligned feedback on student writing with actionable revision suggestions.",
        "businessValue": "Give faster formative feedback while teachers focus on high-value coaching.",
        "problem": "Teachers cannot give detailed comments on every draft at scale.",
        "whyAiFit": "LLMs can map essays to rubrics and produce specific, constructive comments.",
        "solution": "Score against rubric dimensions and generate revision guidance with examples.",
        "architecture": {
          "type": "Single-model LLM evaluation with rubric prompting (optional fine-tuning)",
          "pipeline": [
            {
              "step": "Essay Upload",
              "detail": "Student draft + rubric",
              "kind": "input"
            },
            {
              "step": "Rubric Mapping",
              "detail": "Score dimensions with evidence spans",
              "kind": "process"
            },
            {
              "step": "Feedback Draft",
              "detail": "Comments and revision suggestions",
              "kind": "process"
            },
            {
              "step": "Teacher Gate",
              "detail": "Optional teacher edit before release",
              "kind": "process"
            },
            {
              "step": "Student View",
              "detail": "Inline comments + next steps",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text",
          "format": "Essay DOCX/PDF/plain text + rubric JSON",
          "notes": "Detect AI-written text separately if needed."
        },
        "output": {
          "type": "Structured feedback",
          "format": "Scores + comments + highlight spans",
          "notes": "Prefer formative over high-stakes grading alone."
        },
        "modelRecommendation": {
          "category": "Large Language Model",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Education; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Temperature 0.2–0.5",
          "Rubric version",
          "Max comment length",
          "Evidence quote requirement"
        ],
        "algorithms": [
          "Rubric scoring",
          "Span highlighting",
          "Controlled generation"
        ],
        "optimizationTechniques": [
          "Few-shot rubric exemplars",
          "Consistency checks across raters",
          "Feedback tone controls"
        ],
        "performanceMetrics": [
          "Inter-rater agreement with teachers",
          "Student revision uptake",
          "Helpfulness ratings",
          "Bias audits"
        ],
        "evaluationLoop": "Anchor essays with teacher gold scores; sample live feedback for calibration.",
        "challenges": [
          "Score inflation/deflation",
          "Demographic bias",
          "Over-prescriptive edits",
          "Academic integrity"
        ],
        "techStack": [
          "LMS plugin",
          "LLM gateway",
          "Rubric store",
          "Teacher review UI"
        ],
        "examples": [
          "First-year writing programs",
          "Admissions essay coaching",
          "Workplace writing training"
        ],
        "relatedUseCases": [
          "education-adaptive-tutor",
          "education-plagiarism-detection",
          "education-content-generator"
        ],
        "algorithmDetails": [
          {
            "name": "Rubric scoring",
            "benefit": "In Automated Essay Feedback (Education · Assessment), In a Large Language Model setup, Scores outputs against explicit criteria (accuracy, tone, safety) for grading and model selection. Powers automated eval harnesses and human alignment. Version rubrics when policies change."
          },
          {
            "name": "Span highlighting",
            "benefit": "In Automated Essay Feedback (Education · Assessment), In a Large Language Model setup, Returns exact source spans supporting an answer—clickable evidence for reviewers. Reduces time verifying RAG and extraction outputs. Train models with span supervision where possible."
          },
          {
            "name": "Controlled generation",
            "benefit": "In Automated Essay Feedback (Education · Assessment), In a Large Language Model setup, Guides text or media generation with style, safety, and format controls (classifier-free guidance, system prompts, adapters). Keeps marketing and support copy on-brand. Layer policy filters after generation for defense in depth."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Automated Essay Feedback pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Education commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: First-year writing programs; Admissions essay coaching; Workplace writing training",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Automated Essay Feedback.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "education-content-generator",
        "title": "Curriculum & Lesson Content Generator",
        "domain": "Education",
        "subdomain": "Content Authoring",
        "tags": [
          "generation",
          "RAG",
          "education"
        ],
        "difficulty": "Beginner",
        "buildComplexity": "Low",
        "summary": "Generate lesson outlines, quizzes, and worksheets aligned to learning standards.",
        "businessValue": "Reduce teacher prep time and expand differentiated materials.",
        "problem": "Creating standards-aligned materials for mixed-ability classrooms is labor-intensive.",
        "whyAiFit": "LLMs rapidly draft variants while retrieval keeps content aligned to approved standards.",
        "solution": "Retrieve standards and exemplars, generate drafts, and package for teacher editing.",
        "architecture": {
          "type": "RAG + generative LLM workflow",
          "pipeline": [
            {
              "step": "Brief Intake",
              "detail": "Topic, grade, standards, constraints",
              "kind": "input"
            },
            {
              "step": "Standards Retrieval",
              "detail": "Pull objectives and exemplars",
              "kind": "process"
            },
            {
              "step": "Draft Generation",
              "detail": "Lesson plan, quiz, worksheet",
              "kind": "process"
            },
            {
              "step": "Teacher Edit",
              "detail": "Human finalizes materials",
              "kind": "process"
            },
            {
              "step": "Publish",
              "detail": "Export to LMS/PDF",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text",
          "format": "Authoring brief + optional source PDFs",
          "notes": "Include reading level target."
        },
        "output": {
          "type": "Generated text",
          "format": "Markdown/DOCX lesson pack + answer keys",
          "notes": "Teacher review required."
        },
        "modelRecommendation": {
          "category": "Large Language Model",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Education; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Temperature 0.5–0.8",
          "Reading level controls",
          "Output schema",
          "Retrieval filters by grade"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Structured prompting",
          "Difficulty calibration"
        ],
        "optimizationTechniques": [
          "Template libraries",
          "Batch generation with review queues",
          "Style guides in system prompts"
        ],
        "performanceMetrics": [
          "Teacher acceptance rate",
          "Standards alignment score",
          "Edit distance",
          "Time saved"
        ],
        "evaluationLoop": "Teacher panel reviews sample packs; track LMS usage of accepted materials.",
        "challenges": [
          "Factual errors",
          "Copyright of source materials",
          "Cultural bias",
          "Over-generic lessons"
        ],
        "techStack": [
          "Standards KB",
          "LLM authoring UI",
          "LMS export",
          "Asset library"
        ],
        "examples": [
          "Quiz banks",
          "Differentiated reading passages",
          "Lab worksheet drafts"
        ],
        "relatedUseCases": [
          "education-adaptive-tutor",
          "education-essay-feedback",
          "media-content-generation"
        ],
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Curriculum & Lesson Content Generator (Education · Content Authoring), In a Large Language Model setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Structured prompting",
            "benefit": "In Curriculum & Lesson Content Generator (Education · Content Authoring), In a Large Language Model setup, Templates with slots, examples, and output format instructions improve consistency. Cheaper than fine-tuning for many enterprise tasks. Version prompts like code in git."
          },
          {
            "name": "Difficulty calibration",
            "benefit": "In Curriculum & Lesson Content Generator (Education · Content Authoring), In a Large Language Model setup, Adjusts educational content difficulty to demonstrated mastery—avoids boredom and overload. Item response theory and knowledge tracing inform next questions. Measure learning gain, not just engagement time."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Curriculum & Lesson Content Generator pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Education commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Quiz banks; Differentiated reading passages; Lab worksheet drafts",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Curriculum & Lesson Content Generator.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "education-plagiarism-detection",
        "title": "Plagiarism & AI-Writing Detection Assist",
        "domain": "Education",
        "subdomain": "Academic Integrity",
        "tags": [
          "NLP",
          "classification",
          "embeddings"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Flag potentially plagiarized or AI-generated submissions for instructor review.",
        "businessValue": "Support integrity workflows without replacing educator judgment.",
        "problem": "Copying and AI-written work are hard to spot consistently at scale.",
        "whyAiFit": "Similarity search and stylometric/AI detectors provide signals for human review.",
        "solution": "Compare submissions to corpora and estimate AI-likelihood; present evidence to instructors.",
        "architecture": {
          "type": "Hybrid classical NLP + classifier signals (not sole adjudication)",
          "pipeline": [
            {
              "step": "Submission Intake",
              "detail": "Essays/code assignments",
              "kind": "input"
            },
            {
              "step": "Similarity Search",
              "detail": "Corpus and peer matching",
              "kind": "process"
            },
            {
              "step": "AI-Signal Model",
              "detail": "Stylometry / detector features",
              "kind": "process"
            },
            {
              "step": "Evidence Pack",
              "detail": "Overlaps and highlights",
              "kind": "process"
            },
            {
              "step": "Instructor Decision",
              "detail": "Human integrity determination",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text",
          "format": "Essays, reports, source code",
          "notes": "Language and subject matter affect detectors."
        },
        "output": {
          "type": "Classification + evidence",
          "format": "Risk scores + matched spans",
          "notes": "Never auto-punish on score alone."
        },
        "modelRecommendation": {
          "category": "Classical NLP / Text Classification / Embedding Similarity",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Education; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit classical nlp / text classification / embedding similarity workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a classical nlp / text classification / embedding similarity pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Similarity threshold",
          "Window size for span match",
          "Language model",
          "False positive budget"
        ],
        "algorithms": [
          "Shingling / fingerprinting",
          "Cosine similarity",
          "Stylometry features"
        ],
        "optimizationTechniques": [
          "Corpus refresh",
          "Calibration by course",
          "Explainable evidence UI"
        ],
        "performanceMetrics": [
          "Precision/recall vs adjudicated cases",
          "False accusation rate",
          "Instructor trust",
          "Latency"
        ],
        "evaluationLoop": "Blind adjudication studies; continuous calibration as writing tools evolve.",
        "challenges": [
          "False positives harm students",
          "Detector arms race",
          "Privacy of corpora",
          "Cross-language issues"
        ],
        "techStack": [
          "Submission system integration",
          "Similarity index",
          "Review workflow",
          "Audit logs"
        ],
        "examples": [
          "University integrity offices",
          "MOOC proctoring assist",
          "Code plagiarism checks"
        ],
        "relatedUseCases": [
          "education-essay-feedback",
          "software-code-review"
        ],
        "algorithmDetails": [
          {
            "name": "Shingling / fingerprinting",
            "benefit": "In Plagiarism & AI-Writing Detection Assist (Education · Academic Integrity), In a Classical NLP / Text Classification / Embedding Similarity setup, Hashes overlapping chunks to find near-duplicate documents, malware variants, or plagiarized content. Fast at scale for corpus dedup and threat intel. Tune shingle size for desired sensitivity."
          },
          {
            "name": "Cosine similarity",
            "benefit": "In Plagiarism & AI-Writing Detection Assist (Education · Academic Integrity), In a Classical NLP / Text Classification / Embedding Similarity setup, Measures alignment between embedding vectors for semantic match scores. Fast to compute and interpret for nearest-neighbor retrieval and duplicate detection. Normalize vectors and choose embedding models matched to your domain vocabulary."
          },
          {
            "name": "Stylometry features",
            "benefit": "In Plagiarism & AI-Writing Detection Assist (Education · Academic Integrity), In a Classical NLP / Text Classification / Embedding Similarity setup, Writing-style signals help authorship verification and phishing detection. Complements content classifiers for deepfake text and impersonation. Not sufficient alone—combine with metadata and graph signals."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Plagiarism & AI-Writing Detection Assist pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Education commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: University integrity offices; MOOC proctoring assist; Code plagiarism checks",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Plagiarism & AI-Writing Detection Assist.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "education-multimodal-ai-tutor",
        "title": "Multimodal AI Tutor",
        "domain": "Education",
        "subdomain": "Adaptive Learning",
        "tags": [
          "2026",
          "production AI",
          "adaptive learning",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Teach from text, diagrams, voice, and student work while adapting instruction to demonstrated mastery.",
        "businessValue": "Reduces cycle time and decision friction in adaptive learning while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented student work and course materials under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized student work and course materials, retrieve relevant evidence, apply task-specific models and rules, then produce a cited adaptive lesson for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved adaptive lesson and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify student work and course materials; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "adaptive lesson",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal adaptive learning pilot with expert review",
          "Controlled rollout using student work and course materials",
          "Human-approved adaptive lesson integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Education; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Multimodal AI Tutor (Education · Adaptive Learning), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In Multimodal AI Tutor (Education · Adaptive Learning), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In Multimodal AI Tutor (Education · Adaptive Learning), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In Multimodal AI Tutor (Education · Adaptive Learning), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Khanmigo",
            "company": "Khan Academy",
            "description": "Khan Academy continued classroom deployments of Khanmigo with teacher controls and student-facing tutoring workflows.",
            "period": "2024-2025"
          },
          {
            "name": "Duolingo Max",
            "company": "Duolingo",
            "description": "Duolingo expanded AI-powered conversation and explanation features in its language-learning product.",
            "period": "2024-2025"
          },
          {
            "name": "LearnLM",
            "company": "Google",
            "description": "Google introduced LearnLM-focused educational model work, informing grounded and pedagogically oriented tutoring design.",
            "period": "2024-2025"
          }
        ]
      }
    ],
    "energy.json": [
      {
        "id": "energy-load-forecasting",
        "title": "Energy Load Forecasting",
        "domain": "Energy",
        "subdomain": "Grid Planning",
        "tags": [
          "forecasting",
          "time-series",
          "weather"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Forecast electrical load by feeder, region, and horizon using weather, calendar, and usage signals.",
        "businessValue": "Improve generation scheduling, grid reliability, and energy procurement decisions.",
        "problem": "Load fluctuates with weather, behavior, distributed energy, and events, making manual forecasts unreliable.",
        "whyAiFit": "Probabilistic time-series models capture nonlinear weather response and forecast uncertainty.",
        "solution": "Create multi-horizon quantile forecasts, reconcile them across the grid hierarchy, and publish operational scenarios.",
        "architecture": {
          "type": "Probabilistic hierarchical forecasting",
          "pipeline": [
            {
              "step": "Data Ingest",
              "detail": "Load meter aggregates, weather, outages, calendar, and DER signals",
              "kind": "input"
            },
            {
              "step": "Feature Build",
              "detail": "Create lags, weather transforms, holidays, and regime indicators",
              "kind": "process"
            },
            {
              "step": "Load Forecast",
              "detail": "Predict point and quantile load for each horizon",
              "kind": "process"
            },
            {
              "step": "Reconcile",
              "detail": "Align feeder, substation, region, and system forecasts",
              "kind": "process"
            },
            {
              "step": "Operations Export",
              "detail": "Publish scenarios to planning and dispatch tools",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Time-series / Weather",
          "format": "Interval load, weather forecasts, calendar, grid topology",
          "notes": "Protect critical-infrastructure data."
        },
        "output": {
          "type": "Load forecast",
          "format": "Point and quantile MW forecasts with drivers",
          "notes": "Refresh as weather forecasts update."
        },
        "modelRecommendation": {
          "category": "Probabilistic Time-Series Forecasting",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Energy; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "Chronos / TimesFM / Prophet-class",
              "role": "Time-series foundation forecasts",
              "whyFit": "Strong baselines for demand, load, and yield with minimal feature engineering."
            },
            {
              "name": "Temporal Fusion Transformer",
              "role": "Multivariate forecasting",
              "whyFit": "When many correlated series (SKU, region, weather) must be modeled jointly."
            },
            {
              "name": "XGBoost / LightGBM",
              "role": "Tabular regression",
              "whyFit": "Excels with engineered lags, holidays, and promotions—often beats deep models on structured ops data."
            },
            {
              "name": "GPT-4.1 / DeepSeek-R1",
              "role": "Scenario narration & planning",
              "whyFit": "Explains forecast drivers and drafts planning memos; not a replacement for calibrated numeric models."
            },
            {
              "name": "Llama 3.x (on-prem)",
              "role": "Private batch analytics",
              "whyFit": "For sensitive planning data that cannot use external APIs."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a probabilistic time-series forecasting pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Horizon",
          "Quantiles",
          "Weather ensemble",
          "Hierarchy reconciliation"
        ],
        "algorithms": [
          "Quantile regression",
          "Temporal deep learning",
          "Hierarchical forecasting"
        ],
        "optimizationTechniques": [
          "Weather-ensemble features",
          "Rolling retraining",
          "Forecast reconciliation"
        ],
        "performanceMetrics": [
          "MAPE",
          "Pinball loss",
          "Peak-load error",
          "Interval coverage",
          "Reserve cost"
        ],
        "evaluationLoop": "Backtest across seasons and weather extremes; compare operational decisions with baseline forecasts.",
        "challenges": [
          "Extreme weather",
          "DER visibility",
          "Meter gaps",
          "Changing demand patterns"
        ],
        "techStack": [
          "SCADA/AMI data lake",
          "Weather API",
          "Forecast service",
          "Grid operations dashboard"
        ],
        "examples": [
          "Day-ahead scheduling",
          "Feeder planning",
          "Demand-response forecasting"
        ],
        "relatedUseCases": [
          "energy-grid-anomaly",
          "agriculture-yield-prediction"
        ],
        "algorithmDetails": [
          {
            "name": "Quantile regression",
            "benefit": "In Energy Load Forecasting (Energy · Grid Planning), In a Probabilistic Time-Series Forecasting setup, Predicts conditional quantiles (P10/P50/P90) for demand, load, and risk—not just means. Supports inventory buffers and reserve planning under uncertainty. Evaluate pinball loss per quantile."
          },
          {
            "name": "Temporal deep learning",
            "benefit": "In Energy Load Forecasting (Energy · Grid Planning), In a Probabilistic Time-Series Forecasting setup, LSTMs, TCNs, and transformers on sequences for demand, ECG, and telemetry. Captures long-range dependencies rule engines miss. Needs careful train/validation splits respecting time order."
          },
          {
            "name": "Hierarchical forecasting",
            "benefit": "In Energy Load Forecasting (Energy · Grid Planning), In a Probabilistic Time-Series Forecasting setup, Forecasts at SKU/store/region levels then reconciles so totals align—prevents contradictory plans. MinT and bottom-up/top-down methods balance accuracy and coherence. Critical in retail and energy portfolio planning."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Energy Load Forecasting pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Energy commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Day-ahead scheduling; Feeder planning; Demand-response forecasting",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Energy Load Forecasting.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "energy-grid-anomaly",
        "title": "Grid Anomaly Detection",
        "domain": "Energy",
        "subdomain": "Grid Operations",
        "tags": [
          "anomaly detection",
          "SCADA",
          "time-series"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Detect abnormal grid conditions from SCADA, AMI, and asset telemetry for operator investigation.",
        "businessValue": "Reduce outage impact and improve reliability by identifying developing faults quickly.",
        "problem": "Operators face massive telemetry volume and fixed alarm thresholds miss multivariate patterns.",
        "whyAiFit": "Time-series anomaly models detect deviations from equipment and network operating baselines.",
        "solution": "Stream telemetry, enforce engineering safety rules, score anomalous patterns, correlate topology context, and alert operators.",
        "architecture": {
          "type": "Physics-informed streaming anomaly detection",
          "pipeline": [
            {
              "step": "Telemetry Stream",
              "detail": "Ingest SCADA, PMU, AMI, and asset-sensor measurements",
              "kind": "input"
            },
            {
              "step": "Engineering Validation",
              "detail": "Validate units, ranges, quality flags, and topology",
              "kind": "process"
            },
            {
              "step": "Baseline and Score",
              "detail": "Compare signals with temporal and peer baselines",
              "kind": "process"
            },
            {
              "step": "Topology Correlation",
              "detail": "Relate anomalies across connected assets",
              "kind": "process"
            },
            {
              "step": "Operator Alert",
              "detail": "Present evidence, severity, and recommended inspection",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Industrial time-series",
          "format": "SCADA/PMU/AMI measurements and network topology",
          "notes": "Isolate operational technology networks."
        },
        "output": {
          "type": "Operator alert",
          "format": "Anomaly score, affected assets, evidence trend, severity",
          "notes": "Operator validates any control action."
        },
        "modelRecommendation": {
          "category": "Time-Series Anomaly Detection",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Energy; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "Chronos / TimesFM / Prophet-class",
              "role": "Time-series foundation forecasts",
              "whyFit": "Strong baselines for demand, load, and yield with minimal feature engineering."
            },
            {
              "name": "Temporal Fusion Transformer",
              "role": "Multivariate forecasting",
              "whyFit": "When many correlated series (SKU, region, weather) must be modeled jointly."
            },
            {
              "name": "XGBoost / LightGBM",
              "role": "Tabular regression",
              "whyFit": "Excels with engineered lags, holidays, and promotions—often beats deep models on structured ops data."
            },
            {
              "name": "GPT-4.1 / DeepSeek-R1",
              "role": "Scenario narration & planning",
              "whyFit": "Explains forecast drivers and drafts planning memos; not a replacement for calibrated numeric models."
            },
            {
              "name": "Llama 3.x (on-prem)",
              "role": "Private batch analytics",
              "whyFit": "For sensitive planning data that cannot use external APIs."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a time-series anomaly detection pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Baseline window",
          "Severity threshold",
          "Topology depth",
          "Alert suppression"
        ],
        "algorithms": [
          "Residual analysis",
          "Autoencoders",
          "Change-point detection",
          "Graph correlation"
        ],
        "optimizationTechniques": [
          "Quality-flag filtering",
          "Topology-aware grouping",
          "Operator feedback calibration"
        ],
        "performanceMetrics": [
          "Detection lead time",
          "False alarms",
          "Outage minutes avoided",
          "Operator acceptance"
        ],
        "evaluationLoop": "Replay disturbance records, run shadow mode, and validate with protection engineers.",
        "challenges": [
          "Sensor noise",
          "Topology changes",
          "Rare faults",
          "Critical-infrastructure security"
        ],
        "techStack": [
          "OT data historian",
          "Stream processor",
          "Grid model",
          "Operator console"
        ],
        "examples": [
          "Transformer overheating",
          "Voltage instability",
          "Feeder fault precursors"
        ],
        "relatedUseCases": [
          "energy-load-forecasting",
          "manufacturing-predictive-maintenance"
        ],
        "algorithmDetails": [
          {
            "name": "Residual analysis",
            "benefit": "In Grid Anomaly Detection (Energy · Grid Operations), In a Time-Series Anomaly Detection setup, Examines model errors by segment (region, product, demographic) to find bias and drift. Drives targeted retraining and fairness remediation. Report residuals to governance committees, not only global accuracy."
          },
          {
            "name": "Autoencoders",
            "benefit": "In Grid Anomaly Detection (Energy · Grid Operations), In a Time-Series Anomaly Detection setup, Learn compressed representations of normal input; high reconstruction error signals anomalies or defects. Useful for multivariate sensor streams and manufacturing quality where labels are scarce. Pair with threshold calibration and human review on borderline reconstructions."
          },
          {
            "name": "Change-point detection",
            "benefit": "In Grid Anomaly Detection (Energy · Grid Operations), In a Time-Series Anomaly Detection setup, Locates when statistical properties of a time series change (demand regime, failure mode). Enables automatic retraining triggers and root-cause timelines. Use in monitoring pipelines to separate noise from structural breaks."
          },
          {
            "name": "Graph correlation",
            "benefit": "In Grid Anomaly Detection (Energy · Grid Operations), In a Time-Series Anomaly Detection setup, Measures co-movement and linkage strength between entities or metrics on graphs. Supports root-cause analysis in IT and operations networks. Update graphs as relationships change to avoid stale conclusions."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Grid Anomaly Detection pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Energy commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Transformer overheating; Voltage instability; Feeder fault precursors",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Grid Anomaly Detection.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "energy-virtual-power-plant-ai",
        "title": "Virtual Power Plant AI",
        "domain": "Energy",
        "subdomain": "Grid Flexibility",
        "tags": [
          "2026",
          "production AI",
          "grid flexibility",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Forecast distributed energy resources and optimize dispatch while honoring grid, market, and device constraints.",
        "businessValue": "Reduces cycle time and decision friction in grid flexibility while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented DER telemetry, forecasts, and market prices under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized DER telemetry, forecasts, and market prices, retrieve relevant evidence, apply task-specific models and rules, then produce a cited dispatch schedule for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved dispatch schedule and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify DER telemetry, forecasts, and market prices; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "dispatch schedule",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal grid flexibility pilot with expert review",
          "Controlled rollout using DER telemetry, forecasts, and market prices",
          "Human-approved dispatch schedule integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Energy; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Virtual Power Plant AI (Energy · Grid Flexibility), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In Virtual Power Plant AI (Energy · Grid Flexibility), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In Virtual Power Plant AI (Energy · Grid Flexibility), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In Virtual Power Plant AI (Energy · Grid Flexibility), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Virtual Power Plant",
            "company": "Tesla",
            "description": "Tesla has operated virtual power plant programs that coordinate distributed batteries for grid support in participating markets.",
            "period": "2024-2026"
          },
          {
            "name": "Virtual power plant",
            "company": "Octopus Energy",
            "description": "Octopus Energy has operated flexibility and virtual-power-plant programs using connected devices and market signals.",
            "period": "2024-2026"
          },
          {
            "name": "DERMS",
            "company": "Schneider Electric",
            "description": "Schneider Electric has developed distributed-energy management and grid-edge software relevant to orchestration use cases.",
            "period": "2024-2026"
          }
        ]
      }
    ],
    "finance.json": [
      {
        "id": "finance-fraud-detection",
        "title": "Real-Time Transaction Fraud Detection",
        "domain": "Finance & Banking",
        "subdomain": "Risk & Fraud",
        "tags": [
          "classical ML",
          "anomaly detection",
          "real-time",
          "tabular"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Score payment transactions in milliseconds to block or challenge likely fraud.",
        "businessValue": "Cut fraud losses while minimizing false declines that hurt customers.",
        "problem": "Fraud patterns shift quickly; static rules miss novel attacks and create false positives.",
        "whyAiFit": "Gradient boosting and anomaly models learn complex behavioral patterns from labeled history.",
        "solution": "Online feature pipeline + ranking model triggers approve/challenge/block with analyst feedback.",
        "architecture": {
          "type": "Hybrid classical ML + rules + optional LLM case summarization",
          "pipeline": [
            {
              "step": "Event Ingestion",
              "detail": "Stream transactions and device signals",
              "kind": "input"
            },
            {
              "step": "Feature Engineering",
              "detail": "Velocity, geo, device, graph features",
              "kind": "process"
            },
            {
              "step": "Model Scoring",
              "detail": "Fraud probability in real time",
              "kind": "process"
            },
            {
              "step": "Policy Engine",
              "detail": "Thresholds, rules, step-up auth",
              "kind": "process"
            },
            {
              "step": "Case Assist",
              "detail": "Optional LLM summary for investigators",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Tabular / Events",
          "format": "Transaction JSON streams",
          "notes": "Include device fingerprint and aggregates."
        },
        "output": {
          "type": "Classification score",
          "format": "Fraud probability + action + reasons",
          "notes": "Sub-100ms latency common target."
        },
        "modelRecommendation": {
          "category": "Classical ML — Gradient Boosted Trees / Anomaly Models",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Finance & Banking; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit classical ml — gradient boosted trees / anomaly models workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a classical ml — gradient boosted trees / anomaly models pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Score threshold",
          "Feature window sizes",
          "Retrain cadence",
          "Calibration method"
        ],
        "algorithms": [
          "Gradient boosting",
          "Isolation forests",
          "Graph analytics",
          "Score calibration"
        ],
        "optimizationTechniques": [
          "Feature store caching",
          "Frequent retrain for drift",
          "Cost-sensitive thresholds"
        ],
        "performanceMetrics": [
          "Precision@k",
          "Recall of fraud",
          "False positive rate",
          "Dollars saved",
          "Latency p99"
        ],
        "evaluationLoop": "Time-based offline backtests; shadow mode before promote; analyst label feedback.",
        "challenges": [
          "Severe class imbalance",
          "Concept drift",
          "Regulatory explainability",
          "Privacy"
        ],
        "techStack": [
          "Streaming platform",
          "Feature store",
          "Model serving",
          "Case management UI"
        ],
        "examples": [
          "Card-not-present fraud",
          "Account takeover detection",
          "ACH anomaly blocking"
        ],
        "relatedUseCases": [
          "finance-credit-risk-scoring",
          "cybersecurity-anomaly-detection",
          "insurance-fraud-claims"
        ],
        "algorithmDetails": [
          {
            "name": "Gradient boosting",
            "benefit": "In Real-Time Transaction Fraud Detection (Finance & Banking · Risk & Fraud), In a Classical ML — Gradient Boosted Trees / Anomaly Models setup, Ensemble of decision trees excels on tabular data with mixed types, missing values, and nonlinear interactions. Strong default for fraud, credit, churn, and yield prediction with SHAP explainability. Use monotonic constraints when business rules require directional consistency."
          },
          {
            "name": "Isolation forests",
            "benefit": "In Real-Time Transaction Fraud Detection (Finance & Banking · Risk & Fraud), In a Classical ML — Gradient Boosted Trees / Anomaly Models setup, Same family as isolation forest—efficient unsupervised outlier detection for telemetry and transactions. Low false-alarm tuning via contamination and score thresholds. Retrain when feature distributions shift seasonally."
          },
          {
            "name": "Graph analytics",
            "benefit": "In Real-Time Transaction Fraud Detection (Finance & Banking · Risk & Fraud), In a Classical ML — Gradient Boosted Trees / Anomaly Models setup, Computes centrality, communities, and paths over relationship data—suppliers, citations, accounts. Surfaces hidden dependencies in supply chain and financial crime. Combine with time-aware edges for evolving networks."
          },
          {
            "name": "Score calibration",
            "benefit": "In Real-Time Transaction Fraud Detection (Finance & Banking · Risk & Fraud), In a Classical ML — Gradient Boosted Trees / Anomaly Models setup, Maps raw model scores to calibrated probabilities via Platt scaling or isotonic regression. Ensures '80% confident' means ~80% correct. Recalibrate after model updates and population shift."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Real-Time Transaction Fraud Detection pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Finance & Banking commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Card-not-present fraud; Account takeover detection; ACH anomaly blocking",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Real-Time Transaction Fraud Detection.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "finance-credit-risk-scoring",
        "title": "Credit Risk Scoring & Underwriting Assist",
        "domain": "Finance & Banking",
        "subdomain": "Lending",
        "tags": [
          "tabular ML",
          "explainability",
          "regulated"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Predict default risk and generate underwriting rationales for loan decisions.",
        "businessValue": "Improve risk-adjusted returns and speed credit decisions.",
        "problem": "Manual underwriting is slow; traditional scores miss alternative data signals.",
        "whyAiFit": "ML models combine bureau, cash-flow, and behavioral features with transparent explanations.",
        "solution": "Score applicants with gradient boosting and produce reason codes plus optional LLM narrative.",
        "architecture": {
          "type": "Classical ML + explainability layer",
          "pipeline": [
            {
              "step": "Data Assembly",
              "detail": "Bureau, bank, application data",
              "kind": "input"
            },
            {
              "step": "Feature Prep",
              "detail": "Missingness, ratios, stability features",
              "kind": "process"
            },
            {
              "step": "Risk Model",
              "detail": "PD/LGD or scorecard model",
              "kind": "process"
            },
            {
              "step": "Explain",
              "detail": "SHAP/reason codes for decision",
              "kind": "process"
            },
            {
              "step": "Policy Decision",
              "detail": "Approve/refer/decline bands",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Tabular",
          "format": "Applicant feature tables, bank statements",
          "notes": "May include OCR of statements."
        },
        "output": {
          "type": "Score + explanation",
          "format": "Risk band, PD estimate, reason codes",
          "notes": "Adverse action notices may be required."
        },
        "modelRecommendation": {
          "category": "Classical ML — Gradient Boosted Trees / Scorecards",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Finance & Banking; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit classical ml — gradient boosted trees / scorecards workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a classical ml — gradient boosted trees / scorecards pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Decision thresholds",
          "Retrain frequency",
          "Feature stability windows"
        ],
        "algorithms": [
          "Logistic regression scorecards",
          "Gradient boosting",
          "SHAP"
        ],
        "optimizationTechniques": [
          "Reject inference carefully",
          "Monotonic constraints",
          "Fairness constraints"
        ],
        "performanceMetrics": [
          "AUC-ROC",
          "KS statistic",
          "Gini",
          "Default rate by band",
          "Fairness gaps"
        ],
        "evaluationLoop": "Out-of-time validation; challenger models; fair lending monitoring dashboards.",
        "challenges": [
          "Fair lending / bias",
          "Data quality",
          "Regulatory explainability",
          "Economic regime shifts"
        ],
        "techStack": [
          "Feature pipelines",
          "Model governance registry",
          "Decisioning engine",
          "Monitoring"
        ],
        "examples": [
          "Consumer unsecured loans",
          "SME lending",
          "Credit line increases"
        ],
        "relatedUseCases": [
          "finance-fraud-detection",
          "finance-document-extraction",
          "insurance-underwriting-assist"
        ],
        "algorithmDetails": [
          {
            "name": "Logistic regression scorecards",
            "benefit": "In Credit Risk Scoring & Underwriting Assist (Finance & Banking · Lending), In a Classical ML — Gradient Boosted Trees / Scorecards setup, Transparent linear scorecards with WoE encoding—favored by credit regulators for interpretability. Coefficients map directly to policy rules. Combine with challenger ML models under governance."
          },
          {
            "name": "Gradient boosting",
            "benefit": "In Credit Risk Scoring & Underwriting Assist (Finance & Banking · Lending), In a Classical ML — Gradient Boosted Trees / Scorecards setup, Ensemble of decision trees excels on tabular data with mixed types, missing values, and nonlinear interactions. Strong default for fraud, credit, churn, and yield prediction with SHAP explainability. Use monotonic constraints when business rules require directional consistency."
          },
          {
            "name": "SHAP",
            "benefit": "In Credit Risk Scoring & Underwriting Assist (Finance & Banking · Lending), In a Classical ML — Gradient Boosted Trees / Scorecards setup, Shapley-based feature attributions explain tabular model predictions per case. Regulators and customers understand why a score was assigned. Compute for high-stakes decisions only if latency allows."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Credit Risk Scoring & Underwriting Assist pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Finance & Banking commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Consumer unsecured loans; SME lending; Credit line increases",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Credit Risk Scoring & Underwriting Assist.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "finance-document-extraction",
        "title": "Financial Document Data Extraction",
        "domain": "Finance & Banking",
        "subdomain": "Operations / KYC",
        "tags": [
          "OCR",
          "document AI",
          "structured extraction"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Extract fields from invoices, bank statements, and KYC documents into structured records.",
        "businessValue": "Slash manual ops cost and accelerate onboarding and AP workflows.",
        "problem": "Document formats vary wildly; manual keying is slow and error-prone.",
        "whyAiFit": "Document AI and multimodal LLMs parse layouts and map fields with high accuracy.",
        "solution": "OCR + layout-aware extraction with validation rules and human review for low-confidence fields.",
        "architecture": {
          "type": "Document AI / multimodal extraction pipeline",
          "pipeline": [
            {
              "step": "Upload",
              "detail": "PDF/image intake",
              "kind": "input"
            },
            {
              "step": "OCR & Layout",
              "detail": "Text + bounding boxes",
              "kind": "process"
            },
            {
              "step": "Field Extraction",
              "detail": "Schema-driven LLM or DocAI model",
              "kind": "process"
            },
            {
              "step": "Validation",
              "detail": "Checksums, totals, entity matching",
              "kind": "process"
            },
            {
              "step": "Export",
              "detail": "JSON/ERP posting",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Image / Document",
          "format": "PDF, PNG, scanned TIFF",
          "notes": "Multi-page statements common."
        },
        "output": {
          "type": "Structured JSON",
          "format": "Field map with confidence + boxes",
          "notes": "Human review queue for low confidence."
        },
        "modelRecommendation": {
          "category": "Document AI / Multimodal LLM",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Finance & Banking; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit document ai / multimodal llm workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Multimodal understanding",
              "whyFit": "A good candidate when the pipeline benefits from large context windows and native image, audio, or video interpretation."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a document ai / multimodal llm pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "Hugging Face + PyTorch",
              "purpose": "Vision, speech, and custom model pipelines",
              "fit": "Supports task-specific multimodal models, offline evaluation, and fine-tuning where a general LLM is insufficient."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Confidence threshold",
          "Schema version",
          "Max pages",
          "Temperature ~0"
        ],
        "algorithms": [
          "OCR",
          "Layout parsing",
          "Named entity extraction",
          "Fuzzy matching"
        ],
        "optimizationTechniques": [
          "Template libraries",
          "Active learning on corrections",
          "Caching vendor templates"
        ],
        "performanceMetrics": [
          "Field-level F1",
          "Exact match rate",
          "Straight-through processing %",
          "Cost per doc"
        ],
        "evaluationLoop": "Gold annotated documents; continuous sampling of production corrections.",
        "challenges": [
          "Poor scan quality",
          "Handwriting",
          "PII handling",
          "Vendor format drift"
        ],
        "techStack": [
          "Object storage",
          "OCR service",
          "Validation rules engine",
          "Ops review UI"
        ],
        "examples": [
          "Invoice AP automation",
          "KYC ID extraction",
          "Bank statement parsing for lending"
        ],
        "relatedUseCases": [
          "finance-credit-risk-scoring",
          "insurance-claims-automation",
          "legal-contract-analysis"
        ],
        "algorithmDetails": [
          {
            "name": "OCR",
            "benefit": "In Financial Document Data Extraction (Finance & Banking · Operations / KYC), In a Document AI / Multimodal LLM setup, Converts scanned text and photos to machine-readable strings—gateway for document AI. Use modern OCR with layout awareness for tables and handwriting where needed. Measure character error rate by document type."
          },
          {
            "name": "Layout parsing",
            "benefit": "In Financial Document Data Extraction (Finance & Banking · Operations / KYC), In a Document AI / Multimodal LLM setup, Segments pages into titles, paragraphs, tables, and figures before NLP. Improves RAG chunk quality and citation precision. Critical for legal, medical, and financial document pipelines."
          },
          {
            "name": "Named entity extraction",
            "benefit": "In Financial Document Data Extraction (Finance & Banking · Operations / KYC), In a Document AI / Multimodal LLM setup, Same family as NER—pulls typed spans for indexing, compliance, and graph construction. Fine-tune on domain corpora for legal and clinical entities. Link to knowledge bases for disambiguation."
          },
          {
            "name": "Fuzzy matching",
            "benefit": "In Financial Document Data Extraction (Finance & Banking · Operations / KYC), In a Document AI / Multimodal LLM setup, Tolerates typos and formatting differences when linking names, addresses, and product SKUs. Improves recall in search and master data management. Set match thresholds to balance false merges vs missed links."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Financial Document Data Extraction pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Finance & Banking commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Invoice AP automation; KYC ID extraction; Bank statement parsing for lending",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Financial Document Data Extraction.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "finance-chatbot-advisory",
        "title": "Personal Finance Advisory Chatbot",
        "domain": "Finance & Banking",
        "subdomain": "Wealth / Retail Banking",
        "tags": [
          "RAG",
          "agents",
          "conversational AI"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Answer product and personal-finance questions grounded in bank policies and customer accounts.",
        "businessValue": "Deflect routine inquiries and increase engagement with compliant guidance.",
        "problem": "Customers want instant answers; general LLMs invent products and miss account context.",
        "whyAiFit": "RAG + tool-using agents ground replies in policy docs and live account APIs.",
        "solution": "Conversational agent retrieves policy, calls account tools, and responds with citations and disclaimers.",
        "architecture": {
          "type": "RAG + tool-using agent",
          "pipeline": [
            {
              "step": "Auth & Intent",
              "detail": "Authenticate user; classify intent",
              "kind": "input"
            },
            {
              "step": "Retrieve Policies",
              "detail": "Search product/FAQ knowledge",
              "kind": "process"
            },
            {
              "step": "Tool Calls",
              "detail": "Balances, transactions, rates APIs",
              "kind": "process"
            },
            {
              "step": "Compose Answer",
              "detail": "Grounded response + disclaimer",
              "kind": "process"
            },
            {
              "step": "Compliance Check",
              "detail": "Block unsuitable advice categories",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text",
          "format": "Chat utterances + authenticated session",
          "notes": "May include uploaded statements."
        },
        "output": {
          "type": "Generated text",
          "format": "Answer + citations + suggested actions",
          "notes": "Not personalized investment advice unless licensed."
        },
        "modelRecommendation": {
          "category": "Large Language Model with tool use",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Finance & Banking; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model with tool use workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model with tool use pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "ReAct with human escalation for complex advice",
          "tools": [
            "Knowledge search",
            "Account balance API",
            "Transaction search",
            "Branch appointment booking"
          ],
          "notes": "Log all tool calls for audit."
        },
        "modelParameters": [
          "Temperature 0.2–0.5",
          "Retrieval top-k",
          "Max tool hops",
          "Context window for history"
        ],
        "algorithms": [
          "Semantic search",
          "Intent classification",
          "ReAct tool loop"
        ],
        "optimizationTechniques": [
          "Prompt + policy versioning",
          "FAQ response caching",
          "Guardrail classifiers"
        ],
        "performanceMetrics": [
          "Groundedness",
          "Containment rate",
          "CSAT",
          "Compliance violation rate",
          "Latency"
        ],
        "evaluationLoop": "Scripted compliance eval set; weekly audit of sampled conversations.",
        "challenges": [
          "Regulatory advice boundaries",
          "Hallucinated rates/fees",
          "Auth phishing risk",
          "Multi-product complexity"
        ],
        "techStack": [
          "Auth gateway",
          "Vector KB",
          "LLM orchestration",
          "Conversation analytics"
        ],
        "examples": [
          "Retail banking FAQ bots",
          "Card benefits assistants",
          "Wealth onboarding Q&A"
        ],
        "relatedUseCases": [
          "customer-service-chatbot",
          "finance-document-extraction"
        ],
        "algorithmDetails": [
          {
            "name": "Semantic search",
            "benefit": "In Personal Finance Advisory Chatbot (Finance & Banking · Wealth / Retail Banking), In a Large Language Model with tool use setup, User-facing semantic lookup—powers knowledge bases, commerce discovery, and support deflection. Add filters for permissions and freshness. Monitor zero-result rate and click-through."
          },
          {
            "name": "Intent classification",
            "benefit": "In Personal Finance Advisory Chatbot (Finance & Banking · Wealth / Retail Banking), In a Large Language Model with tool use setup, Routes user utterances to the right skill, department, or workflow—foundation of chatbots and IVR. High accuracy on top intents cuts misroutes and handle time. Continuously retrain on production misclassification logs."
          },
          {
            "name": "ReAct tool loop",
            "benefit": "In Personal Finance Advisory Chatbot (Finance & Banking · Wealth / Retail Banking), In a Large Language Model with tool use setup, Alternates reasoning steps with tool calls until the task completes—core agent pattern for research and ops bots. Trace every thought-action-observation for debugging and audit. Cap iterations and tool scopes to prevent runaway loops."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Personal Finance Advisory Chatbot pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Finance & Banking commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Retail banking FAQ bots; Card benefits assistants; Wealth onboarding Q&A",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Personal Finance Advisory Chatbot.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "finance-agentic-investment-research",
        "title": "Agentic Investment Research",
        "domain": "Finance & Banking",
        "subdomain": "Investment Intelligence",
        "tags": [
          "2026",
          "production AI",
          "investment intelligence",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Coordinate evidence-backed market research, filing analysis, and analyst workflows with explicit human approval.",
        "businessValue": "Reduces cycle time and decision friction in investment intelligence while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented filings, earnings calls, and market data under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized filings, earnings calls, and market data, retrieve relevant evidence, apply task-specific models and rules, then produce a cited research brief for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved research brief and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify filings, earnings calls, and market data; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "research brief",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal investment intelligence pilot with expert review",
          "Controlled rollout using filings, earnings calls, and market data",
          "Human-approved research brief integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Finance & Banking; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Agentic Investment Research (Finance & Banking · Investment Intelligence), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In Agentic Investment Research (Finance & Banking · Investment Intelligence), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In Agentic Investment Research (Finance & Banking · Investment Intelligence), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In Agentic Investment Research (Finance & Banking · Investment Intelligence), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "AI @ Morgan Stanley",
            "company": "Morgan Stanley",
            "description": "Morgan Stanley's advisor tools use curated internal knowledge to help financial advisors retrieve and synthesize firm research.",
            "period": "2024-2025"
          },
          {
            "name": "AI research workflow",
            "company": "JPMorgan Chase",
            "description": "JPMorgan Chase has publicly described broad employee AI tooling and governance investments relevant to controlled financial research workflows.",
            "period": "2024-2026"
          },
          {
            "name": "Investment research platform",
            "company": "LSEG",
            "description": "LSEG has embedded generative-AI capabilities into financial-data workflows, demonstrating grounded research assistance over licensed content.",
            "period": "2024-2025"
          }
        ]
      }
    ],
    "gaming.json": [
      {
        "id": "gaming-npc-dialogue",
        "title": "Dynamic NPC Dialogue",
        "domain": "Gaming & Entertainment",
        "subdomain": "Game AI",
        "tags": [
          "LLM",
          "agents",
          "dialogue"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Create context-aware NPC conversations constrained by game lore, character state, and gameplay safety.",
        "businessValue": "Increase player immersion and content variety without hand-authoring every dialogue branch.",
        "problem": "Scripted dialogue is costly to scale and cannot adapt naturally to player choices.",
        "whyAiFit": "LLMs can generate dialogue when constrained by canonical lore, persona, and game-state tools.",
        "solution": "Retrieve lore, inspect a limited game-state view, generate in-character dialogue, and validate against content policies.",
        "architecture": {
          "type": "Constrained dialogue agent",
          "pipeline": [
            {
              "step": "Player Turn",
              "detail": "Receive player utterance and current scene context",
              "kind": "input"
            },
            {
              "step": "Lore Retrieval",
              "detail": "Fetch canonical character, quest, and world facts",
              "kind": "process"
            },
            {
              "step": "State Query",
              "detail": "Read approved quest, inventory, and relationship state",
              "kind": "process"
            },
            {
              "step": "Dialogue Generation",
              "detail": "Generate in-character response and optional safe intent",
              "kind": "process"
            },
            {
              "step": "Safety Gate",
              "detail": "Filter policy violations and fall back to authored lines",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text / Game state",
          "format": "Player utterance, NPC profile, scoped state snapshot",
          "notes": "Never expose hidden game state."
        },
        "output": {
          "type": "NPC turn",
          "format": "Dialogue line, emotion tag, permitted game intent",
          "notes": "Validate intent server-side."
        },
        "modelRecommendation": {
          "category": "Large Language Model with RAG and Tools",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Gaming & Entertainment; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model with rag and tools workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model with rag and tools pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Lore-grounded NPC dialogue agent",
          "tools": [
            "Lore search",
            "Read-only game-state API",
            "Quest-intent validator",
            "Content safety filter"
          ],
          "notes": "The agent may propose only allowlisted narrative intents; game server validates every state change."
        },
        "modelParameters": [
          "Temperature",
          "Max tokens",
          "Persona strength",
          "Retrieval top-k"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Dialogue-state tracking",
          "Intent classification"
        ],
        "optimizationTechniques": [
          "Response caching",
          "Author fallback lines",
          "Latency-aware model routing"
        ],
        "performanceMetrics": [
          "Lore consistency",
          "Player rating",
          "Safety violation rate",
          "P95 response latency"
        ],
        "evaluationLoop": "Playtest scripted scenarios, adversarial player prompts, and lore-expert review.",
        "challenges": [
          "Lore contradictions",
          "Jailbreaks",
          "Latency",
          "Age ratings"
        ],
        "techStack": [
          "Game backend",
          "Lore vector store",
          "LLM service",
          "Moderation API"
        ],
        "examples": [
          "Quest companions",
          "Role-playing encounters",
          "Interactive tutorials"
        ],
        "relatedUseCases": [
          "gaming-content-moderation",
          "media-content-generation"
        ],
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Dynamic NPC Dialogue (Gaming & Entertainment · Game AI), In a Large Language Model with RAG and Tools setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Dialogue-state tracking",
            "benefit": "In Dynamic NPC Dialogue (Gaming & Entertainment · Game AI), In a Large Language Model with RAG and Tools setup, Maintains slots (order ID, symptom, account) across multi-turn conversations so agents do not lose context. Reduces repetition and incorrect tool calls in voice and chat bots. Validate state against authoritative APIs each turn."
          },
          {
            "name": "Intent classification",
            "benefit": "In Dynamic NPC Dialogue (Gaming & Entertainment · Game AI), In a Large Language Model with RAG and Tools setup, Routes user utterances to the right skill, department, or workflow—foundation of chatbots and IVR. High accuracy on top intents cuts misroutes and handle time. Continuously retrain on production misclassification logs."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Dynamic NPC Dialogue pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Gaming & Entertainment commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Quest companions; Role-playing encounters; Interactive tutorials",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Dynamic NPC Dialogue.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "gaming-content-moderation",
        "title": "Game Content Moderation",
        "domain": "Gaming & Entertainment",
        "subdomain": "Trust and Safety",
        "tags": [
          "moderation",
          "multimodal",
          "classification"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Detect harmful text, voice, images, and user-generated content for policy-based enforcement review.",
        "businessValue": "Protect players and communities while reducing moderator burden.",
        "problem": "Live game communities generate high-volume, multimodal content with context-dependent harm.",
        "whyAiFit": "Specialized classifiers prioritize likely violations while human reviewers resolve nuanced cases.",
        "solution": "Analyze content with policy classifiers, combine behavioral context, apply graduated enforcement, and provide appeals.",
        "architecture": {
          "type": "Multimodal moderation pipeline",
          "pipeline": [
            {
              "step": "Content Ingest",
              "detail": "Capture chat, voice transcript, images, and UGC metadata",
              "kind": "input"
            },
            {
              "step": "Policy Classification",
              "detail": "Score toxicity, harassment, sexual content, and other policy labels",
              "kind": "process"
            },
            {
              "step": "Context Enrichment",
              "detail": "Add age, prior violations, and conversation context within policy",
              "kind": "process"
            },
            {
              "step": "Enforcement Queue",
              "detail": "Auto-hold high-confidence severe content or route for review",
              "kind": "process"
            },
            {
              "step": "Appeals and Learning",
              "detail": "Record decisions and calibrate models against reviewer outcomes",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Multimodal content",
          "format": "Text, ASR transcript, images, UGC, and metadata",
          "notes": "Apply age-appropriate policy tiers."
        },
        "output": {
          "type": "Moderation decision",
          "format": "Policy labels, confidence, action, evidence",
          "notes": "Provide appeal and audit trail."
        },
        "modelRecommendation": {
          "category": "Multimodal Classification",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Gaming & Entertainment; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit multimodal classification workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Multimodal understanding",
              "whyFit": "A good candidate when the pipeline benefits from large context windows and native image, audio, or video interpretation."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a multimodal classification pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "Hugging Face + PyTorch",
              "purpose": "Vision, speech, and custom model pipelines",
              "fit": "Supports task-specific multimodal models, offline evaluation, and fine-tuning where a general LLM is insufficient."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Policy thresholds",
          "Language coverage",
          "Reviewer SLA",
          "Strike policy"
        ],
        "algorithms": [
          "Text classification",
          "Image safety classification",
          "Behavioral risk scoring"
        ],
        "optimizationTechniques": [
          "Human-review sampling",
          "Adversarial robustness tests",
          "Threshold calibration"
        ],
        "performanceMetrics": [
          "Violation recall",
          "False enforcement rate",
          "Appeal overturn rate",
          "Reviewer backlog"
        ],
        "evaluationLoop": "Evaluate against policy-labeled datasets, appeals, and ongoing reviewer calibration.",
        "challenges": [
          "Context ambiguity",
          "Adversarial slang",
          "False bans",
          "Minor safety"
        ],
        "techStack": [
          "Chat service",
          "ASR",
          "Moderation models",
          "Reviewer console",
          "Appeals workflow"
        ],
        "examples": [
          "Voice-chat safety",
          "UGC screening",
          "Player-report prioritization"
        ],
        "relatedUseCases": [
          "gaming-npc-dialogue",
          "media-image-tagging"
        ],
        "algorithmDetails": [
          {
            "name": "Text classification",
            "benefit": "In Game Content Moderation (Gaming & Entertainment · Trust and Safety), In a Multimodal Classification setup, Assigns categories to documents, tickets, or messages at scale. Foundation for routing, moderation, and analytics. Monitor per-class precision when classes are imbalanced."
          },
          {
            "name": "Image safety classification",
            "benefit": "In Game Content Moderation (Gaming & Entertainment · Trust and Safety), In a Multimodal Classification setup, Detects NSFW, violence, or policy-violating imagery before publication or ad placement. Fast CNN or ViT classifiers at upload edge reduce downstream harm. Human appeal path for borderline creator content."
          },
          {
            "name": "Behavioral risk scoring",
            "benefit": "In Game Content Moderation (Gaming & Entertainment · Trust and Safety), In a Multimodal Classification setup, Aggregates behavioral signals (session patterns, device changes, velocity) into risk scores complementary to static rules. Captures adaptive fraud and account takeover that rule engines miss. Refresh features frequently and audit for fairness across customer segments."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Game Content Moderation pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Gaming & Entertainment commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Voice-chat safety; UGC screening; Player-report prioritization",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Game Content Moderation.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "gaming-generative-open-world-npc",
        "title": "Generative Open-World NPCs",
        "domain": "Gaming & Entertainment",
        "subdomain": "Game AI",
        "tags": [
          "2026",
          "production AI",
          "game ai",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Create bounded, lore-consistent character interactions that react to game state without breaking safety or canon.",
        "businessValue": "Reduces cycle time and decision friction in game ai while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented player actions, lore, and world state under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized player actions, lore, and world state, retrieve relevant evidence, apply task-specific models and rules, then produce a cited NPC dialogue and actions for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved NPC dialogue and actions and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify player actions, lore, and world state; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "NPC dialogue and actions",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal game ai pilot with expert review",
          "Controlled rollout using player actions, lore, and world state",
          "Human-approved NPC dialogue and actions integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Gaming & Entertainment; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Generative Open-World NPCs (Gaming & Entertainment · Game AI), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In Generative Open-World NPCs (Gaming & Entertainment · Game AI), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In Generative Open-World NPCs (Gaming & Entertainment · Game AI), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In Generative Open-World NPCs (Gaming & Entertainment · Game AI), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "NVIDIA ACE",
            "company": "NVIDIA",
            "description": "NVIDIA continued developing ACE technologies for game character interaction, speech, and animation pipelines.",
            "period": "2024-2025"
          },
          {
            "name": "Mecha BREAK ACE",
            "company": "Amazing Seasun Games and NVIDIA",
            "description": "NVIDIA announced ACE-powered interactive character technology for Mecha BREAK, a public example of bounded generative game interaction.",
            "period": "2025"
          },
          {
            "name": "Inworld AI",
            "company": "Inworld AI",
            "description": "Inworld has provided tools for game-character dialogue and interaction, emphasizing guardrails and authored world context.",
            "period": "2024-2026"
          }
        ]
      }
    ],
    "government.json": [
      {
        "id": "government-citizen-services-bot",
        "title": "Citizen Services Assistant",
        "domain": "Government & Public Sector",
        "subdomain": "Digital Services",
        "tags": [
          "RAG",
          "agents",
          "accessibility"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Guide residents through eligible public-service information and form workflows using authoritative sources.",
        "businessValue": "Improve access to services and reduce routine contact-center demand without making legal determinations.",
        "problem": "Citizens face fragmented sites, complex eligibility language, and long wait times.",
        "whyAiFit": "Grounded conversational systems can explain procedures, retrieve current guidance, and navigate approved service tools.",
        "solution": "Identify the service need, retrieve authoritative information, offer accessible guidance, and hand off complex cases to staff.",
        "architecture": {
          "type": "Authoritative RAG service agent",
          "pipeline": [
            {
              "step": "Citizen Request",
              "detail": "Receive question with language and accessibility preferences",
              "kind": "input"
            },
            {
              "step": "Service Discovery",
              "detail": "Classify service intent and jurisdiction",
              "kind": "process"
            },
            {
              "step": "Authoritative Retrieval",
              "detail": "Fetch current agency guidance, forms, and deadlines",
              "kind": "process"
            },
            {
              "step": "Guided Action",
              "detail": "Use approved lookup or appointment tools after identity verification",
              "kind": "process"
            },
            {
              "step": "Escalation",
              "detail": "Route legal, eligibility, or low-confidence cases to agency staff",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text / Voice",
          "format": "Citizen request, optional verified account context",
          "notes": "Provide accessible and multilingual paths."
        },
        "output": {
          "type": "Service guidance",
          "format": "Cited instructions, form links, appointment options, handoff",
          "notes": "Do not issue binding eligibility or legal decisions."
        },
        "modelRecommendation": {
          "category": "Large Language Model with RAG and Tools",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Government & Public Sector; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model with rag and tools workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model with rag and tools pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Jurisdiction-aware citizen-service navigation agent",
          "tools": [
            "Official content search",
            "Service directory",
            "Appointment scheduler",
            "Authenticated case-status lookup",
            "Human service queue"
          ],
          "notes": "Cite official sources, scope tools by identity, and escalate legal or eligibility determinations."
        },
        "modelParameters": [
          "Temperature",
          "Retrieval top-k",
          "Language preference",
          "Escalation threshold"
        ],
        "algorithms": [
          "Hybrid retrieval",
          "Intent routing",
          "Function calling",
          "Accessibility transformation"
        ],
        "optimizationTechniques": [
          "Source-version pinning",
          "Plain-language templates",
          "Prompt-injection filtering"
        ],
        "performanceMetrics": [
          "Task completion",
          "Citation accuracy",
          "Accessibility success",
          "Escalation appropriateness",
          "Resident satisfaction"
        ],
        "evaluationLoop": "Test with representative service journeys, accessibility audits, and agency-content owner reviews.",
        "challenges": [
          "Outdated rules",
          "Digital divide",
          "Privacy",
          "Jurisdiction ambiguity"
        ],
        "techStack": [
          "Government CMS",
          "Service directory",
          "Identity provider",
          "CRM",
          "Audit logging"
        ],
        "examples": [
          "Permit guidance",
          "Benefits application navigation",
          "Appointment booking"
        ],
        "relatedUseCases": [
          "government-policy-analysis",
          "customer-service-chatbot"
        ],
        "algorithmDetails": [
          {
            "name": "Hybrid retrieval",
            "benefit": "In Citizen Services Assistant (Government & Public Sector · Digital Services), In a Large Language Model with RAG and Tools setup, Combines keyword (BM25) and semantic search so exact IDs and paraphrases both hit. Reduces missed retrieval on SKUs, statutes, and error codes. Tune fusion weights per collection with offline eval."
          },
          {
            "name": "Intent routing",
            "benefit": "In Citizen Services Assistant (Government & Public Sector · Digital Services), In a Large Language Model with RAG and Tools setup, Directs requests to specialized models or agents based on detected intent and confidence. Saves cost by avoiding large models on simple FAQs. Fallback to human or general model when confidence is low."
          },
          {
            "name": "Function calling",
            "benefit": "In Citizen Services Assistant (Government & Public Sector · Digital Services), In a Large Language Model with RAG and Tools setup, Lets LLMs invoke typed APIs (lookup order, book appointment) instead of guessing facts. Reduces hallucination when answers must come from systems of record. Validate arguments with schemas and permission checks per call."
          },
          {
            "name": "Accessibility transformation",
            "benefit": "In Citizen Services Assistant (Government & Public Sector · Digital Services), In a Large Language Model with RAG and Tools setup, Converts content into alternate modalities (audio description, simplified language, captions) while preserving meaning. Use structured pipelines so transformations respect brand, legal, and safety constraints. Human QA on edge cases (idioms, charts, sensitive terms) prevents harmful simplification."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Citizen Services Assistant pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Government & Public Sector commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Permit guidance; Benefits application navigation; Appointment booking",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Citizen Services Assistant.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "government-policy-analysis",
        "title": "Policy Analysis Assistant",
        "domain": "Government & Public Sector",
        "subdomain": "Policy Research",
        "tags": [
          "RAG",
          "document AI",
          "analysis"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Analyze proposed policies against statutes, public comments, evidence, and prior programs for staff review.",
        "businessValue": "Accelerate research and improve traceability of policy briefs.",
        "problem": "Policy teams must synthesize long, heterogeneous records under tight deadlines.",
        "whyAiFit": "Document retrieval, extraction, and summarization can organize evidence while retaining source citations.",
        "solution": "Ingest source records, extract claims and impacts, retrieve comparable authorities, and draft cited analysis for staff review.",
        "architecture": {
          "type": "Document intelligence + RAG analysis",
          "pipeline": [
            {
              "step": "Record Intake",
              "detail": "Load bills, regulations, comments, studies, and program data",
              "kind": "input"
            },
            {
              "step": "Document Processing",
              "detail": "OCR, segment, classify, and extract entities and claims",
              "kind": "process"
            },
            {
              "step": "Evidence Retrieval",
              "detail": "Find relevant statutes, prior analyses, and source passages",
              "kind": "process"
            },
            {
              "step": "Analysis Draft",
              "detail": "Create cited options, impact summaries, and open questions",
              "kind": "process"
            },
            {
              "step": "Policy Review",
              "detail": "Analysts verify evidence and approve briefing material",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Documents / Tabular",
          "format": "Legislation, regulations, comments, research, program statistics",
          "notes": "Track source, version, and jurisdiction."
        },
        "output": {
          "type": "Policy brief",
          "format": "Cited summary, options, evidence matrix, uncertainty notes",
          "notes": "Staff remain accountable for conclusions."
        },
        "modelRecommendation": {
          "category": "Large Language Model with RAG + Document AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Government & Public Sector; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model with rag + document ai workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model with rag + document ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Chunk size",
          "Retrieval filters",
          "Citation coverage",
          "Summary length"
        ],
        "algorithms": [
          "Document classification",
          "Entity extraction",
          "Retrieval-augmented summarization"
        ],
        "optimizationTechniques": [
          "Hybrid search",
          "Citation validation",
          "Version-aware indexing"
        ],
        "performanceMetrics": [
          "Citation precision",
          "Analyst time saved",
          "Evidence coverage",
          "Factual error rate"
        ],
        "evaluationLoop": "Use known policy files, blind analyst scoring, and source-citation audits.",
        "challenges": [
          "Political neutrality",
          "Conflicting evidence",
          "Outdated law",
          "Public-record retention"
        ],
        "techStack": [
          "Document store",
          "OCR",
          "Vector database",
          "Policy workflow",
          "Audit logs"
        ],
        "examples": [
          "Public-comment analysis",
          "Legislative brief drafting",
          "Program evaluation synthesis"
        ],
        "relatedUseCases": [
          "government-citizen-services-bot",
          "legal-research-assistant"
        ],
        "algorithmDetails": [
          {
            "name": "Document classification",
            "benefit": "In Policy Analysis Assistant (Government & Public Sector · Policy Research), In a Large Language Model with RAG + Document AI setup, Routes inbound documents (claims, mail, tickets) to queues and workflows automatically. High throughput with consistent taxonomy reduces manual sorting labor. Retrain when new document types appear in production."
          },
          {
            "name": "Entity extraction",
            "benefit": "In Policy Analysis Assistant (Government & Public Sector · Policy Research), In a Large Language Model with RAG + Document AI setup, Identifies names, dates, amounts, and domain entities in unstructured text for indexing and rules. Feeds knowledge graphs and retrieval filters. Domain gazetteers and fine-tuning improve recall on jargon."
          },
          {
            "name": "Retrieval-augmented summarization",
            "benefit": "In Policy Analysis Assistant (Government & Public Sector · Policy Research), In a Large Language Model with RAG + Document AI setup, Summarizes only after retrieving authoritative passages—prevents summary hallucination on long corpora. Ideal for earnings, clinical literature, and case law digests. Require inline citations per bullet."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Policy Analysis Assistant pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Government & Public Sector commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Public-comment analysis; Legislative brief drafting; Program evaluation synthesis",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Policy Analysis Assistant.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "government-digital-twin-policy-sim",
        "title": "Policy Digital Twin Simulator",
        "domain": "Government & Public Sector",
        "subdomain": "Public Policy",
        "tags": [
          "2026",
          "production AI",
          "public policy",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Model policy scenarios transparently so analysts can inspect assumptions, distributional effects, and uncertainty.",
        "businessValue": "Reduces cycle time and decision friction in public policy while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented administrative aggregates and policy assumptions under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized administrative aggregates and policy assumptions, retrieve relevant evidence, apply task-specific models and rules, then produce a cited scenario impact report for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved scenario impact report and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify administrative aggregates and policy assumptions; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "scenario impact report",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal public policy pilot with expert review",
          "Controlled rollout using administrative aggregates and policy assumptions",
          "Human-approved scenario impact report integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Government & Public Sector; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Policy Digital Twin Simulator (Government & Public Sector · Public Policy), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In Policy Digital Twin Simulator (Government & Public Sector · Public Policy), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In Policy Digital Twin Simulator (Government & Public Sector · Public Policy), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In Policy Digital Twin Simulator (Government & Public Sector · Public Policy), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Urban digital twin",
            "company": "Singapore",
            "description": "Singapore's Smart Nation and urban-digital-twin initiatives are frequently cited examples of data-driven public planning and simulation.",
            "period": "2024-2026"
          },
          {
            "name": "Digital Twin of the Ocean",
            "company": "NOAA",
            "description": "NOAA's digital-twin research programs demonstrate scientific simulation approaches relevant to transparent public-sector scenario analysis.",
            "period": "2024-2026"
          },
          {
            "name": "Policy modeling",
            "company": "OECD",
            "description": "OECD work on AI and policy analytics illustrates the need for explainability, uncertainty reporting, and distributional analysis.",
            "period": "2024-2026"
          }
        ]
      }
    ],
    "healthcare.json": [
      {
        "id": "healthcare-diagnostic-imaging-assist",
        "title": "AI-Assisted Diagnostic Imaging Analysis",
        "domain": "Healthcare",
        "subdomain": "Medical Imaging",
        "tags": [
          "computer vision",
          "classification",
          "high-stakes",
          "regulated"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Assist radiologists by flagging anomalies in X-rays, MRIs, and CT scans for prioritized review.",
        "businessValue": "Reduce missed findings and accelerate triage while keeping clinicians in control.",
        "problem": "Radiology workloads exceed capacity; subtle anomalies can be missed under time pressure.",
        "whyAiFit": "Vision models excel at pattern detection across large image volumes and can surface ranked candidates.",
        "solution": "A CV pipeline flags suspicious regions with heatmaps and confidence scores for radiologist validation.",
        "architecture": {
          "type": "Hybrid CV Model + Human-in-the-loop review",
          "pipeline": [
            {
              "step": "Data Ingestion",
              "detail": "DICOM intake from PACS / imaging archive",
              "kind": "input"
            },
            {
              "step": "Preprocessing",
              "detail": "Normalization, windowing, resize, quality checks",
              "kind": "process"
            },
            {
              "step": "Model Inference",
              "detail": "CNN/ViT anomaly detection and localization",
              "kind": "process"
            },
            {
              "step": "Post-processing",
              "detail": "Heatmaps, bounding boxes, confidence scoring",
              "kind": "process"
            },
            {
              "step": "Human Review",
              "detail": "Radiologist validates and finalizes report",
              "kind": "decision"
            },
            {
              "step": "Output Delivery",
              "detail": "Structured findings into EHR / worklist",
              "kind": "output"
            }
          ]
        },
        "input": {
          "type": "Image",
          "format": "DICOM / PNG",
          "notes": "Multi-slice CT/MRI or single-view X-ray."
        },
        "output": {
          "type": "Classification + Heatmap",
          "format": "JSON with boxes + confidence",
          "notes": "Assist only—never auto-diagnose."
        },
        "modelRecommendation": {
          "category": "Vision Transformer / CNN",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Healthcare; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "Segment Anything (SAM) / SAM 2",
              "role": "Promptable segmentation",
              "whyFit": "Strong zero-shot masks for vision transformer / cnn—useful for lesion, defect, or field boundary delineation before measurement."
            },
            {
              "name": "CLIP / SigLIP-class embeddings",
              "role": "Image–text alignment",
              "whyFit": "Powers visual search, weakly supervised labels, and OOD checks when paired with a text ontology."
            },
            {
              "name": "ViT / ConvNeXt fine-tuned classifiers",
              "role": "Supervised vision backbone",
              "whyFit": "Default production path for image classification with transfer learning on domain photos."
            },
            {
              "name": "YOLO / RT-DETR detectors",
              "role": "Real-time object detection",
              "whyFit": "When you must localize multiple instances per frame on edge hardware or production lines."
            },
            {
              "name": "Gemini Pro / GPT-4.1 vision",
              "role": "Multimodal reasoning layer",
              "whyFit": "Use for narrative explanations, rare-case reasoning, or combining image + policy text—not as sole safety-critical classifier."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a vision transformer / cnn pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "Hugging Face + PyTorch",
              "purpose": "Vision, speech, and custom model pipelines",
              "fit": "Supports task-specific multimodal models, offline evaluation, and fine-tuning where a general LLM is insufficient."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Image resolution",
          "Batch size",
          "Confidence threshold",
          "Fine-tuning epochs",
          "Quantization level"
        ],
        "algorithms": [
          "Convolutional Neural Networks",
          "Transfer Learning",
          "Grad-CAM for explainability"
        ],
        "optimizationTechniques": [
          "Data augmentation",
          "Active learning on hard cases",
          "Model quantization for on-prem"
        ],
        "performanceMetrics": [
          "Sensitivity/Specificity",
          "AUC-ROC",
          "False negative rate",
          "Radiologist agreement rate"
        ],
        "evaluationLoop": "Curated offline reader-study set, then silent prospective monitoring with human adjudication sampling.",
        "challenges": [
          "HIPAA/regulatory compliance",
          "Class imbalance",
          "Explainability requirements",
          "Scanner domain shift"
        ],
        "techStack": [
          "On-prem model serving",
          "PACS/DICOM integration",
          "Monitoring & audit logging",
          "Secure EHR connectors"
        ],
        "examples": [
          "Retinal disease screening",
          "Fracture detection",
          "Tumor segmentation assist"
        ],
        "relatedUseCases": [
          "healthcare-clinical-notes-summarization",
          "healthcare-drug-interaction-checker"
        ],
        "algorithmDetails": [
          {
            "name": "Convolutional Neural Networks",
            "benefit": "In AI-Assisted Diagnostic Imaging Analysis (Healthcare · Medical Imaging), In a Vision Transformer / CNN setup, Extract hierarchical visual features for detection, classification, and segmentation on images and video frames. Mature tooling and transfer learning make CNNs practical on modest datasets. Use data augmentation reflecting real camera angles and lighting."
          },
          {
            "name": "Transfer Learning",
            "benefit": "In AI-Assisted Diagnostic Imaging Analysis (Healthcare · Medical Imaging), In a Vision Transformer / CNN setup, Starts from pretrained weights and fine-tunes on smaller domain datasets—default for vision and NLP. Cuts data and compute versus training from scratch. Watch for negative transfer if source domain mismatches."
          },
          {
            "name": "Grad-CAM for explainability",
            "benefit": "In AI-Assisted Diagnostic Imaging Analysis (Healthcare · Medical Imaging), In a Vision Transformer / CNN setup, Highlights image regions that influenced a vision model's decision—helps agronomists and inspectors trust predictions. Essential when denying claims or recommending crop treatments. Overlay heatmaps in reviewer tools."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "AI-Assisted Diagnostic Imaging Analysis pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Healthcare commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Retinal disease screening; Fracture detection; Tumor segmentation assist",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to AI-Assisted Diagnostic Imaging Analysis.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "healthcare-clinical-notes-summarization",
        "title": "Clinical Notes Summarization",
        "domain": "Healthcare",
        "subdomain": "Clinical Documentation",
        "tags": [
          "NLP",
          "summarization",
          "RAG",
          "HIPAA"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Condense lengthy clinical notes into concise, clinician-ready summaries with citations.",
        "businessValue": "Cut documentation burden and improve care-team handoffs.",
        "problem": "Notes are long, duplicated, and hard to scan during time-critical transitions.",
        "whyAiFit": "LLMs distill narrative text while preserving key clinical entities when grounded properly.",
        "solution": "A RAG + summarization pipeline extracts problems, meds, allergies, and action items with citations.",
        "architecture": {
          "type": "RAG pipeline",
          "pipeline": [
            {
              "step": "Data Ingestion",
              "detail": "Pull notes and structured EHR fields",
              "kind": "input"
            },
            {
              "step": "Chunking & Indexing",
              "detail": "Embed clinical sections into vector store",
              "kind": "process"
            },
            {
              "step": "Retrieval",
              "detail": "Fetch relevant passages for encounter context",
              "kind": "process"
            },
            {
              "step": "LLM Summarization",
              "detail": "Generate structured summary with citations",
              "kind": "process"
            },
            {
              "step": "Safety Checks",
              "detail": "PHI policies and hallucination filters",
              "kind": "decision"
            },
            {
              "step": "Delivery",
              "detail": "Clinician UI for edit/approve",
              "kind": "output"
            }
          ]
        },
        "input": {
          "type": "Text",
          "format": "HL7/FHIR notes, free-text progress notes",
          "notes": "Include structured meds/labs when available."
        },
        "output": {
          "type": "Generated text",
          "format": "Structured markdown/JSON sections",
          "notes": "Problems, meds, plan, open questions."
        },
        "modelRecommendation": {
          "category": "Large Language Model",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Healthcare; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Temperature 0–0.3",
          "Max tokens",
          "Context window",
          "Chunk size 400–800",
          "Top-k retrieval"
        ],
        "algorithms": [
          "Semantic retrieval",
          "Named entity recognition",
          "Abstractive summarization"
        ],
        "optimizationTechniques": [
          "Section schema prompts",
          "RAG chunking by note section",
          "Caching frequent summaries"
        ],
        "performanceMetrics": [
          "ROUGE/human preference",
          "Factuality/groundedness",
          "Clinician edit distance",
          "Latency"
        ],
        "evaluationLoop": "Gold clinician summaries offline; sample 5–10% of live outputs for physician review weekly.",
        "challenges": [
          "PHI privacy (HIPAA)",
          "Hallucinated clinical facts",
          "Specialty jargon",
          "Liability of incomplete summaries"
        ],
        "techStack": [
          "Secure EHR integration",
          "Vector store",
          "LLM gateway",
          "Audit trail"
        ],
        "examples": [
          "Discharge summary assist",
          "ICU handoff briefs",
          "Specialist referral packets"
        ],
        "relatedUseCases": [
          "healthcare-patient-triage-chatbot",
          "healthcare-diagnostic-imaging-assist"
        ],
        "algorithmDetails": [
          {
            "name": "Semantic retrieval",
            "benefit": "In Clinical Notes Summarization (Healthcare · Clinical Documentation), In a Large Language Model setup, Embedding-based search over documents, tickets, or code by meaning not keywords. Handles paraphrase and cross-language queries. Refresh embeddings when corpora or product vocabulary changes."
          },
          {
            "name": "Named entity recognition",
            "benefit": "In Clinical Notes Summarization (Healthcare · Clinical Documentation), In a Large Language Model setup, Labels people, organizations, locations, and domain terms in text streams. Foundation for redaction, linking, and retrieval filters. Evaluate per-entity F1 on representative dialects and OCR noise."
          },
          {
            "name": "Abstractive summarization",
            "benefit": "In Clinical Notes Summarization (Healthcare · Clinical Documentation), In a Large Language Model setup, Rewrites source material into concise prose instead of copying sentences, so summaries stay readable across varied document lengths. Control length, tone, and section templates with prompts or fine-tuning. Always ground on retrieved spans and require citation anchors so clinicians, lawyers, or analysts can verify claims."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Clinical Notes Summarization pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Healthcare commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Discharge summary assist; ICU handoff briefs; Specialist referral packets",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Clinical Notes Summarization.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "healthcare-patient-triage-chatbot",
        "title": "Patient Symptom Triage Chatbot",
        "domain": "Healthcare",
        "subdomain": "Patient Engagement",
        "tags": [
          "conversational AI",
          "agents",
          "triage",
          "safety"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Guide patients through symptom questions and route to self-care, telehealth, or urgent care.",
        "businessValue": "Reduce unnecessary ER visits and escalate true emergencies faster.",
        "problem": "Patients struggle to know when symptoms warrant urgent care vs home management.",
        "whyAiFit": "Conversational agents can follow clinical protocols dynamically and escalate on red flags.",
        "solution": "An agentic chatbot follows triage trees, retrieves guidelines, and hands off to clinicians when needed.",
        "architecture": {
          "type": "Multi-agent / planner-executor with human escalation",
          "pipeline": [
            {
              "step": "Intake",
              "detail": "Collect symptoms, age, history via chat",
              "kind": "input"
            },
            {
              "step": "Protocol Retrieval",
              "detail": "RAG over approved triage guidelines",
              "kind": "process"
            },
            {
              "step": "Agent Reasoning",
              "detail": "Ask clarifying questions; score urgency",
              "kind": "process"
            },
            {
              "step": "Safety Gate",
              "detail": "Hard rules for emergency keywords",
              "kind": "process"
            },
            {
              "step": "Routing",
              "detail": "Self-care, appointment, or ER advice",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text",
          "format": "Chat messages; optional wearable vitals",
          "notes": "Multilingual support often required."
        },
        "output": {
          "type": "Classification + Generated text",
          "format": "Urgency label + advice + next action",
          "notes": "Include disclaimer and escalation path."
        },
        "modelRecommendation": {
          "category": "Large Language Model + Rules Engine",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Healthcare; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model + rules engine workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model + rules engine pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Planner-executor with human-in-the-loop escalation",
          "tools": [
            "Triage guideline search",
            "Appointment booking API",
            "Emergency keyword detector",
            "Clinician handoff queue"
          ],
          "notes": "Require approval for high-urgency recommendations in early rollout."
        },
        "modelParameters": [
          "Low temperature",
          "Max turns",
          "Tool-call timeout",
          "Context retention window"
        ],
        "algorithms": [
          "Decision trees / protocol graphs",
          "Intent classification",
          "RAG retrieval"
        ],
        "optimizationTechniques": [
          "Guardrail classifiers",
          "Prompt + protocol versioning",
          "A/B test escalation rates"
        ],
        "performanceMetrics": [
          "Protocol adherence",
          "False reassurance rate",
          "Escalation precision",
          "CSAT",
          "Time-to-route"
        ],
        "evaluationLoop": "Simulated patient scripts + clinician review of edge cases; monitor live escalations daily.",
        "challenges": [
          "Medical liability",
          "Demographic bias",
          "Emergency miss risk",
          "Regulatory review"
        ],
        "techStack": [
          "Conversational orchestration",
          "Knowledge base",
          "CRM/scheduling APIs",
          "Safety monitoring"
        ],
        "examples": [
          "Nurse-line digital front door",
          "Post-op symptom checkers",
          "Telehealth intake bots"
        ],
        "relatedUseCases": [
          "healthcare-clinical-notes-summarization",
          "customer-service-chatbot"
        ],
        "algorithmDetails": [
          {
            "name": "Decision trees / protocol graphs",
            "benefit": "In Patient Symptom Triage Chatbot (Healthcare · Patient Engagement), In a Large Language Model + Rules Engine setup, Represent clinical or operational pathways as explicit graphs for simulation and compliance checking. Easier to audit than black-box models alone. Combine learned predictions with protocol constraints for safe recommendations."
          },
          {
            "name": "Intent classification",
            "benefit": "In Patient Symptom Triage Chatbot (Healthcare · Patient Engagement), In a Large Language Model + Rules Engine setup, Routes user utterances to the right skill, department, or workflow—foundation of chatbots and IVR. High accuracy on top intents cuts misroutes and handle time. Continuously retrain on production misclassification logs."
          },
          {
            "name": "RAG retrieval",
            "benefit": "In Patient Symptom Triage Chatbot (Healthcare · Patient Engagement), In a Large Language Model + Rules Engine setup, The retrieval stage of RAG—chunking, embedding, filtering, and reranking source passages. Quality here dominates end-to-end answer accuracy. Measure recall@k and citation faithfulness independently from generation."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Patient Symptom Triage Chatbot pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Healthcare commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Nurse-line digital front door; Post-op symptom checkers; Telehealth intake bots",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Patient Symptom Triage Chatbot.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "healthcare-drug-interaction-checker",
        "title": "Drug Interaction & Medication Safety Checker",
        "domain": "Healthcare",
        "subdomain": "Pharmacy / Clinical Decision Support",
        "tags": [
          "knowledge graph",
          "NLP",
          "safety",
          "structured data"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Detect dangerous drug–drug and drug–condition interactions from medication lists and notes.",
        "businessValue": "Prevent adverse drug events and support safer prescribing.",
        "problem": "Polypharmacy makes manual interaction checking incomplete and error-prone.",
        "whyAiFit": "Combining structured drug knowledge graphs with NLP extraction catches interactions humans miss.",
        "solution": "Extract meds, query interaction knowledge bases, and explain severity with citations.",
        "architecture": {
          "type": "Hybrid classical rules + LLM explanation",
          "pipeline": [
            {
              "step": "Ingestion",
              "detail": "Medication list + free-text notes",
              "kind": "input"
            },
            {
              "step": "Entity Extraction",
              "detail": "Normalize drug names to RxNorm/ATC",
              "kind": "process"
            },
            {
              "step": "Knowledge Lookup",
              "detail": "Query interaction DB / graph",
              "kind": "process"
            },
            {
              "step": "Severity Ranking",
              "detail": "Score clinical risk levels",
              "kind": "process"
            },
            {
              "step": "Explanation",
              "detail": "LLM generates clinician-facing rationale",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text / Tabular",
          "format": "Medication list, EHR Rx orders, notes",
          "notes": "Include allergies and conditions."
        },
        "output": {
          "type": "Structured JSON",
          "format": "Interaction pairs, severity, evidence links",
          "notes": "Pharmacist review for critical alerts."
        },
        "modelRecommendation": {
          "category": "NLP Entity Extraction + Knowledge Graph + LLM",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Healthcare; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit nlp entity extraction + knowledge graph + llm workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a nlp entity extraction + knowledge graph + llm pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "NER confidence threshold",
          "Interaction severity cutoff",
          "Explanation temperature ~0.2"
        ],
        "algorithms": [
          "Named entity recognition",
          "Graph traversal",
          "Severity scoring rules"
        ],
        "optimizationTechniques": [
          "Drug synonym dictionaries",
          "Alert fatigue tuning",
          "Caching common regimens"
        ],
        "performanceMetrics": [
          "Precision/recall of interactions",
          "Critical miss rate",
          "Alert acceptance rate",
          "Latency"
        ],
        "evaluationLoop": "Gold interaction sets from pharmacy experts; monitor overridden alerts in production.",
        "challenges": [
          "Incomplete medication histories",
          "Alert fatigue",
          "Regional formulary differences",
          "HIPAA"
        ],
        "techStack": [
          "Drug knowledge API",
          "EHR integration",
          "Alert UI",
          "Audit logging"
        ],
        "examples": [
          "E-prescribing CDS alerts",
          "Hospital med-rec assist",
          "Retail pharmacy safety checks"
        ],
        "relatedUseCases": [
          "healthcare-clinical-notes-summarization",
          "healthcare-diagnostic-imaging-assist"
        ],
        "algorithmDetails": [
          {
            "name": "Named entity recognition",
            "benefit": "In Drug Interaction & Medication Safety Checker (Healthcare · Pharmacy / Clinical Decision Support), In a NLP Entity Extraction + Knowledge Graph + LLM setup, Labels people, organizations, locations, and domain terms in text streams. Foundation for redaction, linking, and retrieval filters. Evaluate per-entity F1 on representative dialects and OCR noise."
          },
          {
            "name": "Graph traversal",
            "benefit": "In Drug Interaction & Medication Safety Checker (Healthcare · Pharmacy / Clinical Decision Support), In a NLP Entity Extraction + Knowledge Graph + LLM setup, Walks knowledge or dependency graphs to gather multi-hop context for QA and planning. Limits hallucination by retrieving connected facts before generation. Cap depth and apply cycle detection for performance."
          },
          {
            "name": "Severity scoring rules",
            "benefit": "In Drug Interaction & Medication Safety Checker (Healthcare · Pharmacy / Clinical Decision Support), In a NLP Entity Extraction + Knowledge Graph + LLM setup, Maps detections to priority tiers (P1–P4) using explicit thresholds and business impact. Ensures SOC and ops teams handle critical issues first. Review rules quarterly as threat landscape evolves."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Drug Interaction & Medication Safety Checker pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Healthcare commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: E-prescribing CDS alerts; Hospital med-rec assist; Retail pharmacy safety checks",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Drug Interaction & Medication Safety Checker.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "healthcare-ambient-clinical-scribe",
        "title": "Ambient Clinical Scribe",
        "domain": "Healthcare",
        "subdomain": "Clinical Documentation",
        "tags": [
          "2026",
          "production AI",
          "clinical documentation",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Turn consented clinician-patient conversations into structured, reviewable clinical notes.",
        "businessValue": "Reduces cycle time and decision friction in clinical documentation while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented clinical encounters under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized clinical encounters, retrieve relevant evidence, apply task-specific models and rules, then produce a cited FHIR/EHR for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved FHIR/EHR and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify clinical encounters; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "FHIR/EHR",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal clinical documentation pilot with expert review",
          "Controlled rollout using clinical encounters",
          "Human-approved FHIR/EHR integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Healthcare; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Ambient Clinical Scribe (Healthcare · Clinical Documentation), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In Ambient Clinical Scribe (Healthcare · Clinical Documentation), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In Ambient Clinical Scribe (Healthcare · Clinical Documentation), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In Ambient Clinical Scribe (Healthcare · Clinical Documentation), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Ambient documentation",
            "company": "Abridge and UPMC",
            "description": "Abridge expanded ambient clinical documentation deployments with UPMC, illustrating clinician-reviewed note generation integrated into care workflows.",
            "period": "2024-2025"
          },
          {
            "name": "Dragon Copilot",
            "company": "Microsoft",
            "description": "Microsoft announced Dragon Copilot for clinical documentation and workflow assistance, reinforcing the need for EHR integration and clinician sign-off.",
            "period": "2025"
          },
          {
            "name": "Ambient AI",
            "company": "Suki",
            "description": "Suki continued deploying ambient documentation tools for clinician workflows, with emphasis on reducing documentation burden.",
            "period": "2024-2025"
          }
        ]
      }
    ],
    "hr.json": [
      {
        "id": "hr-resume-screening",
        "title": "Resume Screening Assist",
        "domain": "HR & Recruitment",
        "subdomain": "Talent Acquisition",
        "tags": [
          "document AI",
          "matching",
          "fairness"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Extract job-relevant qualifications and rank applications for recruiter review.",
        "businessValue": "Reduce administrative screening time while making evaluation criteria more consistent.",
        "problem": "Recruiters must review many differently formatted resumes under time pressure.",
        "whyAiFit": "Document extraction and semantic matching organize evidence against an explicit role rubric.",
        "solution": "Parse resumes, map evidence to approved requirements, rank with explanations, and keep recruiter decisions authoritative.",
        "architecture": {
          "type": "Document extraction + human-reviewed ranking",
          "pipeline": [
            {
              "step": "Application Intake",
              "detail": "Ingest resume and voluntary application fields",
              "kind": "input"
            },
            {
              "step": "Document Parse",
              "detail": "Extract skills, experience, education, and evidence spans",
              "kind": "process"
            },
            {
              "step": "Rubric Match",
              "detail": "Compare only approved job-related criteria",
              "kind": "process"
            },
            {
              "step": "Recruiter Queue",
              "detail": "Present ranked candidates and explanations for review",
              "kind": "process"
            },
            {
              "step": "Audit",
              "detail": "Log decisions, overrides, and fairness monitoring data",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Document / Text",
          "format": "Resume PDF/DOCX and job rubric",
          "notes": "Exclude protected attributes and sensitive proxies."
        },
        "output": {
          "type": "Recruiter assist",
          "format": "Structured profile, match evidence, confidence",
          "notes": "No automatic rejection or hiring decision."
        },
        "modelRecommendation": {
          "category": "Document AI + Semantic Matching",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for HR & Recruitment; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a document ai + semantic matching pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Minimum qualification rules",
          "Ranking cutoff",
          "Anonymization settings",
          "Confidence threshold"
        ],
        "algorithms": [
          "Named entity recognition",
          "Semantic similarity",
          "Learning-to-rank"
        ],
        "optimizationTechniques": [
          "Blind-review mode",
          "Bias audits",
          "Human override capture"
        ],
        "performanceMetrics": [
          "Recruiter time saved",
          "Qualified-candidate recall",
          "Override rate",
          "Adverse-impact indicators"
        ],
        "evaluationLoop": "Evaluate on recruiter-adjudicated samples and recurring fairness audits.",
        "challenges": [
          "Historical hiring bias",
          "Resume format variance",
          "Protected-class proxies",
          "Legal requirements"
        ],
        "techStack": [
          "ATS connector",
          "Document parser",
          "Secure model service",
          "Audit log"
        ],
        "examples": [
          "High-volume campus recruiting",
          "Internal mobility matching",
          "Contractor intake"
        ],
        "relatedUseCases": [
          "hr-interview-assistant",
          "hr-attrition-prediction"
        ],
        "algorithmDetails": [
          {
            "name": "Named entity recognition",
            "benefit": "In Resume Screening Assist (HR & Recruitment · Talent Acquisition), In a Document AI + Semantic Matching setup, Labels people, organizations, locations, and domain terms in text streams. Foundation for redaction, linking, and retrieval filters. Evaluate per-entity F1 on representative dialects and OCR noise."
          },
          {
            "name": "Semantic similarity",
            "benefit": "In Resume Screening Assist (HR & Recruitment · Talent Acquisition), In a Document AI + Semantic Matching setup, Scores how alike two texts or items are—used for dedup, clustering, and matching. Choose embedding models trained on your domain language. Threshold per use case after precision/recall tradeoff study."
          },
          {
            "name": "Learning-to-rank",
            "benefit": "In Resume Screening Assist (HR & Recruitment · Talent Acquisition), In a Document AI + Semantic Matching setup, Orders search results by relevance labels—better than raw cosine for product, talent, and legal search. Pairwise and listwise losses optimize user clicks and conversions. Refresh with click logs and editorial judgments."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Resume Screening Assist pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in HR & Recruitment commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: High-volume campus recruiting; Internal mobility matching; Contractor intake",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Resume Screening Assist.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "hr-interview-assistant",
        "title": "Interview Preparation Assistant",
        "domain": "HR & Recruitment",
        "subdomain": "Talent Acquisition",
        "tags": [
          "LLM",
          "interviews",
          "structured hiring"
        ],
        "difficulty": "Beginner",
        "buildComplexity": "Low",
        "summary": "Help interviewers create structured, role-relevant questions and scorecard prompts.",
        "businessValue": "Improve interview consistency and reduce preparation effort.",
        "problem": "Unstructured interviews yield uneven evidence and increase interviewer bias.",
        "whyAiFit": "LLMs can draft question banks from a competency rubric without deciding who to hire.",
        "solution": "Generate approved questions, behavioral probes, and note templates; interviewers conduct and score interviews.",
        "architecture": {
          "type": "Grounded LLM authoring workflow",
          "pipeline": [
            {
              "step": "Role Brief",
              "detail": "Load competencies, seniority, and legal interview guidance",
              "kind": "input"
            },
            {
              "step": "Question Draft",
              "detail": "Generate behavioral and technical question candidates",
              "kind": "process"
            },
            {
              "step": "Policy Check",
              "detail": "Filter prohibited or irrelevant questions",
              "kind": "process"
            },
            {
              "step": "Interviewer Review",
              "detail": "Select and tailor a structured scorecard",
              "kind": "process"
            },
            {
              "step": "Feedback Capture",
              "detail": "Store interviewer notes and rubric scores",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text",
          "format": "Job description, competency rubric, interview format",
          "notes": "Do not use candidate protected data."
        },
        "output": {
          "type": "Interview kit",
          "format": "Questions, probes, scorecard, and note template",
          "notes": "Hiring panel owns all evaluation."
        },
        "modelRecommendation": {
          "category": "Large Language Model",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for HR & Recruitment; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Temperature",
          "Question count",
          "Interview duration",
          "Competency weights"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Structured output generation",
          "Policy classification"
        ],
        "optimizationTechniques": [
          "Reusable question library",
          "Prompt templates",
          "Policy linting"
        ],
        "performanceMetrics": [
          "Interviewer adoption",
          "Question relevance rating",
          "Scorecard completion",
          "Policy incidents"
        ],
        "evaluationLoop": "HR and legal review question sets; sample interviewer feedback after each hiring cycle.",
        "challenges": [
          "Biased phrasing",
          "Illegal questions",
          "Over-reliance on generated scripts",
          "Confidentiality"
        ],
        "techStack": [
          "ATS",
          "Competency knowledge base",
          "LLM gateway",
          "Interview scorecard UI"
        ],
        "examples": [
          "Panel interview kits",
          "Technical interview guides",
          "Manager training"
        ],
        "relatedUseCases": [
          "hr-resume-screening",
          "software-code-assistant"
        ],
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Interview Preparation Assistant (HR & Recruitment · Talent Acquisition), In a Large Language Model setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Structured output generation",
            "benefit": "In Interview Preparation Assistant (HR & Recruitment · Talent Acquisition), In a Large Language Model setup, Same intent as structured generation—typed fields for machine consumption. Validate with JSON Schema and repair loops on failure. Log invalid attempts for prompt tuning."
          },
          {
            "name": "Policy classification",
            "benefit": "In Interview Preparation Assistant (HR & Recruitment · Talent Acquisition), In a Large Language Model setup, Maps free-text or metadata to policy categories for routing and enforcement. Speeds content moderation and internal policy helpdesks. Maintain taxonomy versioning when regulations change."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Interview Preparation Assistant pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in HR & Recruitment commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Panel interview kits; Technical interview guides; Manager training",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Interview Preparation Assistant.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "hr-attrition-prediction",
        "title": "Workforce Attrition Risk Analysis",
        "domain": "HR & Recruitment",
        "subdomain": "People Analytics",
        "tags": [
          "tabular ML",
          "retention",
          "privacy"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Identify workforce-level retention risks and drivers for HR-led intervention planning.",
        "businessValue": "Support proactive retention investment and workforce continuity.",
        "problem": "Attrition outcomes are costly, but managers often see risk only after resignation.",
        "whyAiFit": "Calibrated models can identify patterns across tenure, workload, mobility, and engagement signals.",
        "solution": "Produce aggregated and access-controlled risk insights with interventions owned by HR, not automated personnel actions.",
        "architecture": {
          "type": "Governed tabular ML analytics",
          "pipeline": [
            {
              "step": "Governed Data Load",
              "detail": "Use approved HRIS, engagement, and mobility data",
              "kind": "input"
            },
            {
              "step": "Feature Controls",
              "detail": "Minimize data and exclude sensitive or prohibited features",
              "kind": "process"
            },
            {
              "step": "Risk Modeling",
              "detail": "Estimate attrition likelihood over a defined horizon",
              "kind": "process"
            },
            {
              "step": "Driver Analysis",
              "detail": "Provide aggregate, interpretable contributing factors",
              "kind": "process"
            },
            {
              "step": "HR Review",
              "detail": "Plan equitable, voluntary retention interventions",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Tabular / HRIS",
          "format": "Pseudonymized employee history and aggregate surveys",
          "notes": "Strict role-based access and retention controls."
        },
        "output": {
          "type": "Risk insights",
          "format": "Aggregated cohort risk, calibrated scores, driver summaries",
          "notes": "Do not trigger punitive action."
        },
        "modelRecommendation": {
          "category": "Interpretable Tabular Classification",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for HR & Recruitment; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit interpretable tabular classification workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a interpretable tabular classification pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Prediction horizon",
          "Minimum cohort size",
          "Calibration method",
          "Access controls"
        ],
        "algorithms": [
          "Survival analysis",
          "Gradient boosting",
          "Feature attribution"
        ],
        "optimizationTechniques": [
          "Temporal validation",
          "Cohort aggregation",
          "Fairness constraints"
        ],
        "performanceMetrics": [
          "Calibration",
          "Recall at intervention capacity",
          "Retention lift",
          "Fairness gaps"
        ],
        "evaluationLoop": "Use time-split validation and assess intervention outcomes by cohort.",
        "challenges": [
          "Privacy",
          "Self-fulfilling decisions",
          "Historical bias",
          "Small-group re-identification"
        ],
        "techStack": [
          "Governed HR warehouse",
          "Feature store",
          "BI dashboard",
          "Access audit logs"
        ],
        "examples": [
          "Workforce planning",
          "Cohort retention programs",
          "Succession-risk analysis"
        ],
        "relatedUseCases": [
          "hr-resume-screening",
          "marketing-audience-targeting"
        ],
        "algorithmDetails": [
          {
            "name": "Survival analysis",
            "benefit": "In Workforce Attrition Risk Analysis (HR & Recruitment · People Analytics), In an Interpretable Tabular Classification setup, Models time-to-event (churn, failure, default) with censoring—better than binary labels. Produces hazard curves for intervention timing. Report concordance and calibration on held-out cohorts."
          },
          {
            "name": "Gradient boosting",
            "benefit": "In Workforce Attrition Risk Analysis (HR & Recruitment · People Analytics), In an Interpretable Tabular Classification setup, Ensemble of decision trees excels on tabular data with mixed types, missing values, and nonlinear interactions. Strong default for fraud, credit, churn, and yield prediction with SHAP explainability. Use monotonic constraints when business rules require directional consistency."
          },
          {
            "name": "Feature attribution",
            "benefit": "In Workforce Attrition Risk Analysis (HR & Recruitment · People Analytics), In an Interpretable Tabular Classification setup, Explains which inputs drove a prediction (SHAP, integrated gradients) for regulator and customer trust. Required in credit, healthcare triage, and underwriting assist. Present attributions in reviewer UI, not logs only."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Workforce Attrition Risk Analysis pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in HR & Recruitment commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Workforce planning; Cohort retention programs; Succession-risk analysis",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Workforce Attrition Risk Analysis.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "hr-ai-workforce-planning",
        "title": "AI Workforce Planning",
        "domain": "HR & Recruitment",
        "subdomain": "Strategic Workforce Planning",
        "tags": [
          "2026",
          "production AI",
          "strategic workforce planning",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Forecast skills demand and workforce scenarios with transparent, fairness-reviewed recommendations.",
        "businessValue": "Reduces cycle time and decision friction in strategic workforce planning while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented HRIS, skills, and demand plans under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized HRIS, skills, and demand plans, retrieve relevant evidence, apply task-specific models and rules, then produce a cited workforce scenario for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved workforce scenario and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify HRIS, skills, and demand plans; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "workforce scenario",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal strategic workforce planning pilot with expert review",
          "Controlled rollout using HRIS, skills, and demand plans",
          "Human-approved workforce scenario integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for HR & Recruitment; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In AI Workforce Planning (HR & Recruitment · Strategic Workforce Planning), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In AI Workforce Planning (HR & Recruitment · Strategic Workforce Planning), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In AI Workforce Planning (HR & Recruitment · Strategic Workforce Planning), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In AI Workforce Planning (HR & Recruitment · Strategic Workforce Planning), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Workday Illuminate",
            "company": "Workday",
            "description": "Workday introduced Illuminate capabilities across HR workflows, including skills and workforce intelligence applications.",
            "period": "2024-2025"
          },
          {
            "name": "Skills intelligence",
            "company": "SAP SuccessFactors",
            "description": "SAP has developed skills and talent intelligence capabilities that support internal mobility and workforce planning.",
            "period": "2024-2025"
          },
          {
            "name": "Talent intelligence",
            "company": "LinkedIn",
            "description": "LinkedIn has continued to publish AI-enabled talent and skills products that inform labor-market and workforce insights.",
            "period": "2024-2026"
          }
        ]
      }
    ],
    "insurance.json": [
      {
        "id": "insurance-claims-automation",
        "title": "Claims Intake Automation",
        "domain": "Insurance",
        "subdomain": "Claims Operations",
        "tags": [
          "document AI",
          "workflow",
          "classification"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Extract claim information from submitted documents and route straightforward cases for adjuster review.",
        "businessValue": "Reduce intake cycle time and data-entry errors while preserving adjuster authority.",
        "problem": "Claims arrive in varied forms and agents spend time rekeying documents into claims systems.",
        "whyAiFit": "Document AI extracts structured fields and classifiers identify missing information or appropriate workflows.",
        "solution": "Ingest documents, extract and validate fields, identify missing evidence, and create a reviewable claim record.",
        "architecture": {
          "type": "Document intelligence workflow",
          "pipeline": [
            {
              "step": "Claim Intake",
              "detail": "Receive forms, photos, correspondence, and FNOL data",
              "kind": "input"
            },
            {
              "step": "Document Extraction",
              "detail": "OCR and extract policy, loss, claimant, and damage fields",
              "kind": "process"
            },
            {
              "step": "Validation",
              "detail": "Cross-check policy coverage, required documents, and data consistency",
              "kind": "process"
            },
            {
              "step": "Workflow Route",
              "detail": "Assign to appropriate adjuster queue or request information",
              "kind": "process"
            },
            {
              "step": "Adjuster Review",
              "detail": "Adjuster verifies and advances the claim",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Documents / Images",
          "format": "FNOL forms, PDFs, photos, emails, policy context",
          "notes": "Encrypt sensitive claimant information."
        },
        "output": {
          "type": "Claim intake record",
          "format": "Structured fields, confidence, missing items, route",
          "notes": "No automatic coverage determination."
        },
        "modelRecommendation": {
          "category": "Document AI + Classification",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Insurance; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit document ai + classification workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a document ai + classification pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Field confidence",
          "Required-document rules",
          "Routing threshold",
          "Human-review threshold"
        ],
        "algorithms": [
          "OCR",
          "Layout extraction",
          "Entity resolution",
          "Text classification"
        ],
        "optimizationTechniques": [
          "Human validation queues",
          "Template detection",
          "Evidence highlighting"
        ],
        "performanceMetrics": [
          "Field accuracy",
          "Straight-through intake rate",
          "Cycle time",
          "Adjuster correction rate"
        ],
        "evaluationLoop": "Measure against manually verified claims and monitor accuracy by document type.",
        "challenges": [
          "Poor scans",
          "Fraudulent documents",
          "Policy complexity",
          "Sensitive PII"
        ],
        "techStack": [
          "Claims platform",
          "OCR service",
          "Document store",
          "Workflow engine"
        ],
        "examples": [
          "Auto FNOL",
          "Property-damage intake",
          "Medical-bill indexing"
        ],
        "relatedUseCases": [
          "insurance-fraud-claims",
          "insurance-underwriting-assist"
        ],
        "algorithmDetails": [
          {
            "name": "OCR",
            "benefit": "In Claims Intake Automation (Insurance · Claims Operations), In a Document AI + Classification setup, Converts scanned text and photos to machine-readable strings—gateway for document AI. Use modern OCR with layout awareness for tables and handwriting where needed. Measure character error rate by document type."
          },
          {
            "name": "Layout extraction",
            "benefit": "In Claims Intake Automation (Insurance · Claims Operations), In a Document AI + Classification setup, Recovers reading order, tables, and blocks from complex PDFs for downstream QA and extraction. Vision-language layout models outperform plain OCR on forms. Preserve bounding boxes for auditor click-through."
          },
          {
            "name": "Entity resolution",
            "benefit": "In Claims Intake Automation (Insurance · Claims Operations), In a Document AI + Classification setup, Determines when records refer to the same real-world entity despite typos and variants. Critical for customer 360, claims linking, and supplier deduplication. Probabilistic matching with human adjudication on borderline pairs."
          },
          {
            "name": "Text classification",
            "benefit": "In Claims Intake Automation (Insurance · Claims Operations), In a Document AI + Classification setup, Assigns categories to documents, tickets, or messages at scale. Foundation for routing, moderation, and analytics. Monitor per-class precision when classes are imbalanced."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Claims Intake Automation pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Insurance commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Auto FNOL; Property-damage intake; Medical-bill indexing",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Claims Intake Automation.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "insurance-fraud-claims",
        "title": "Claims Fraud Detection",
        "domain": "Insurance",
        "subdomain": "Special Investigations",
        "tags": [
          "fraud detection",
          "graph analytics",
          "anomaly detection"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Prioritize claims for fraud investigation using claim, network, and behavioral signals.",
        "businessValue": "Increase investigator efficiency and reduce leakage without unfairly delaying legitimate claims.",
        "problem": "Fraud patterns span entities and evolve faster than manual rules alone.",
        "whyAiFit": "Supervised, anomaly, and graph models identify suspicious combinations and connected entities.",
        "solution": "Score claims, link related parties and providers, present evidence to SIU, and ensure human adjudication.",
        "architecture": {
          "type": "Hybrid fraud-risk analytics",
          "pipeline": [
            {
              "step": "Claims Data",
              "detail": "Load claim, policy, payment, provider, and interaction events",
              "kind": "input"
            },
            {
              "step": "Entity Resolution",
              "detail": "Link parties, addresses, devices, vehicles, and providers",
              "kind": "process"
            },
            {
              "step": "Risk Modeling",
              "detail": "Combine supervised fraud score, anomaly score, and graph signals",
              "kind": "process"
            },
            {
              "step": "Investigator Queue",
              "detail": "Prioritize cases with reason codes and evidence",
              "kind": "process"
            },
            {
              "step": "Disposition Feedback",
              "detail": "Use adjudicated outcomes for monitoring and retraining",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Tabular / Graph",
          "format": "Claims, policies, parties, payments, provider and device data",
          "notes": "Use governed, legally permitted data sources."
        },
        "output": {
          "type": "Investigation priority",
          "format": "Risk score, linked entities, evidence, recommended queue",
          "notes": "Never deny a claim solely from model output."
        },
        "modelRecommendation": {
          "category": "Fraud Classification + Graph Analytics",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Insurance; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit fraud classification + graph analytics workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a fraud classification + graph analytics pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Investigation capacity",
          "Risk threshold",
          "Graph depth",
          "Outcome-label delay"
        ],
        "algorithms": [
          "Gradient boosting",
          "Entity resolution",
          "Graph analytics",
          "Anomaly detection"
        ],
        "optimizationTechniques": [
          "Cost-sensitive learning",
          "Temporal validation",
          "Feedback-delay handling"
        ],
        "performanceMetrics": [
          "Fraud dollars identified",
          "Precision at k",
          "Investigator yield",
          "False-positive impact"
        ],
        "evaluationLoop": "Backtest on adjudicated cases and audit differential treatment across relevant groups.",
        "challenges": [
          "Label bias",
          "Adaptive fraudsters",
          "Entity-resolution error",
          "Customer harm"
        ],
        "techStack": [
          "Claims warehouse",
          "Graph database",
          "Model registry",
          "SIU case management"
        ],
        "examples": [
          "Provider fraud",
          "Staged accident rings",
          "Duplicate-claim detection"
        ],
        "relatedUseCases": [
          "insurance-claims-automation",
          "cybersecurity-anomaly-detection"
        ],
        "algorithmDetails": [
          {
            "name": "Gradient boosting",
            "benefit": "In Claims Fraud Detection (Insurance · Special Investigations), In a Fraud Classification + Graph Analytics setup, Ensemble of decision trees excels on tabular data with mixed types, missing values, and nonlinear interactions. Strong default for fraud, credit, churn, and yield prediction with SHAP explainability. Use monotonic constraints when business rules require directional consistency."
          },
          {
            "name": "Entity resolution",
            "benefit": "In Claims Fraud Detection (Insurance · Special Investigations), In a Fraud Classification + Graph Analytics setup, Determines when records refer to the same real-world entity despite typos and variants. Critical for customer 360, claims linking, and supplier deduplication. Probabilistic matching with human adjudication on borderline pairs."
          },
          {
            "name": "Graph analytics",
            "benefit": "In Claims Fraud Detection (Insurance · Special Investigations), In a Fraud Classification + Graph Analytics setup, Computes centrality, communities, and paths over relationship data—suppliers, citations, accounts. Surfaces hidden dependencies in supply chain and financial crime. Combine with time-aware edges for evolving networks."
          },
          {
            "name": "Anomaly detection",
            "benefit": "In Claims Fraud Detection (Insurance · Special Investigations), In a Fraud Classification + Graph Analytics setup, Flags transactions, sensor readings, or behaviors that deviate from learned normal patterns—critical when fraud and attacks are rare. Unsupervised methods surface unknown unknowns; supervised labels improve precision on known attack types. Tune thresholds by business cost of false positives vs missed incidents."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Claims Fraud Detection pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Insurance commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Provider fraud; Staged accident rings; Duplicate-claim detection",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Claims Fraud Detection.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "insurance-underwriting-assist",
        "title": "Underwriting Assistant",
        "domain": "Insurance",
        "subdomain": "Underwriting",
        "tags": [
          "RAG",
          "document AI",
          "risk assessment"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Summarize submission information and surface underwriting-relevant evidence for human underwriters.",
        "businessValue": "Reduce submission review time and improve consistency while retaining accountable underwriting judgment.",
        "problem": "Underwriters synthesize lengthy submissions, inspections, and guidelines under time pressure.",
        "whyAiFit": "Document extraction and grounded retrieval can organize information and identify guideline questions.",
        "solution": "Extract submission facts, retrieve current guidelines, summarize evidence and gaps, and leave accept/decline/pricing decisions to underwriters.",
        "architecture": {
          "type": "Document AI + guideline RAG",
          "pipeline": [
            {
              "step": "Submission Intake",
              "detail": "Ingest applications, schedules, inspections, and correspondence",
              "kind": "input"
            },
            {
              "step": "Fact Extraction",
              "detail": "Extract exposures, limits, locations, and risk controls with evidence",
              "kind": "process"
            },
            {
              "step": "Guideline Retrieval",
              "detail": "Fetch versioned underwriting guidelines and appetite rules",
              "kind": "process"
            },
            {
              "step": "Underwriter Brief",
              "detail": "Present summary, gaps, and questions with citations",
              "kind": "process"
            },
            {
              "step": "Human Decision",
              "detail": "Underwriter determines terms, pricing, and disposition",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Documents / Tabular",
          "format": "Submission documents, inspection reports, policy data",
          "notes": "Maintain evidence and guideline versions."
        },
        "output": {
          "type": "Underwriter brief",
          "format": "Extracted facts, guideline citations, missing information",
          "notes": "No automated bind, price, or decline."
        },
        "modelRecommendation": {
          "category": "Document AI + Large Language Model with RAG",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Insurance; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit document ai + large language model with rag workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a document ai + large language model with rag pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Extraction confidence",
          "Guideline version",
          "Retrieval top-k",
          "Escalation threshold"
        ],
        "algorithms": [
          "Document extraction",
          "Retrieval-augmented generation",
          "Rules evaluation"
        ],
        "optimizationTechniques": [
          "Evidence citations",
          "Confidence-based review",
          "Version-pinned guidelines"
        ],
        "performanceMetrics": [
          "Extraction accuracy",
          "Underwriter time saved",
          "Citation accuracy",
          "Override rate"
        ],
        "evaluationLoop": "Use historical submissions with underwriter review and regularly audit guideline changes.",
        "challenges": [
          "Regulatory compliance",
          "Data quality",
          "Proxy bias",
          "Guideline staleness"
        ],
        "techStack": [
          "Underwriting workbench",
          "Document store",
          "Guideline KB",
          "Audit trail"
        ],
        "examples": [
          "Commercial property submissions",
          "Renewal preparation",
          "Risk-control questionnaires"
        ],
        "relatedUseCases": [
          "insurance-claims-automation",
          "real-estate-valuation"
        ],
        "algorithmDetails": [
          {
            "name": "Document extraction",
            "benefit": "In Underwriting Assistant (Insurance · Underwriting), In a Document AI + Large Language Model with RAG setup, Pulls structured fields from PDFs, scans, and forms using layout-aware models and OCR. Handles semi-structured invoices, policies, and lab reports. Human-verify low-confidence fields before downstream automation."
          },
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Underwriting Assistant (Insurance · Underwriting), In a Document AI + Large Language Model with RAG setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Rules evaluation",
            "benefit": "In Underwriting Assistant (Insurance · Underwriting), In a Document AI + Large Language Model with RAG setup, Deterministic checks (regex, policy DSL, eligibility math) alongside ML for legally required logic. ML proposes; rules veto or approve for auditability. Document rule precedence clearly."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Underwriting Assistant pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Insurance commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Commercial property submissions; Renewal preparation; Risk-control questionnaires",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Underwriting Assistant.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      }
    ],
    "legal.json": [
      {
        "id": "legal-contract-analysis",
        "title": "Contract Clause Analysis & Risk Flagging",
        "domain": "Legal",
        "subdomain": "Contract Lifecycle",
        "tags": [
          "NLP",
          "RAG",
          "document AI",
          "high-stakes"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Extract key clauses, compare to playbooks, and flag risky deviations in contracts.",
        "businessValue": "Accelerate legal review cycles and reduce missed unfavorable terms.",
        "problem": "Manual contract review does not scale across high deal volumes.",
        "whyAiFit": "LLMs with RAG over playbooks can classify clauses and explain deviations with citations.",
        "solution": "Parse contracts, retrieve playbook rules, score risk, and produce redline suggestions for attorneys.",
        "architecture": {
          "type": "RAG + structured extraction with human attorney review",
          "pipeline": [
            {
              "step": "Document Intake",
              "detail": "PDF/DOCX contracts",
              "kind": "input"
            },
            {
              "step": "Segmentation",
              "detail": "Clause/section splitting",
              "kind": "process"
            },
            {
              "step": "Playbook Retrieval",
              "detail": "Match against approved positions",
              "kind": "process"
            },
            {
              "step": "Risk Scoring",
              "detail": "Flag missing/nonstandard clauses",
              "kind": "process"
            },
            {
              "step": "Attorney Review",
              "detail": "Counsel accepts or edits suggestions",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Document / Text",
          "format": "PDF, DOCX",
          "notes": "Scanned PDFs need OCR first."
        },
        "output": {
          "type": "Structured JSON + annotations",
          "format": "Clause map, risk flags, suggested language",
          "notes": "Attorney remains decision-maker."
        },
        "modelRecommendation": {
          "category": "Large Language Model + Document AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Legal; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model + document ai workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model + document ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Temperature ~0.1",
          "Chunk by clause",
          "Playbook version",
          "Confidence thresholds"
        ],
        "algorithms": [
          "Clause classification",
          "Semantic similarity",
          "Named entity extraction"
        ],
        "optimizationTechniques": [
          "Playbook prompt templates",
          "Citation enforcement",
          "Caching similar clause patterns"
        ],
        "performanceMetrics": [
          "Clause detection F1",
          "Risky-clause recall",
          "Attorney edit rate",
          "Review time saved"
        ],
        "evaluationLoop": "Gold annotated contracts; blind attorney agreement studies; sample live reviews weekly.",
        "challenges": [
          "Hallucinated clauses",
          "Jurisdiction variance",
          "Confidentiality",
          "Privilege concerns"
        ],
        "techStack": [
          "Secure document store",
          "OCR",
          "Vector KB of playbooks",
          "Contract UI with track-changes"
        ],
        "examples": [
          "NDA review bots",
          "Vendor MSA risk scoring",
          "Lease abstraction"
        ],
        "relatedUseCases": [
          "legal-research-assistant",
          "legal-compliance-monitoring",
          "finance-document-extraction"
        ],
        "algorithmDetails": [
          {
            "name": "Clause classification",
            "benefit": "In Contract Clause Analysis & Risk Flagging (Legal · Contract Lifecycle), In a Large Language Model + Document AI setup, Assigns contract clauses to obligation types (liability, termination, data processing) for faster review and obligation registers. Fine-tuned transformers outperform keyword rules on varied drafting styles. Outputs feed risk scoring and playbooks for negotiators."
          },
          {
            "name": "Semantic similarity",
            "benefit": "In Contract Clause Analysis & Risk Flagging (Legal · Contract Lifecycle), In a Large Language Model + Document AI setup, Scores how alike two texts or items are—used for dedup, clustering, and matching. Choose embedding models trained on your domain language. Threshold per use case after precision/recall tradeoff study."
          },
          {
            "name": "Named entity extraction",
            "benefit": "In Contract Clause Analysis & Risk Flagging (Legal · Contract Lifecycle), In a Large Language Model + Document AI setup, Same family as NER—pulls typed spans for indexing, compliance, and graph construction. Fine-tune on domain corpora for legal and clinical entities. Link to knowledge bases for disambiguation."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Contract Clause Analysis & Risk Flagging pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Legal commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: NDA review bots; Vendor MSA risk scoring; Lease abstraction",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Contract Clause Analysis & Risk Flagging.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "legal-research-assistant",
        "title": "Legal Research Assistant",
        "domain": "Legal",
        "subdomain": "Research",
        "tags": [
          "RAG",
          "agents",
          "citation"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Answer legal research questions with cited statutes, cases, and secondary sources.",
        "businessValue": "Speed associate research while improving citation discipline.",
        "problem": "Legal research is time-consuming; generic LLMs invent case citations.",
        "whyAiFit": "RAG over trusted legal corpora plus citation verification tools reduces hallucination risk.",
        "solution": "Agent retrieves authorities, synthesizes memo drafts, and verifies citations before delivery.",
        "architecture": {
          "type": "RAG + citation-verification agent",
          "pipeline": [
            {
              "step": "Question Intake",
              "detail": "Research query + jurisdiction",
              "kind": "input"
            },
            {
              "step": "Corpus Retrieval",
              "detail": "Cases, statutes, treatises",
              "kind": "process"
            },
            {
              "step": "Synthesis",
              "detail": "Draft memo with citations",
              "kind": "process"
            },
            {
              "step": "Citation Check",
              "detail": "Verify authorities exist and support claims",
              "kind": "process"
            },
            {
              "step": "Attorney Polish",
              "detail": "Counsel edits final memo",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text",
          "format": "Natural language research questions",
          "notes": "Specify jurisdiction and date cutoff."
        },
        "output": {
          "type": "Generated text",
          "format": "Memo with pin cites + source links",
          "notes": "Reject unverified citations."
        },
        "modelRecommendation": {
          "category": "Large Language Model with RAG",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Legal; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model with rag workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model with rag pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "ReAct with citation verification tools",
          "tools": [
            "Legal search API",
            "Case citator",
            "Statute lookup",
            "Internal memo search"
          ],
          "notes": "Block answers if citations fail verification."
        },
        "modelParameters": [
          "Temperature 0–0.3",
          "Top-k retrieval",
          "Max tool hops",
          "Jurisdiction filters"
        ],
        "algorithms": [
          "Semantic + keyword hybrid search",
          "Citation graph checks",
          "Summarization"
        ],
        "optimizationTechniques": [
          "Hybrid BM25 + embeddings",
          "Mandatory citation format",
          "Answer caching for frequent queries"
        ],
        "performanceMetrics": [
          "Citation accuracy",
          "Groundedness",
          "Attorney usefulness",
          "Time to first draft"
        ],
        "evaluationLoop": "Known-answer research set; weekly citation audit of sampled outputs.",
        "challenges": [
          "Hallucinated authorities",
          "Outdated law",
          "Jurisdiction mismatch",
          "Client confidentiality"
        ],
        "techStack": [
          "Legal research APIs",
          "Vector index",
          "Agent orchestration",
          "Secure workspace"
        ],
        "examples": [
          "Litigation research memos",
          "Regulatory change briefs",
          "In-house counsel Q&A"
        ],
        "relatedUseCases": [
          "legal-contract-analysis",
          "legal-compliance-monitoring",
          "government-policy-analysis"
        ],
        "algorithmDetails": [
          {
            "name": "Semantic + keyword hybrid search",
            "benefit": "In Legal Research Assistant (Legal · Research), In a Large Language Model with RAG setup, Blends lexical exact match with embedding similarity—best of both for enterprise search portals. Tunes well for SKU codes, statutes, and natural language questions together. A/B test fusion weights with click metrics."
          },
          {
            "name": "Citation graph checks",
            "benefit": "In Legal Research Assistant (Legal · Research), In a Large Language Model with RAG setup, Validates that generated references exist and support the stated claim. Blocks publication of unsupported legal or scientific assertions. Run as a hard gate before human approval in high-stakes workflows."
          },
          {
            "name": "Summarization",
            "benefit": "In Legal Research Assistant (Legal · Research), In a Large Language Model with RAG setup, Compresses long documents to key points for executive review and triage. Extractive methods are safer; abstractive are more readable. Always link to source sections for verification."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Legal Research Assistant pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Legal commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Litigation research memos; Regulatory change briefs; In-house counsel Q&A",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Legal Research Assistant.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "legal-compliance-monitoring",
        "title": "Regulatory Compliance Monitoring",
        "domain": "Legal",
        "subdomain": "Compliance",
        "tags": [
          "NLP",
          "monitoring",
          "RAG",
          "agents"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Monitor regulatory updates and map them to internal policies and controls.",
        "businessValue": "Reduce compliance lag and missed obligation changes.",
        "problem": "Regulators publish frequent updates that ops teams struggle to operationalize.",
        "whyAiFit": "NLP can detect relevant changes and agents can draft impact assessments for compliance owners.",
        "solution": "Ingest regulatory feeds, classify relevance, retrieve internal policies, and propose control updates.",
        "architecture": {
          "type": "Multi-agent monitoring + RAG impact analysis",
          "pipeline": [
            {
              "step": "Feed Ingestion",
              "detail": "Gazettes, agency updates, newsletters",
              "kind": "input"
            },
            {
              "step": "Relevance Filter",
              "detail": "Classify by product/geo/risk",
              "kind": "process"
            },
            {
              "step": "Policy Mapping",
              "detail": "Retrieve related internal controls",
              "kind": "process"
            },
            {
              "step": "Impact Draft",
              "detail": "Agent proposes gap analysis",
              "kind": "process"
            },
            {
              "step": "Owner Review",
              "detail": "Compliance approves action items",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text",
          "format": "Regulatory PDFs, HTML, RSS/API feeds",
          "notes": "Multi-jurisdiction feeds."
        },
        "output": {
          "type": "Structured alerts",
          "format": "Change summary + mapped controls + tasks",
          "notes": "Human ownership required."
        },
        "modelRecommendation": {
          "category": "Large Language Model + Classification",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Legal; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model + classification workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "Mistral Large / Ministral",
              "role": "Governed regional deployment option",
              "whyFit": "Provides a practical alternative for controlled environments; validate contractual, residency, and safety requirements before production."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model + classification pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Planner-executor with human-in-the-loop approval",
          "tools": [
            "Regulatory feed parsers",
            "Internal policy search",
            "Ticket/task creator",
            "Notification service"
          ],
          "notes": "Require human approval before creating control changes."
        },
        "modelParameters": [
          "Relevance threshold",
          "Retrieval filters",
          "Summary length",
          "Alert priority bands"
        ],
        "algorithms": [
          "Document classification",
          "Change detection",
          "Obligation extraction"
        ],
        "optimizationTechniques": [
          "Dedup near-duplicate updates",
          "Jurisdiction routing",
          "Prompt versioning for memo format"
        ],
        "performanceMetrics": [
          "Relevant-update recall",
          "False alert rate",
          "Time-to-owner acknowledgment",
          "Control closure SLA"
        ],
        "evaluationLoop": "Historical regulatory events replay; compliance SME scoring of impact drafts.",
        "challenges": [
          "Jurisdiction complexity",
          "Ambiguous guidance",
          "Alert fatigue",
          "Audit trail completeness"
        ],
        "techStack": [
          "Content ingestion",
          "Vector KB of policies",
          "Workflow/ticketing",
          "Audit logging"
        ],
        "examples": [
          "Banking reg change desks",
          "Privacy law monitoring",
          "Healthcare compliance updates"
        ],
        "relatedUseCases": [
          "legal-research-assistant",
          "government-policy-analysis",
          "finance-chatbot-advisory"
        ],
        "algorithmDetails": [
          {
            "name": "Document classification",
            "benefit": "In Regulatory Compliance Monitoring (Legal · Compliance), In a Large Language Model + Classification setup, Routes inbound documents (claims, mail, tickets) to queues and workflows automatically. High throughput with consistent taxonomy reduces manual sorting labor. Retrain when new document types appear in production."
          },
          {
            "name": "Change detection",
            "benefit": "In Regulatory Compliance Monitoring (Legal · Compliance), In a Large Language Model + Classification setup, Identifies when satellite, network, or process baselines shift—crop stress, infrastructure damage, config drift. Temporal differencing plus learned embeddings improves robustness to seasonality. Alert operators with geo-tagged evidence, not binary flags alone."
          },
          {
            "name": "Obligation extraction",
            "benefit": "In Regulatory Compliance Monitoring (Legal · Compliance), In a Large Language Model + Classification setup, Pulls duties, deadlines, and conditions from regulations and contracts into trackable records. Powers compliance calendars and AI Act obligation mapping. Human legal review on high-risk extractions."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Regulatory Compliance Monitoring pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Legal commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Banking reg change desks; Privacy law monitoring; Healthcare compliance updates",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Regulatory Compliance Monitoring.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "legal-eu-ai-act-compliance",
        "title": "EU AI Act Compliance Copilot",
        "domain": "Legal",
        "subdomain": "AI Governance",
        "tags": [
          "2026",
          "production AI",
          "ai governance",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Map AI systems to obligations, evidence, owners, and auditable compliance actions.",
        "businessValue": "Reduces cycle time and decision friction in ai governance while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented model inventory and policy evidence under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized model inventory and policy evidence, retrieve relevant evidence, apply task-specific models and rules, then produce a cited compliance dossier for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved compliance dossier and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify model inventory and policy evidence; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "compliance dossier",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal ai governance pilot with expert review",
          "Controlled rollout using model inventory and policy evidence",
          "Human-approved compliance dossier integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Legal; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In EU AI Act Compliance Copilot (Legal · AI Governance), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In EU AI Act Compliance Copilot (Legal · AI Governance), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In EU AI Act Compliance Copilot (Legal · AI Governance), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In EU AI Act Compliance Copilot (Legal · AI Governance), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "watsonx.governance",
            "company": "IBM",
            "description": "IBM has positioned watsonx.governance for AI lifecycle governance, risk documentation, and monitoring capabilities relevant to regulatory programs.",
            "period": "2024-2026"
          },
          {
            "name": "AI governance platform",
            "company": "Microsoft",
            "description": "Microsoft's responsible AI and governance tooling demonstrates enterprise controls for model inventories, policy, and monitoring.",
            "period": "2024-2026"
          },
          {
            "name": "AI governance program",
            "company": "SAP",
            "description": "SAP has published AI governance and responsible-AI controls relevant to organizations preparing for European regulatory requirements.",
            "period": "2024-2025"
          }
        ]
      }
    ],
    "logistics.json": [
      {
        "id": "logistics-route-optimization",
        "title": "Vehicle Route Optimization",
        "domain": "Logistics & Transportation",
        "subdomain": "Last-Mile Operations",
        "tags": [
          "operations research",
          "routing",
          "optimization"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Build feasible, cost-efficient delivery routes under capacity, time-window, and driver constraints.",
        "businessValue": "Reduce miles, late deliveries, fuel use, and dispatcher planning time.",
        "problem": "Manual dispatching cannot quickly re-optimize thousands of stops when conditions change.",
        "whyAiFit": "Operations-research solvers optimize constrained routes using travel-time predictions.",
        "solution": "Geocode orders, estimate travel times, solve VRP scenarios, and dispatch human-reviewable route plans.",
        "architecture": {
          "type": "Optimization + predictive travel-time pipeline",
          "pipeline": [
            {
              "step": "Order Intake",
              "detail": "Load stops, service windows, demand, and constraints",
              "kind": "input"
            },
            {
              "step": "Travel Matrix",
              "detail": "Estimate time and distance by vehicle and time of day",
              "kind": "process"
            },
            {
              "step": "Route Solve",
              "detail": "Optimize vehicle routes with hard constraints",
              "kind": "process"
            },
            {
              "step": "Dispatcher Review",
              "detail": "Resolve exceptions and approve plan",
              "kind": "process"
            },
            {
              "step": "Execution Update",
              "detail": "Re-optimize on disruptions and feed actuals back",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Geospatial / Tabular",
          "format": "Stops, fleet, capacities, windows, road data",
          "notes": "Model driver hours and service times."
        },
        "output": {
          "type": "Route plan",
          "format": "Vehicle stop sequences, ETAs, cost, constraint exceptions",
          "notes": "Keep dispatcher override capability."
        },
        "modelRecommendation": {
          "category": "Operations Research Optimization",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Logistics & Transportation; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a operations research optimization pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Solve time limit",
          "Vehicle capacity",
          "Late-delivery penalty",
          "Reoptimization cadence"
        ],
        "algorithms": [
          "Vehicle routing problem",
          "Constraint programming",
          "Travel-time regression"
        ],
        "optimizationTechniques": [
          "Route warm starts",
          "Zone decomposition",
          "Caching travel matrices"
        ],
        "performanceMetrics": [
          "Cost per stop",
          "On-time rate",
          "Miles per delivery",
          "Solver feasibility",
          "Dispatcher overrides"
        ],
        "evaluationLoop": "Replay historical days and run dispatcher pilots before changing production dispatch.",
        "challenges": [
          "Incomplete addresses",
          "Dynamic traffic",
          "Driver preferences",
          "Infeasible constraints"
        ],
        "techStack": [
          "Geocoder",
          "Routing engine",
          "OR solver",
          "TMS/mobile driver app"
        ],
        "examples": [
          "Parcel delivery",
          "Field service routing",
          "Cold-chain distribution"
        ],
        "relatedUseCases": [
          "logistics-eta-prediction",
          "manufacturing-demand-planning"
        ],
        "algorithmDetails": [
          {
            "name": "Vehicle routing problem",
            "benefit": "In Vehicle Route Optimization (Logistics & Transportation · Last-Mile Operations), In an Operations Research Optimization setup, Optimizes multi-stop routes under capacity and time windows—core OR for last-mile logistics. Metaheuristics scale to thousands of stops daily. Integrate ML demand forecasts as inputs."
          },
          {
            "name": "Constraint programming",
            "benefit": "In Vehicle Route Optimization (Logistics & Transportation · Last-Mile Operations), In an Operations Research Optimization setup, Solves scheduling and routing problems with hard business rules (hours, skills, capacity). Combines with ML forecasts as inputs to optimization. Gives explainable feasible plans auditors can inspect."
          },
          {
            "name": "Travel-time regression",
            "benefit": "In Vehicle Route Optimization (Logistics & Transportation · Last-Mile Operations), In an Operations Research Optimization setup, Predicts ETA from distance, traffic, weather, and mode features. Feeds routing and customer promise times. Update with live traffic APIs and measure MAPE by corridor."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Vehicle Route Optimization pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Logistics & Transportation commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Parcel delivery; Field service routing; Cold-chain distribution",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Vehicle Route Optimization.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "logistics-eta-prediction",
        "title": "Shipment ETA Prediction",
        "domain": "Logistics & Transportation",
        "subdomain": "Transportation Visibility",
        "tags": [
          "time-series",
          "geospatial",
          "regression"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Predict arrival times for shipments using live location, route, carrier, and disruption signals.",
        "businessValue": "Improve customer communication and exception-management prioritization.",
        "problem": "Static scheduled ETAs ignore congestion, dwell time, weather, and carrier-specific behavior.",
        "whyAiFit": "Supervised models learn residual transit time from historical and live operational signals.",
        "solution": "Continuously score remaining transit time, publish calibrated ETA intervals, and alert on likely lateness.",
        "architecture": {
          "type": "Streaming tabular regression",
          "pipeline": [
            {
              "step": "Event Stream",
              "detail": "Ingest GPS, scan events, route, weather, and traffic feeds",
              "kind": "input"
            },
            {
              "step": "State Build",
              "detail": "Compute current leg, dwell, progress, and remaining distance",
              "kind": "process"
            },
            {
              "step": "ETA Score",
              "detail": "Predict remaining time and uncertainty interval",
              "kind": "process"
            },
            {
              "step": "Exception Detect",
              "detail": "Compare ETA to commitment and identify likely delays",
              "kind": "process"
            },
            {
              "step": "Notify",
              "detail": "Update TMS, customer tracking, and operations queue",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Event stream / Geospatial",
          "format": "GPS pings, carrier scans, route and weather data",
          "notes": "Normalize carrier event semantics."
        },
        "output": {
          "type": "ETA forecast",
          "format": "Timestamp, confidence interval, delay reason codes",
          "notes": "Refresh with each material event."
        },
        "modelRecommendation": {
          "category": "Tabular Regression / Time-to-Event Modeling",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Logistics & Transportation; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "Chronos / TimesFM / Prophet-class",
              "role": "Time-series foundation forecasts",
              "whyFit": "Strong baselines for demand, load, and yield with minimal feature engineering."
            },
            {
              "name": "Temporal Fusion Transformer",
              "role": "Multivariate forecasting",
              "whyFit": "When many correlated series (SKU, region, weather) must be modeled jointly."
            },
            {
              "name": "XGBoost / LightGBM",
              "role": "Tabular regression",
              "whyFit": "Excels with engineered lags, holidays, and promotions—often beats deep models on structured ops data."
            },
            {
              "name": "GPT-4.1 / DeepSeek-R1",
              "role": "Scenario narration & planning",
              "whyFit": "Explains forecast drivers and drafts planning memos; not a replacement for calibrated numeric models."
            },
            {
              "name": "Llama 3.x (on-prem)",
              "role": "Private batch analytics",
              "whyFit": "For sensitive planning data that cannot use external APIs."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a tabular regression / time-to-event modeling pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Refresh cadence",
          "Quantile levels",
          "Late threshold",
          "Minimum event quality"
        ],
        "algorithms": [
          "Gradient boosting",
          "Quantile regression",
          "Sequence features"
        ],
        "optimizationTechniques": [
          "Carrier-specific calibration",
          "Feature freshness checks",
          "Outlier handling"
        ],
        "performanceMetrics": [
          "MAE",
          "P90 absolute error",
          "Interval coverage",
          "Late-alert precision"
        ],
        "evaluationLoop": "Time-split replay by lane and carrier; measure alert usefulness with operators.",
        "challenges": [
          "Missing GPS",
          "Carrier data gaps",
          "Rare disruptions",
          "Time-zone errors"
        ],
        "techStack": [
          "Event streaming",
          "Feature store",
          "Model API",
          "TMS integration"
        ],
        "examples": [
          "Parcel tracking",
          "Ocean-container ETAs",
          "Inbound dock planning"
        ],
        "relatedUseCases": [
          "logistics-route-optimization",
          "customer-service-chatbot"
        ],
        "algorithmDetails": [
          {
            "name": "Gradient boosting",
            "benefit": "In Shipment ETA Prediction (Logistics & Transportation · Transportation Visibility), In a Tabular Regression / Time-to-Event Modeling setup, Ensemble of decision trees excels on tabular data with mixed types, missing values, and nonlinear interactions. Strong default for fraud, credit, churn, and yield prediction with SHAP explainability. Use monotonic constraints when business rules require directional consistency."
          },
          {
            "name": "Quantile regression",
            "benefit": "In Shipment ETA Prediction (Logistics & Transportation · Transportation Visibility), In a Tabular Regression / Time-to-Event Modeling setup, Predicts conditional quantiles (P10/P50/P90) for demand, load, and risk—not just means. Supports inventory buffers and reserve planning under uncertainty. Evaluate pinball loss per quantile."
          },
          {
            "name": "Sequence features",
            "benefit": "In Shipment ETA Prediction (Logistics & Transportation · Transportation Visibility), In a Tabular Regression / Time-to-Event Modeling setup, Engineers lag, rolling, and event-sequence attributes for time-series ML. Captures seasonality and user journey patterns tabular models exploit. Align window lengths with business decision horizons."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Shipment ETA Prediction pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Logistics & Transportation commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Parcel tracking; Ocean-container ETAs; Inbound dock planning",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Shipment ETA Prediction.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "logistics-warehouse-picking",
        "title": "Warehouse Picking Optimization",
        "domain": "Logistics & Transportation",
        "subdomain": "Warehouse Operations",
        "tags": [
          "optimization",
          "computer vision",
          "slotting"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Optimize pick paths, batch orders, and optionally verify picks with vision or scanners.",
        "businessValue": "Increase picks per hour and order accuracy while reducing worker travel.",
        "problem": "Static pick waves and slotting create excess walking and errors as order mix changes.",
        "whyAiFit": "Optimization combines warehouse topology, demand patterns, and labor constraints.",
        "solution": "Cluster orders, assign waves and routes, guide workers, and use confirmations to improve slotting.",
        "architecture": {
          "type": "Warehouse optimization and verification",
          "pipeline": [
            {
              "step": "Order Release",
              "detail": "Load prioritized orders, inventory, and cutoff times",
              "kind": "input"
            },
            {
              "step": "Batching",
              "detail": "Group compatible orders by zone and route potential",
              "kind": "process"
            },
            {
              "step": "Path Optimization",
              "detail": "Compute pick sequence across warehouse topology",
              "kind": "process"
            },
            {
              "step": "Worker Guidance",
              "detail": "Send tasks to RF, voice, or mobile device",
              "kind": "process"
            },
            {
              "step": "Feedback",
              "detail": "Capture scans, exceptions, travel, and substitutions",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Tabular / Graph",
          "format": "Orders, SKU locations, inventory, warehouse map",
          "notes": "Require real-time inventory accuracy."
        },
        "output": {
          "type": "Pick plan",
          "format": "Worker tasks, routes, batches, exception instructions",
          "notes": "Track confirmations at each pick."
        },
        "modelRecommendation": {
          "category": "Combinatorial Optimization",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Logistics & Transportation; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit combinatorial optimization workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a combinatorial optimization pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Batch size",
          "Wave horizon",
          "Congestion penalty",
          "Zone assignment"
        ],
        "algorithms": [
          "Order batching",
          "Shortest path",
          "Bin-packing"
        ],
        "optimizationTechniques": [
          "Zone decomposition",
          "Travel-time learning",
          "Slotting simulation"
        ],
        "performanceMetrics": [
          "Picks per hour",
          "Travel distance",
          "Order accuracy",
          "Cutoff adherence"
        ],
        "evaluationLoop": "Simulate historic order waves, then shadow-test routes with supervisors.",
        "challenges": [
          "Inventory inaccuracy",
          "Aisle congestion",
          "Human adoption",
          "Dynamic replenishment"
        ],
        "techStack": [
          "WMS",
          "Indoor map",
          "Mobile/RF devices",
          "Optimization service"
        ],
        "examples": [
          "E-commerce fulfillment",
          "Cold storage picking",
          "Parts kitting"
        ],
        "relatedUseCases": [
          "logistics-route-optimization",
          "manufacturing-quality-inspection"
        ],
        "algorithmDetails": [
          {
            "name": "Order batching",
            "benefit": "In Warehouse Picking Optimization (Logistics & Transportation · Warehouse Operations), In a Combinatorial Optimization setup, Groups pick-and-pack orders to minimize travel in warehouses—saves labor minutes per wave. AI forecasts which orders to batch together under SLA deadlines. Integrate with WMS and robotics schedulers."
          },
          {
            "name": "Shortest path",
            "benefit": "In Warehouse Picking Optimization (Logistics & Transportation · Warehouse Operations), In a Combinatorial Optimization setup, Finds minimum-cost routes on graphs—networks, supply routes, org hierarchies. Dijkstra and A* power logistics ETAs and dependency tracing. Update edge weights with live traffic or inventory."
          },
          {
            "name": "Bin-packing",
            "benefit": "In Warehouse Picking Optimization (Logistics & Transportation · Warehouse Operations), In a Combinatorial Optimization setup, Optimally groups items into containers (totes, trucks, GPU batches) to minimize waste and cost. Heuristics run fast in operations; exact solvers help offline planning. In warehouse and logistics AI, bin-packing reduces miles and handling labor."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Warehouse Picking Optimization pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Logistics & Transportation commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: E-commerce fulfillment; Cold storage picking; Parts kitting",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Warehouse Picking Optimization.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "logistics-agentic-supply-control-tower",
        "title": "Agentic Supply Control Tower",
        "domain": "Logistics & Transportation",
        "subdomain": "Supply Chain Control",
        "tags": [
          "2026",
          "production AI",
          "supply chain control",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Detect disruptions and coordinate constrained replanning across inventory, carriers, and suppliers.",
        "businessValue": "Reduces cycle time and decision friction in supply chain control while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented orders, ETAs, inventory, and events under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized orders, ETAs, inventory, and events, retrieve relevant evidence, apply task-specific models and rules, then produce a cited approved recovery plan for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved approved recovery plan and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify orders, ETAs, inventory, and events; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "approved recovery plan",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal supply chain control pilot with expert review",
          "Controlled rollout using orders, ETAs, inventory, and events",
          "Human-approved approved recovery plan integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Logistics & Transportation; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Agentic Supply Control Tower (Logistics & Transportation · Supply Chain Control), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In Agentic Supply Control Tower (Logistics & Transportation · Supply Chain Control), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In Agentic Supply Control Tower (Logistics & Transportation · Supply Chain Control), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In Agentic Supply Control Tower (Logistics & Transportation · Supply Chain Control), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "AI logistics",
            "company": "DHL",
            "description": "DHL has publicized AI and analytics investments across logistics operations, including forecasting and operational decision support.",
            "period": "2024-2026"
          },
          {
            "name": "Supply chain orchestration",
            "company": "Maersk",
            "description": "Maersk has continued digital visibility and logistics-optimization initiatives relevant to exception management.",
            "period": "2024-2025"
          },
          {
            "name": "Control tower",
            "company": "o9 Solutions",
            "description": "o9 Solutions has deployed planning and supply-chain control-tower software for enterprise customers.",
            "period": "2024-2026"
          }
        ]
      }
    ],
    "manufacturing.json": [
      {
        "id": "manufacturing-predictive-maintenance",
        "title": "Predictive Maintenance",
        "domain": "Manufacturing & Supply Chain",
        "subdomain": "Asset Reliability",
        "tags": [
          "IoT",
          "time-series",
          "anomaly detection"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Predict equipment failures early from sensor streams, maintenance history, and operating context.",
        "businessValue": "Reduce unplanned downtime, spare-parts cost, and safety risk.",
        "problem": "Fixed maintenance schedules miss emerging faults and waste useful component life.",
        "whyAiFit": "Condition-monitoring models detect degradation patterns that simple thresholds cannot.",
        "solution": "Score asset health continuously, predict remaining useful life, and route validated work orders.",
        "architecture": {
          "type": "Streaming ML + condition monitoring",
          "pipeline": [
            {
              "step": "Sensor Ingestion",
              "detail": "Vibration, temperature, current, pressure, PLC state",
              "kind": "input"
            },
            {
              "step": "Feature Windows",
              "detail": "Build spectral, trend, and operating-regime features",
              "kind": "process"
            },
            {
              "step": "Health Scoring",
              "detail": "Anomaly and remaining-useful-life inference",
              "kind": "process"
            },
            {
              "step": "Maintenance Decision",
              "detail": "Prioritize alerts by failure risk and production impact",
              "kind": "process"
            },
            {
              "step": "CMMS Handoff",
              "detail": "Create reviewable maintenance recommendations",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Time-series / IoT",
          "format": "Timestamped sensor telemetry and maintenance logs",
          "notes": "Align sensor clocks and asset hierarchy."
        },
        "output": {
          "type": "Risk forecast",
          "format": "Asset health score, fault class, RUL interval",
          "notes": "Include contributing signals and confidence."
        },
        "modelRecommendation": {
          "category": "Time-Series Anomaly Detection + Survival Models",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Manufacturing & Supply Chain; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "Chronos / TimesFM / Prophet-class",
              "role": "Time-series foundation forecasts",
              "whyFit": "Strong baselines for demand, load, and yield with minimal feature engineering."
            },
            {
              "name": "Temporal Fusion Transformer",
              "role": "Multivariate forecasting",
              "whyFit": "When many correlated series (SKU, region, weather) must be modeled jointly."
            },
            {
              "name": "XGBoost / LightGBM",
              "role": "Tabular regression",
              "whyFit": "Excels with engineered lags, holidays, and promotions—often beats deep models on structured ops data."
            },
            {
              "name": "GPT-4.1 / DeepSeek-R1",
              "role": "Scenario narration & planning",
              "whyFit": "Explains forecast drivers and drafts planning memos; not a replacement for calibrated numeric models."
            },
            {
              "name": "Llama 3.x (on-prem)",
              "role": "Private batch analytics",
              "whyFit": "For sensitive planning data that cannot use external APIs."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a time-series anomaly detection + survival models pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Window length",
          "Alert threshold",
          "Forecast horizon",
          "RUL quantiles"
        ],
        "algorithms": [
          "Spectral feature extraction",
          "Survival analysis",
          "Multivariate anomaly detection"
        ],
        "optimizationTechniques": [
          "Regime-aware normalization",
          "Class-weighting",
          "Edge feature computation"
        ],
        "performanceMetrics": [
          "Precision at maintenance capacity",
          "Lead time before failure",
          "Downtime avoided",
          "False-alert rate"
        ],
        "evaluationLoop": "Backtest against historical failures, then shadow alerts before controlled rollout.",
        "challenges": [
          "Rare failures",
          "Sensor drift",
          "Changing operating regimes",
          "Maintenance-label quality"
        ],
        "techStack": [
          "IoT gateway",
          "Stream processor",
          "Feature store",
          "CMMS integration"
        ],
        "examples": [
          "CNC spindle monitoring",
          "Pump cavitation detection",
          "Fleet motor health"
        ],
        "relatedUseCases": [
          "manufacturing-quality-inspection",
          "energy-grid-anomaly"
        ],
        "algorithmDetails": [
          {
            "name": "Spectral feature extraction",
            "benefit": "In Predictive Maintenance (Manufacturing & Supply Chain · Asset Reliability), In a Time-Series Anomaly Detection + Survival Models setup, Derives frequency-domain features from audio, vibration, or signals for classification. Useful in predictive maintenance and voice biometrics. Pair with deep models when data volume allows."
          },
          {
            "name": "Survival analysis",
            "benefit": "In Predictive Maintenance (Manufacturing & Supply Chain · Asset Reliability), In a Time-Series Anomaly Detection + Survival Models setup, Models time-to-event (churn, failure, default) with censoring—better than binary labels. Produces hazard curves for intervention timing. Report concordance and calibration on held-out cohorts."
          },
          {
            "name": "Multivariate anomaly detection",
            "benefit": "In Predictive Maintenance (Manufacturing & Supply Chain · Asset Reliability), In a Time-Series Anomaly Detection + Survival Models setup, Monitors many correlated sensors jointly—catches subtle process faults univariate thresholds miss. Autoencoders and Gaussian models common in manufacturing. Alert with contributing feature attributions."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Predictive Maintenance pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Manufacturing & Supply Chain commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: CNC spindle monitoring; Pump cavitation detection; Fleet motor health",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Predictive Maintenance.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "manufacturing-quality-inspection",
        "title": "Vision Quality Inspection",
        "domain": "Manufacturing & Supply Chain",
        "subdomain": "Quality Assurance",
        "tags": [
          "computer vision",
          "defect detection",
          "edge AI"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Inspect products and assemblies for defects using images from production-line cameras.",
        "businessValue": "Improve yield and traceability while reducing escape defects and manual inspection load.",
        "problem": "Human inspection is inconsistent at line speed and subtle defects are easily missed.",
        "whyAiFit": "Vision models learn visual defect signatures and can localize them consistently.",
        "solution": "Capture controlled images, detect defects, route uncertain cases to inspectors, and retain evidence.",
        "architecture": {
          "type": "Edge computer vision inspection",
          "pipeline": [
            {
              "step": "Image Capture",
              "detail": "Trigger cameras from conveyor or station PLC",
              "kind": "input"
            },
            {
              "step": "Image Normalize",
              "detail": "Correct lighting, crop fixture, and validate image quality",
              "kind": "process"
            },
            {
              "step": "Defect Inference",
              "detail": "Classify, detect, or segment defects",
              "kind": "process"
            },
            {
              "step": "Disposition",
              "detail": "Pass, reject, or send low-confidence items to review",
              "kind": "process"
            },
            {
              "step": "Traceability",
              "detail": "Store result with lot, station, and image evidence",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Image",
          "format": "Calibrated RGB/thermal line-camera images",
          "notes": "Record SKU, lot, station, and lighting state."
        },
        "output": {
          "type": "Inspection result",
          "format": "Pass/fail, defect class, bounding masks, confidence",
          "notes": "Support inspector override."
        },
        "modelRecommendation": {
          "category": "Computer Vision Detection / Segmentation",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Manufacturing & Supply Chain; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "Segment Anything (SAM) / SAM 2",
              "role": "Promptable segmentation",
              "whyFit": "Strong zero-shot masks for computer vision detection / segmentation—useful for lesion, defect, or field boundary delineation before measurement."
            },
            {
              "name": "CLIP / SigLIP-class embeddings",
              "role": "Image–text alignment",
              "whyFit": "Powers visual search, weakly supervised labels, and OOD checks when paired with a text ontology."
            },
            {
              "name": "ViT / ConvNeXt fine-tuned classifiers",
              "role": "Supervised vision backbone",
              "whyFit": "Default production path for image classification with transfer learning on domain photos."
            },
            {
              "name": "YOLO / RT-DETR detectors",
              "role": "Real-time object detection",
              "whyFit": "When you must localize multiple instances per frame on edge hardware or production lines."
            },
            {
              "name": "Gemini Pro / GPT-4.1 vision",
              "role": "Multimodal reasoning layer",
              "whyFit": "Use for narrative explanations, rare-case reasoning, or combining image + policy text—not as sole safety-critical classifier."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a computer vision detection / segmentation pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "Hugging Face + PyTorch",
              "purpose": "Vision, speech, and custom model pipelines",
              "fit": "Supports task-specific multimodal models, offline evaluation, and fine-tuning where a general LLM is insufficient."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Image resolution",
          "Confidence threshold",
          "Reject threshold",
          "Review queue capacity"
        ],
        "algorithms": [
          "Object detection",
          "Semantic segmentation",
          "One-class anomaly detection"
        ],
        "optimizationTechniques": [
          "Synthetic defect augmentation",
          "Active learning from inspector overrides",
          "TensorRT edge optimization"
        ],
        "performanceMetrics": [
          "Defect recall",
          "False reject rate",
          "Escape rate",
          "Inference latency"
        ],
        "evaluationLoop": "Use held-out production lots and blind inspector comparisons; monitor drift by line.",
        "challenges": [
          "Class imbalance",
          "Lighting variation",
          "New defect modes",
          "Camera fouling"
        ],
        "techStack": [
          "Industrial cameras",
          "Edge GPU",
          "Model registry",
          "MES/QMS integration"
        ],
        "examples": [
          "Weld inspection",
          "PCB solder-joint checks",
          "Packaging seal verification"
        ],
        "relatedUseCases": [
          "manufacturing-predictive-maintenance",
          "media-image-tagging"
        ],
        "algorithmDetails": [
          {
            "name": "Object detection",
            "benefit": "In Vision Quality Inspection (Manufacturing & Supply Chain · Quality Assurance), In a Computer Vision Detection / Segmentation setup, Localizes and classifies multiple objects per image—defects, vehicles, lesions. Enables counting and spatial analytics on factory lines and fields. Export bounding boxes to downstream measurement tools."
          },
          {
            "name": "Semantic segmentation",
            "benefit": "In Vision Quality Inspection (Manufacturing & Supply Chain · Quality Assurance), In a Computer Vision Detection / Segmentation setup, Classifies each pixel into categories—roads, crops, organs—for GIS and medical analytics. Enables acreage and severity quantification from imagery. Use domain-adapted backbones for aerial and clinical domains."
          },
          {
            "name": "One-class anomaly detection",
            "benefit": "In Vision Quality Inspection (Manufacturing & Supply Chain · Quality Assurance), In a Computer Vision Detection / Segmentation setup, Learns a boundary around normal training data only—useful when attack examples are scarce. Common in cybersecurity and industrial QC. Combine with rule-based known-signature detectors."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Vision Quality Inspection pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Manufacturing & Supply Chain commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Weld inspection; PCB solder-joint checks; Packaging seal verification",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Vision Quality Inspection.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "manufacturing-demand-planning",
        "title": "Manufacturing Demand Planning",
        "domain": "Manufacturing & Supply Chain",
        "subdomain": "Production Planning",
        "tags": [
          "forecasting",
          "S&OP",
          "inventory"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Forecast demand by product and region to align production, procurement, and capacity plans.",
        "businessValue": "Lower stockouts, expedites, obsolete inventory, and capacity volatility.",
        "problem": "Planner spreadsheets struggle to reconcile sales signals, promotions, constraints, and hierarchy changes.",
        "whyAiFit": "Probabilistic forecasts quantify uncertainty and incorporate numerous leading indicators.",
        "solution": "Generate reconciled demand forecasts and scenario-aware recommendations for the S&OP cycle.",
        "architecture": {
          "type": "Hierarchical probabilistic forecasting",
          "pipeline": [
            {
              "step": "Data Consolidation",
              "detail": "Orders, shipments, forecasts, promotions, and backlog",
              "kind": "input"
            },
            {
              "step": "Feature Engineering",
              "detail": "Lags, calendars, prices, customer signals, and constraints",
              "kind": "process"
            },
            {
              "step": "Forecasting",
              "detail": "Create product-location-horizon point and quantile forecasts",
              "kind": "process"
            },
            {
              "step": "Reconciliation",
              "detail": "Align SKU, family, region, and total forecasts",
              "kind": "process"
            },
            {
              "step": "Planning Review",
              "detail": "Publish scenarios and planner overrides",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Time-series / Tabular",
          "format": "Weekly product-location demand panels",
          "notes": "Separate demand from constrained shipments."
        },
        "output": {
          "type": "Forecast plan",
          "format": "Forecast quantiles, assumptions, and exception alerts",
          "notes": "Expose hierarchy and scenario version."
        },
        "modelRecommendation": {
          "category": "Time-Series Forecasting",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Manufacturing & Supply Chain; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "Chronos / TimesFM / Prophet-class",
              "role": "Time-series foundation forecasts",
              "whyFit": "Strong baselines for demand, load, and yield with minimal feature engineering."
            },
            {
              "name": "Temporal Fusion Transformer",
              "role": "Multivariate forecasting",
              "whyFit": "When many correlated series (SKU, region, weather) must be modeled jointly."
            },
            {
              "name": "XGBoost / LightGBM",
              "role": "Tabular regression",
              "whyFit": "Excels with engineered lags, holidays, and promotions—often beats deep models on structured ops data."
            },
            {
              "name": "GPT-4.1 / DeepSeek-R1",
              "role": "Scenario narration & planning",
              "whyFit": "Explains forecast drivers and drafts planning memos; not a replacement for calibrated numeric models."
            },
            {
              "name": "Llama 3.x (on-prem)",
              "role": "Private batch analytics",
              "whyFit": "For sensitive planning data that cannot use external APIs."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a time-series forecasting pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Horizon",
          "Training window",
          "Quantile levels",
          "Hierarchy constraints"
        ],
        "algorithms": [
          "Global forecasting",
          "Hierarchical reconciliation",
          "Intermittent-demand modeling"
        ],
        "optimizationTechniques": [
          "Rolling-origin backtests",
          "Promo-feature controls",
          "Forecast reconciliation"
        ],
        "performanceMetrics": [
          "WAPE",
          "Bias",
          "Forecast value added",
          "Service level",
          "Inventory turns"
        ],
        "evaluationLoop": "Run rolling backtests and compare accepted planner overrides against model forecasts.",
        "challenges": [
          "Intermittent demand",
          "Product lifecycle changes",
          "Promotion leakage",
          "Supply-constrained history"
        ],
        "techStack": [
          "ERP data warehouse",
          "Forecast service",
          "S&OP dashboard",
          "Planning-system connector"
        ],
        "examples": [
          "Component planning",
          "Make-to-stock schedules",
          "Regional demand consensus"
        ],
        "relatedUseCases": [
          "retail-demand-forecasting",
          "logistics-route-optimization"
        ],
        "algorithmDetails": [
          {
            "name": "Global forecasting",
            "benefit": "In Manufacturing Demand Planning (Manufacturing & Supply Chain · Production Planning), In a Time-Series Forecasting setup, Produces organization-wide demand or load forecasts aggregated across regions and SKUs. Feeds inventory, staffing, and grid planning. Reconcile with local forecasts to avoid double-counting."
          },
          {
            "name": "Hierarchical reconciliation",
            "benefit": "In Manufacturing Demand Planning (Manufacturing & Supply Chain · Production Planning), In a Time-Series Forecasting setup, Adjusts independent forecasts so child series sum to parent totals without large accuracy loss. Keeps finance and operations on one number. Automate in planning pipelines after model refresh."
          },
          {
            "name": "Intermittent-demand modeling",
            "benefit": "In Manufacturing Demand Planning (Manufacturing & Supply Chain · Production Planning), In a Time-Series Forecasting setup, Handles SKUs with sparse sales using Croston, TSB, or zero-inflated models—avoids naive averages that stock out or overstock. Essential in spare parts and long-tail retail. Separate intermittent from smooth-demand series."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Manufacturing Demand Planning pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Manufacturing & Supply Chain commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Component planning; Make-to-stock schedules; Regional demand consensus",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Manufacturing Demand Planning.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "manufacturing-physical-ai-robotics",
        "title": "Physical AI Robotics Coordinator",
        "domain": "Manufacturing & Supply Chain",
        "subdomain": "Industrial Robotics",
        "tags": [
          "2026",
          "production AI",
          "industrial robotics",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Plan, simulate, and supervise robotic work cells using vision, telemetry, and production constraints.",
        "businessValue": "Reduces cycle time and decision friction in industrial robotics while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented camera feeds and MES telemetry under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized camera feeds and MES telemetry, retrieve relevant evidence, apply task-specific models and rules, then produce a cited robot task plan for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved robot task plan and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify camera feeds and MES telemetry; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "robot task plan",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal industrial robotics pilot with expert review",
          "Controlled rollout using camera feeds and MES telemetry",
          "Human-approved robot task plan integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Manufacturing & Supply Chain; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Physical AI Robotics Coordinator (Manufacturing & Supply Chain · Industrial Robotics), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In Physical AI Robotics Coordinator (Manufacturing & Supply Chain · Industrial Robotics), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In Physical AI Robotics Coordinator (Manufacturing & Supply Chain · Industrial Robotics), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In Physical AI Robotics Coordinator (Manufacturing & Supply Chain · Industrial Robotics), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Industrial AI and Omniverse",
            "company": "BMW Group and NVIDIA",
            "description": "BMW and NVIDIA have publicly collaborated on digital-factory simulation and industrial AI workflows that inform robotics planning.",
            "period": "2024-2025"
          },
          {
            "name": "Factory automation",
            "company": "Siemens",
            "description": "Siemens has advanced industrial AI and digital-twin capabilities for manufacturing operations and automation.",
            "period": "2024-2026"
          },
          {
            "name": "Physical AI",
            "company": "NVIDIA",
            "description": "NVIDIA's 2025 physical-AI announcements highlighted simulation, perception, and robot development stacks for industrial environments.",
            "period": "2025"
          }
        ]
      }
    ],
    "marketing.json": [
      {
        "id": "marketing-content-generation",
        "title": "Marketing Content Generation",
        "domain": "Marketing & Advertising",
        "subdomain": "Content Operations",
        "tags": [
          "LLM",
          "copywriting",
          "brand safety"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Draft channel-specific campaign copy, briefs, and creative variants under brand controls.",
        "businessValue": "Increase campaign throughput and experimentation while preserving editorial review.",
        "problem": "Marketing teams repeatedly adapt the same message for audiences, channels, and locales.",
        "whyAiFit": "LLMs can generate controlled variants from approved product facts and brand guidance.",
        "solution": "Retrieve approved claims and style rules, generate structured drafts, and require editor approval.",
        "architecture": {
          "type": "RAG-assisted content generation",
          "pipeline": [
            {
              "step": "Brief Intake",
              "detail": "Capture audience, offer, channel, locale, and constraints",
              "kind": "input"
            },
            {
              "step": "Brand Retrieval",
              "detail": "Fetch approved claims, voice guide, and prior examples",
              "kind": "process"
            },
            {
              "step": "Draft Generation",
              "detail": "Produce channel-specific copy variants",
              "kind": "process"
            },
            {
              "step": "Policy Review",
              "detail": "Check claims, prohibited terms, and disclosure requirements",
              "kind": "process"
            },
            {
              "step": "Editorial Approval",
              "detail": "Editor revises and publishes approved content",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text / Structured brief",
          "format": "Campaign brief, catalog facts, brand guidelines",
          "notes": "Version sources and claim approvals."
        },
        "output": {
          "type": "Generated content",
          "format": "Copy variants with citations to approved claims",
          "notes": "Human approval before publication."
        },
        "modelRecommendation": {
          "category": "Large Language Model with RAG",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Marketing & Advertising; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model with rag workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model with rag pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Temperature",
          "Variant count",
          "Reading level",
          "Channel length limits"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Constrained decoding",
          "Text classification"
        ],
        "optimizationTechniques": [
          "Template prompts",
          "Claim allowlists",
          "Automated policy linting"
        ],
        "performanceMetrics": [
          "Editor acceptance rate",
          "Time to publish",
          "Policy violation rate",
          "Experiment lift"
        ],
        "evaluationLoop": "Editorial rubric reviews plus A/B testing of approved variants.",
        "challenges": [
          "Unsupported claims",
          "Brand drift",
          "Copyright",
          "Localization nuance"
        ],
        "techStack": [
          "DAM/CMS",
          "LLM gateway",
          "Brand knowledge base",
          "Approval workflow"
        ],
        "examples": [
          "Email subject lines",
          "Paid-social variants",
          "Product launch briefs"
        ],
        "relatedUseCases": [
          "media-content-generation",
          "marketing-audience-targeting"
        ],
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Marketing Content Generation (Marketing & Advertising · Content Operations), In a Large Language Model with RAG setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Constrained decoding",
            "benefit": "In Marketing Content Generation (Marketing & Advertising · Content Operations), In a Large Language Model with RAG setup, Forces outputs to satisfy grammars, JSON schemas, or legal clause templates during generation. Prevents malformed API payloads and policy violations at decode time. Essential for structured EHR fields, compliance forms, and tool arguments."
          },
          {
            "name": "Text classification",
            "benefit": "In Marketing Content Generation (Marketing & Advertising · Content Operations), In a Large Language Model with RAG setup, Assigns categories to documents, tickets, or messages at scale. Foundation for routing, moderation, and analytics. Monitor per-class precision when classes are imbalanced."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Marketing Content Generation pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Marketing & Advertising commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Email subject lines; Paid-social variants; Product launch briefs",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Marketing Content Generation.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "marketing-audience-targeting",
        "title": "Audience Targeting and Propensity Modeling",
        "domain": "Marketing & Advertising",
        "subdomain": "Audience Strategy",
        "tags": [
          "propensity modeling",
          "segmentation",
          "privacy"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Select eligible audiences and rank customers by propensity for a campaign objective.",
        "businessValue": "Improve conversion efficiency and reduce wasted impressions while honoring consent.",
        "problem": "Rule-based segments miss nonlinear intent signals and are difficult to update.",
        "whyAiFit": "Supervised models estimate likelihood of response from behavior and customer context.",
        "solution": "Build consent-filtered features, score eligible users, apply frequency and fairness constraints, and export audiences.",
        "architecture": {
          "type": "Tabular ML decisioning pipeline",
          "pipeline": [
            {
              "step": "Consent Filter",
              "detail": "Restrict records to permitted purpose and channel",
              "kind": "input"
            },
            {
              "step": "Feature Build",
              "detail": "Aggregate recency, frequency, engagement, and product signals",
              "kind": "process"
            },
            {
              "step": "Propensity Score",
              "detail": "Estimate response or conversion probability",
              "kind": "process"
            },
            {
              "step": "Audience Policy",
              "detail": "Apply suppression, frequency, fairness, and budget constraints",
              "kind": "process"
            },
            {
              "step": "Activation",
              "detail": "Export scored audiences to approved channels",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Tabular / Behavioral events",
          "format": "Consent-aware CRM, web, and campaign outcomes",
          "notes": "Minimize sensitive attributes."
        },
        "output": {
          "type": "Audience scores",
          "format": "Pseudonymous IDs, propensity, segment, reason codes",
          "notes": "Never export ineligible users."
        },
        "modelRecommendation": {
          "category": "Tabular Classification / Uplift Modeling",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Marketing & Advertising; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit tabular classification / uplift modeling workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a tabular classification / uplift modeling pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Lookback window",
          "Score threshold",
          "Frequency cap",
          "Treatment/control allocation"
        ],
        "algorithms": [
          "Gradient boosting",
          "Uplift modeling",
          "Clustering"
        ],
        "optimizationTechniques": [
          "Time-based validation",
          "Calibration",
          "Feature freshness checks"
        ],
        "performanceMetrics": [
          "Incremental conversions",
          "CPA",
          "Calibration error",
          "Audience reach",
          "Opt-out rate"
        ],
        "evaluationLoop": "Holdout experiments by campaign and periodic bias/privacy review.",
        "challenges": [
          "Consent changes",
          "Attribution bias",
          "Data leakage",
          "Proxy discrimination"
        ],
        "techStack": [
          "CDP",
          "Feature store",
          "Model serving",
          "Ad-platform connectors"
        ],
        "examples": [
          "Win-back targeting",
          "Lead scoring",
          "Suppression optimization"
        ],
        "relatedUseCases": [
          "marketing-content-generation",
          "retail-product-recommendations"
        ],
        "algorithmDetails": [
          {
            "name": "Gradient boosting",
            "benefit": "In Audience Targeting and Propensity Modeling (Marketing & Advertising · Audience Strategy), In a Tabular Classification / Uplift Modeling setup, Ensemble of decision trees excels on tabular data with mixed types, missing values, and nonlinear interactions. Strong default for fraud, credit, churn, and yield prediction with SHAP explainability. Use monotonic constraints when business rules require directional consistency."
          },
          {
            "name": "Uplift modeling",
            "benefit": "In Audience Targeting and Propensity Modeling (Marketing & Advertising · Audience Strategy), In a Tabular Classification / Uplift Modeling setup, Estimates incremental impact of a treatment (campaign, offer) per user—not just response likelihood. Targets persuadables and avoids wasting discounts on sure buyers. Requires randomized or quasi-experimental training data."
          },
          {
            "name": "Clustering",
            "benefit": "In Audience Targeting and Propensity Modeling (Marketing & Advertising · Audience Strategy), In a Tabular Classification / Uplift Modeling setup, Groups similar customers, documents, or sensor profiles without predefined labels. Supports market segmentation, ticket triage, and exploratory data analysis. Choose cluster count via stability metrics and validate with domain experts."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Audience Targeting and Propensity Modeling pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Marketing & Advertising commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Win-back targeting; Lead scoring; Suppression optimization",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Audience Targeting and Propensity Modeling.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "marketing-sentiment-listening",
        "title": "Social Sentiment Listening",
        "domain": "Marketing & Advertising",
        "subdomain": "Brand Intelligence",
        "tags": [
          "NLP",
          "sentiment",
          "topic modeling"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Monitor public conversation for brand sentiment, topics, and emerging reputation risks.",
        "businessValue": "Surface customer issues and campaign feedback before they escalate.",
        "problem": "High-volume social and review content is too noisy for manual monitoring.",
        "whyAiFit": "NLP clusters discussion themes and classifies sentiment at a scale analysts can review.",
        "solution": "Ingest permitted public sources, classify sentiment and aspects, cluster topics, and deliver evidence-backed alerts.",
        "architecture": {
          "type": "NLP classification + topic discovery",
          "pipeline": [
            {
              "step": "Source Ingestion",
              "detail": "Collect licensed public posts, reviews, and comments",
              "kind": "input"
            },
            {
              "step": "Normalize",
              "detail": "Language detection, deduplication, and spam filtering",
              "kind": "process"
            },
            {
              "step": "Understand",
              "detail": "Classify sentiment, entities, aspects, and safety signals",
              "kind": "process"
            },
            {
              "step": "Discover Themes",
              "detail": "Cluster embeddings and detect unusual trend changes",
              "kind": "process"
            },
            {
              "step": "Analyst Alert",
              "detail": "Deliver linked evidence, volume, and confidence",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text",
          "format": "Public posts, reviews, comments, and metadata",
          "notes": "Honor platform terms and retention policies."
        },
        "output": {
          "type": "Insight feed",
          "format": "Topic clusters, sentiment trends, evidence links",
          "notes": "Treat aggregate sentiment as directional."
        },
        "modelRecommendation": {
          "category": "Text Classification + Embedding Models",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Marketing & Advertising; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit text classification + embedding models workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a text classification + embedding models pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Alert sensitivity",
          "Cluster similarity",
          "Language coverage",
          "Trend window"
        ],
        "algorithms": [
          "Sentiment classification",
          "Named entity recognition",
          "Change-point detection"
        ],
        "optimizationTechniques": [
          "Spam filtering",
          "Human topic labeling",
          "Incremental embedding indexes"
        ],
        "performanceMetrics": [
          "Sentiment F1",
          "Emerging-topic recall",
          "Alert precision",
          "Analyst usefulness"
        ],
        "evaluationLoop": "Use annotated posts and weekly analyst review of alert relevance.",
        "challenges": [
          "Sarcasm",
          "Bots",
          "Sampling bias",
          "Platform access changes"
        ],
        "techStack": [
          "Social listening API",
          "Stream processing",
          "Vector store",
          "BI dashboard"
        ],
        "examples": [
          "Product launch monitoring",
          "Crisis early warning",
          "Competitor comparison"
        ],
        "relatedUseCases": [
          "customer-service-sentiment-analysis",
          "retail-customer-review-insights"
        ],
        "algorithmDetails": [
          {
            "name": "Sentiment classification",
            "benefit": "In Social Sentiment Listening (Marketing & Advertising · Brand Intelligence), In a Text Classification + Embedding Models setup, Categorical positive/neutral/negative labels for routing and dashboards. Fast models handle high-volume streams in real time. Validate on domain slang and multilingual inputs if applicable."
          },
          {
            "name": "Named entity recognition",
            "benefit": "In Social Sentiment Listening (Marketing & Advertising · Brand Intelligence), In a Text Classification + Embedding Models setup, Labels people, organizations, locations, and domain terms in text streams. Foundation for redaction, linking, and retrieval filters. Evaluate per-entity F1 on representative dialects and OCR noise."
          },
          {
            "name": "Change-point detection",
            "benefit": "In Social Sentiment Listening (Marketing & Advertising · Brand Intelligence), In a Text Classification + Embedding Models setup, Locates when statistical properties of a time series change (demand regime, failure mode). Enables automatic retraining triggers and root-cause timelines. Use in monitoring pipelines to separate noise from structural breaks."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Social Sentiment Listening pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Marketing & Advertising commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Product launch monitoring; Crisis early warning; Competitor comparison",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Social Sentiment Listening.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "marketing-agentic-growth-engine",
        "title": "Agentic Growth Engine",
        "domain": "Marketing & Advertising",
        "subdomain": "Growth Operations",
        "tags": [
          "2026",
          "production AI",
          "growth operations",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Research audiences, generate governed experiments, and optimize campaigns against incrementality.",
        "businessValue": "Reduces cycle time and decision friction in growth operations while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented campaign performance and audience signals under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized campaign performance and audience signals, retrieve relevant evidence, apply task-specific models and rules, then produce a cited approved experiment plan for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved approved experiment plan and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify campaign performance and audience signals; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "approved experiment plan",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal growth operations pilot with expert review",
          "Controlled rollout using campaign performance and audience signals",
          "Human-approved approved experiment plan integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Marketing & Advertising; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Agentic Growth Engine (Marketing & Advertising · Growth Operations), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In Agentic Growth Engine (Marketing & Advertising · Growth Operations), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In Agentic Growth Engine (Marketing & Advertising · Growth Operations), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In Agentic Growth Engine (Marketing & Advertising · Growth Operations), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Agentforce",
            "company": "Salesforce",
            "description": "Salesforce launched Agentforce for customer and marketing workflows, emphasizing governed actions connected to CRM data.",
            "period": "2024-2025"
          },
          {
            "name": "Performance Max",
            "company": "Google",
            "description": "Google continued adding generative-AI controls to Performance Max and advertising workflows, motivating strong experiment design and measurement.",
            "period": "2024-2025"
          },
          {
            "name": "Adobe GenStudio",
            "company": "Adobe",
            "description": "Adobe expanded GenStudio for campaign content production and brand-governed activation workflows.",
            "period": "2024-2025"
          }
        ]
      }
    ],
    "media.json": [
      {
        "id": "media-content-recommendation",
        "title": "Media Content Recommendation",
        "domain": "Media & Content",
        "subdomain": "Personalization",
        "tags": [
          "recommendations",
          "embeddings",
          "ranking"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Rank videos, articles, music, or podcasts for each user using behavior, content, and editorial constraints.",
        "businessValue": "Increase engagement and retention while supporting catalog discovery and editorial goals.",
        "problem": "Generic feeds fail to match individual taste and can over-concentrate attention on a small catalog.",
        "whyAiFit": "Retrieval and ranking models learn preference signals while diversity constraints manage exposure.",
        "solution": "Generate candidates from collaborative and content signals, rank with context, then enforce diversity and safety policies.",
        "architecture": {
          "type": "Two-stage recommender system",
          "pipeline": [
            {
              "step": "Event Ingest",
              "detail": "Collect impressions, plays, completions, searches, and skips",
              "kind": "input"
            },
            {
              "step": "Candidate Retrieval",
              "detail": "Retrieve collaborative, embedding, and editorial candidates",
              "kind": "process"
            },
            {
              "step": "Ranking",
              "detail": "Score candidates using user, item, session, and context features",
              "kind": "process"
            },
            {
              "step": "Policy Re-rank",
              "detail": "Apply diversity, freshness, maturity, and business rules",
              "kind": "process"
            },
            {
              "step": "Experimentation",
              "detail": "Serve variants and capture outcome feedback",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Behavioral / Catalog",
          "format": "User events, content metadata, embeddings",
          "notes": "Honor privacy and parental controls."
        },
        "output": {
          "type": "Ranked feed",
          "format": "Content IDs, scores, explanations, policy flags",
          "notes": "Include fallbacks for cold start."
        },
        "modelRecommendation": {
          "category": "Recommendation Models + Learning-to-Rank",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Media & Content; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a recommendation models + learning-to-rank pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Candidate top-k",
          "Diversity weight",
          "Freshness decay",
          "Exploration rate"
        ],
        "algorithms": [
          "Collaborative filtering",
          "Approximate nearest neighbors",
          "Learning-to-rank"
        ],
        "optimizationTechniques": [
          "Negative sampling",
          "Exploration bandits",
          "Feature caching",
          "A/B testing"
        ],
        "performanceMetrics": [
          "NDCG",
          "Watch time",
          "Retention",
          "Catalog coverage",
          "Diversity",
          "Latency"
        ],
        "evaluationLoop": "Offline ranking evaluation followed by controlled online experiments and satisfaction surveys.",
        "challenges": [
          "Feedback loops",
          "Cold start",
          "Filter bubbles",
          "Sensitive-content exposure"
        ],
        "techStack": [
          "Event pipeline",
          "Feature store",
          "Vector index",
          "Experiment platform"
        ],
        "examples": [
          "Streaming home feed",
          "Podcast discovery",
          "News personalization"
        ],
        "relatedUseCases": [
          "retail-product-recommendations",
          "media-image-tagging"
        ],
        "algorithmDetails": [
          {
            "name": "Collaborative filtering",
            "benefit": "In Media Content Recommendation (Media & Content · Personalization), In a Recommendation Models + Learning-to-Rank setup, Recommends items based on similar users' behavior—strong when interaction data is dense. Matrix factorization and neural CF capture latent taste dimensions. Cold-start users need content features or popularity fallbacks."
          },
          {
            "name": "Approximate nearest neighbors",
            "benefit": "In Media Content Recommendation (Media & Content · Personalization), In a Recommendation Models + Learning-to-Rank setup, Retrieves semantically similar items in milliseconds at scale using vector indexes (HNSW, IVF). Essential for RAG, deduplication, and recommendation when brute-force search is too slow. Rebuild or refresh indexes when embeddings or catalog drift; monitor recall@k on held-out queries."
          },
          {
            "name": "Learning-to-rank",
            "benefit": "In Media Content Recommendation (Media & Content · Personalization), In a Recommendation Models + Learning-to-Rank setup, Orders search results by relevance labels—better than raw cosine for product, talent, and legal search. Pairwise and listwise losses optimize user clicks and conversions. Refresh with click logs and editorial judgments."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Media Content Recommendation pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Media & Content commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Streaming home feed; Podcast discovery; News personalization",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Media Content Recommendation.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "media-content-generation",
        "title": "Media Content Generation",
        "domain": "Media & Content",
        "subdomain": "Editorial Production",
        "tags": [
          "LLM",
          "generation",
          "editorial"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Draft editorial outlines, metadata, summaries, and repurposed content from approved source material.",
        "businessValue": "Accelerate production workflows while keeping publishers accountable for accuracy and rights.",
        "problem": "Editorial teams spend substantial time creating derivative formats and metadata under deadline pressure.",
        "whyAiFit": "Generative models can transform supplied, licensed material into structured drafts quickly.",
        "solution": "Ingest approved source material, generate bounded drafts with provenance, run editorial checks, and publish after review.",
        "architecture": {
          "type": "Grounded generative editorial workflow",
          "pipeline": [
            {
              "step": "Source Intake",
              "detail": "Load licensed transcripts, briefs, assets, and style guide",
              "kind": "input"
            },
            {
              "step": "Evidence Retrieval",
              "detail": "Select relevant approved source passages",
              "kind": "process"
            },
            {
              "step": "Draft Generation",
              "detail": "Create outline, summary, metadata, or channel variant",
              "kind": "process"
            },
            {
              "step": "Editorial Checks",
              "detail": "Check factual support, style, rights notes, and disclosures",
              "kind": "process"
            },
            {
              "step": "Publish Approval",
              "detail": "Editor revises and approves final asset",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text / Multimodal",
          "format": "Licensed source material and editorial brief",
          "notes": "Track source provenance and rights."
        },
        "output": {
          "type": "Editorial draft",
          "format": "Structured draft with source references and disclosure metadata",
          "notes": "Human editor approves publication."
        },
        "modelRecommendation": {
          "category": "Large Language Model with RAG",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Media & Content; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model with rag workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model with rag pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Temperature",
          "Output length",
          "Style guide version",
          "Citation requirement"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Summarization",
          "Structured generation"
        ],
        "optimizationTechniques": [
          "Source citation checks",
          "Template libraries",
          "Editor feedback loops"
        ],
        "performanceMetrics": [
          "Editor acceptance",
          "Factual-support rate",
          "Production time",
          "Rights incidents"
        ],
        "evaluationLoop": "Editorial review of sampled outputs and fact-check audits before broad release.",
        "challenges": [
          "Hallucinations",
          "Copyright",
          "Style drift",
          "Synthetic-content disclosure"
        ],
        "techStack": [
          "CMS",
          "Asset management",
          "LLM gateway",
          "Editorial workflow"
        ],
        "examples": [
          "Show notes",
          "Article summaries",
          "SEO metadata",
          "Social clips scripts"
        ],
        "relatedUseCases": [
          "marketing-content-generation",
          "gaming-npc-dialogue"
        ],
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Media Content Generation (Media & Content · Editorial Production), In a Large Language Model with RAG setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Summarization",
            "benefit": "In Media Content Generation (Media & Content · Editorial Production), In a Large Language Model with RAG setup, Compresses long documents to key points for executive review and triage. Extractive methods are safer; abstractive are more readable. Always link to source sections for verification."
          },
          {
            "name": "Structured generation",
            "benefit": "In Media Content Generation (Media & Content · Editorial Production), In a Large Language Model with RAG setup, Forces JSON, XML, or schema-valid outputs from LLMs for downstream systems. Eliminates parse failures in EHR, billing, and API integrations. Use grammar-guided decoding where available."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Media Content Generation pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Media & Content commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Show notes; Article summaries; SEO metadata; Social clips scripts",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Media Content Generation.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "media-image-tagging",
        "title": "Media Image Tagging",
        "domain": "Media & Content",
        "subdomain": "Digital Asset Management",
        "tags": [
          "computer vision",
          "metadata",
          "search"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Automatically tag media images with objects, scenes, people cues, and safety metadata for discovery workflows.",
        "businessValue": "Make large archives searchable and reduce manual metadata production.",
        "problem": "Media libraries contain millions of poorly tagged assets that editors cannot efficiently find.",
        "whyAiFit": "Vision and multimodal models produce semantic labels and embeddings for retrieval.",
        "solution": "Extract image embeddings and labels, map them to controlled vocabularies, route uncertain tags to editors, and index assets.",
        "architecture": {
          "type": "Vision tagging + semantic search",
          "pipeline": [
            {
              "step": "Asset Ingest",
              "detail": "Receive image, rights, collection, and existing metadata",
              "kind": "input"
            },
            {
              "step": "Vision Analysis",
              "detail": "Generate embeddings, object/scene labels, OCR, and safety signals",
              "kind": "process"
            },
            {
              "step": "Vocabulary Mapping",
              "detail": "Map raw labels to controlled editorial taxonomy",
              "kind": "process"
            },
            {
              "step": "Human Review",
              "detail": "Verify sensitive or low-confidence annotations",
              "kind": "process"
            },
            {
              "step": "Indexing",
              "detail": "Store metadata and vectors for DAM search",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Image",
          "format": "JPEG, PNG, TIFF plus rights and collection metadata",
          "notes": "Use consent and editorial policies for person-related tags."
        },
        "output": {
          "type": "Image metadata",
          "format": "Controlled tags, captions draft, embeddings, confidence",
          "notes": "Distinguish observed labels from inferred attributes."
        },
        "modelRecommendation": {
          "category": "Vision-Language Embedding Models",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Media & Content; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "Segment Anything (SAM) / SAM 2",
              "role": "Promptable segmentation",
              "whyFit": "Strong zero-shot masks for vision-language embedding models—useful for lesion, defect, or field boundary delineation before measurement."
            },
            {
              "name": "CLIP / SigLIP-class embeddings",
              "role": "Image–text alignment",
              "whyFit": "Powers visual search, weakly supervised labels, and OOD checks when paired with a text ontology."
            },
            {
              "name": "ViT / ConvNeXt fine-tuned classifiers",
              "role": "Supervised vision backbone",
              "whyFit": "Default production path for image classification with transfer learning on domain photos."
            },
            {
              "name": "YOLO / RT-DETR detectors",
              "role": "Real-time object detection",
              "whyFit": "When you must localize multiple instances per frame on edge hardware or production lines."
            },
            {
              "name": "Gemini Pro / GPT-4.1 vision",
              "role": "Multimodal reasoning layer",
              "whyFit": "Use for narrative explanations, rare-case reasoning, or combining image + policy text—not as sole safety-critical classifier."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a vision-language embedding models pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "Hugging Face + PyTorch",
              "purpose": "Vision, speech, and custom model pipelines",
              "fit": "Supports task-specific multimodal models, offline evaluation, and fine-tuning where a general LLM is insufficient."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Confidence threshold",
          "Vocabulary version",
          "Embedding dimension",
          "Review threshold"
        ],
        "algorithms": [
          "Image classification",
          "Object detection",
          "Multimodal embeddings",
          "OCR"
        ],
        "optimizationTechniques": [
          "Batch embedding",
          "Taxonomy mapping",
          "Active learning from editor corrections"
        ],
        "performanceMetrics": [
          "Tag precision",
          "Search success",
          "Editor correction rate",
          "Indexing throughput"
        ],
        "evaluationLoop": "Evaluate against editor-labeled assets and search-task studies.",
        "challenges": [
          "Ambiguous scenes",
          "Bias in person labels",
          "Rights metadata gaps",
          "Rare concepts"
        ],
        "techStack": [
          "DAM",
          "Vision inference",
          "Vector search",
          "Editorial review UI"
        ],
        "examples": [
          "Photo archive search",
          "Newsroom asset tagging",
          "Stock-media metadata"
        ],
        "relatedUseCases": [
          "media-content-recommendation",
          "manufacturing-quality-inspection"
        ],
        "algorithmDetails": [
          {
            "name": "Image classification",
            "benefit": "In Media Image Tagging (Media & Content · Digital Asset Management), In a Vision-Language Embedding Models setup, Assigns whole-image labels for triage at scale—disease, defect, content safety—before expert review. Transfer learning from strong backbones reduces labeled data needs. Add OOD detection when cameras or domains shift."
          },
          {
            "name": "Object detection",
            "benefit": "In Media Image Tagging (Media & Content · Digital Asset Management), In a Vision-Language Embedding Models setup, Localizes and classifies multiple objects per image—defects, vehicles, lesions. Enables counting and spatial analytics on factory lines and fields. Export bounding boxes to downstream measurement tools."
          },
          {
            "name": "Multimodal embeddings",
            "benefit": "In Media Image Tagging (Media & Content · Digital Asset Management), In a Vision-Language Embedding Models setup, Joint vectors for text, image, and audio enable cross-modal search and grounding. Powers visual product search, document figure retrieval, and drone advisory. Align training data with deployment sensors."
          },
          {
            "name": "OCR",
            "benefit": "In Media Image Tagging (Media & Content · Digital Asset Management), In a Vision-Language Embedding Models setup, Converts scanned text and photos to machine-readable strings—gateway for document AI. Use modern OCR with layout awareness for tables and handwriting where needed. Measure character error rate by document type."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Media Image Tagging pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Media & Content commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Photo archive search; Newsroom asset tagging; Stock-media metadata",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Media Image Tagging.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "media-ai-short-form-video-factory",
        "title": "AI Short-Form Video Factory",
        "domain": "Media & Content",
        "subdomain": "Content Production",
        "tags": [
          "2026",
          "production AI",
          "content production",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Transform approved long-form assets into branded, rights-aware short videos with editorial review.",
        "businessValue": "Reduces cycle time and decision friction in content production while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented approved source media and brand rules under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized approved source media and brand rules, retrieve relevant evidence, apply task-specific models and rules, then produce a cited publish-ready clips for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved publish-ready clips and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify approved source media and brand rules; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "publish-ready clips",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal content production pilot with expert review",
          "Controlled rollout using approved source media and brand rules",
          "Human-approved publish-ready clips integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Media & Content; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In AI Short-Form Video Factory (Media & Content · Content Production), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In AI Short-Form Video Factory (Media & Content · Content Production), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In AI Short-Form Video Factory (Media & Content · Content Production), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In AI Short-Form Video Factory (Media & Content · Content Production), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Dream Screen",
            "company": "YouTube",
            "description": "YouTube expanded generative creation features for Shorts, demonstrating platform-level adoption of assisted short-form production.",
            "period": "2024-2025"
          },
          {
            "name": "Firefly Video",
            "company": "Adobe",
            "description": "Adobe introduced Firefly video-generation and production tools with commercial-safety positioning for creative workflows.",
            "period": "2024-2025"
          },
          {
            "name": "OpusClip",
            "company": "OpusClip",
            "description": "OpusClip has popularized AI-assisted extraction of short clips from long-form video for creator and marketing workflows.",
            "period": "2024-2026"
          }
        ]
      }
    ],
    "real-estate.json": [
      {
        "id": "real-estate-valuation",
        "title": "Real Estate Valuation Estimate",
        "domain": "Real Estate",
        "subdomain": "Property Valuation",
        "tags": [
          "regression",
          "geospatial",
          "tabular ML"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Estimate a property's market value range from comparable sales, attributes, and local market conditions.",
        "businessValue": "Improve appraisal triage, pricing research, and portfolio monitoring.",
        "problem": "Comparable-sales analysis is time-intensive and local markets change rapidly.",
        "whyAiFit": "Regression models can combine property, location, and market signals into calibrated estimates.",
        "solution": "Select comparables, score property features, produce a valuation interval, and expose data provenance for expert review.",
        "architecture": {
          "type": "Geospatial hedonic pricing model",
          "pipeline": [
            {
              "step": "Property Intake",
              "detail": "Load address, attributes, condition, and transaction context",
              "kind": "input"
            },
            {
              "step": "Comparable Selection",
              "detail": "Retrieve recent, similar, geographically appropriate sales",
              "kind": "process"
            },
            {
              "step": "Feature Build",
              "detail": "Create property, location, and market trend features",
              "kind": "process"
            },
            {
              "step": "Value Estimate",
              "detail": "Predict price range and confidence",
              "kind": "process"
            },
            {
              "step": "Expert Review",
              "detail": "Show comparables, drivers, and exceptions to valuation staff",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Tabular / Geospatial",
          "format": "Property records, listings, sales, census and market data",
          "notes": "Validate data licenses and local coverage."
        },
        "output": {
          "type": "Valuation estimate",
          "format": "Point estimate, interval, comparables, driver summary",
          "notes": "Not a substitute for a regulated appraisal where required."
        },
        "modelRecommendation": {
          "category": "Geospatial Regression",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Real Estate; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "Chronos / TimesFM / Prophet-class",
              "role": "Time-series foundation forecasts",
              "whyFit": "Strong baselines for demand, load, and yield with minimal feature engineering."
            },
            {
              "name": "Temporal Fusion Transformer",
              "role": "Multivariate forecasting",
              "whyFit": "When many correlated series (SKU, region, weather) must be modeled jointly."
            },
            {
              "name": "XGBoost / LightGBM",
              "role": "Tabular regression",
              "whyFit": "Excels with engineered lags, holidays, and promotions—often beats deep models on structured ops data."
            },
            {
              "name": "GPT-4.1 / DeepSeek-R1",
              "role": "Scenario narration & planning",
              "whyFit": "Explains forecast drivers and drafts planning memos; not a replacement for calibrated numeric models."
            },
            {
              "name": "Llama 3.x (on-prem)",
              "role": "Private batch analytics",
              "whyFit": "For sensitive planning data that cannot use external APIs."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a geospatial regression pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Comparable radius",
          "Recency window",
          "Prediction interval",
          "Market adjustment"
        ],
        "algorithms": [
          "Hedonic regression",
          "Gradient boosting",
          "Nearest-neighbor comparable selection"
        ],
        "optimizationTechniques": [
          "Spatial cross-validation",
          "Outlier handling",
          "Market-regime monitoring"
        ],
        "performanceMetrics": [
          "MAE",
          "Median absolute percentage error",
          "Interval coverage",
          "Appraiser override rate"
        ],
        "evaluationLoop": "Backtest by transaction date and geography, comparing estimates with closed sales.",
        "challenges": [
          "Sparse transactions",
          "Renovation condition",
          "Market shifts",
          "Fair-lending implications"
        ],
        "techStack": [
          "MLS/public records",
          "Geocoder",
          "Feature store",
          "Valuation dashboard"
        ],
        "examples": [
          "Portfolio valuation",
          "Listing price research",
          "Tax-assessment review"
        ],
        "relatedUseCases": [
          "real-estate-listing-generator",
          "insurance-underwriting-assist"
        ],
        "algorithmDetails": [
          {
            "name": "Hedonic regression",
            "benefit": "In Real Estate Valuation Estimate (Real Estate · Property Valuation), In a Geospatial Regression setup, Estimates how property or product attributes contribute to price—interpretable coefficients for appraisals and comps. Handles nonlinear amenity effects with splines or GBM extensions. Document assumptions for regulatory review."
          },
          {
            "name": "Gradient boosting",
            "benefit": "In Real Estate Valuation Estimate (Real Estate · Property Valuation), In a Geospatial Regression setup, Ensemble of decision trees excels on tabular data with mixed types, missing values, and nonlinear interactions. Strong default for fraud, credit, churn, and yield prediction with SHAP explainability. Use monotonic constraints when business rules require directional consistency."
          },
          {
            "name": "Nearest-neighbor comparable selection",
            "benefit": "In Real Estate Valuation Estimate (Real Estate · Property Valuation), In a Geospatial Regression setup, Finds similar past transactions or properties for appraisal and underwriting benchmarks. k-NN with learned embeddings improves comp quality over zip-code averages. Document why comps were chosen for auditors."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Real Estate Valuation Estimate pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Real Estate commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Portfolio valuation; Listing price research; Tax-assessment review",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Real Estate Valuation Estimate.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "real-estate-listing-generator",
        "title": "Real Estate Listing Generator",
        "domain": "Real Estate",
        "subdomain": "Listing Operations",
        "tags": [
          "LLM",
          "generation",
          "compliance"
        ],
        "difficulty": "Beginner",
        "buildComplexity": "Low",
        "summary": "Draft property listing descriptions from verified property facts, photos, and brokerage style rules.",
        "businessValue": "Reduce listing turnaround time while improving consistency and compliance review.",
        "problem": "Agents repeatedly convert structured property details into channel-specific marketing copy.",
        "whyAiFit": "LLMs can create readable drafts from supplied facts and templates.",
        "solution": "Validate listing facts, generate variants, check fair-housing and advertising policy, and submit for agent approval.",
        "architecture": {
          "type": "Constrained content generation",
          "pipeline": [
            {
              "step": "Listing Facts",
              "detail": "Load verified attributes, amenities, location facts, and photo captions",
              "kind": "input"
            },
            {
              "step": "Style Retrieval",
              "detail": "Fetch brokerage voice guide and approved templates",
              "kind": "process"
            },
            {
              "step": "Draft Generation",
              "detail": "Create MLS, web, and social descriptions",
              "kind": "process"
            },
            {
              "step": "Compliance Check",
              "detail": "Flag unsupported, discriminatory, or regulated claims",
              "kind": "process"
            },
            {
              "step": "Agent Approval",
              "detail": "Licensed agent edits and approves publication",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Structured property data / Images",
          "format": "Verified listing fields, captions, style guide",
          "notes": "Do not infer protected-class or neighborhood demographics."
        },
        "output": {
          "type": "Listing draft",
          "format": "Channel copy, feature bullets, compliance flags",
          "notes": "Agent verifies all claims before publish."
        },
        "modelRecommendation": {
          "category": "Large Language Model",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Real Estate; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Temperature",
          "Channel length",
          "Style profile",
          "Claim allowlist"
        ],
        "algorithms": [
          "Structured generation",
          "Retrieval-augmented generation",
          "Policy classification"
        ],
        "optimizationTechniques": [
          "Fact-slot constraints",
          "Template reuse",
          "Compliance linting"
        ],
        "performanceMetrics": [
          "Agent acceptance",
          "Fact error rate",
          "Time saved",
          "Compliance flags"
        ],
        "evaluationLoop": "Broker review of generated listings and periodic fair-housing compliance audits.",
        "challenges": [
          "Hallucinated amenities",
          "Fair-housing violations",
          "Photo-caption errors",
          "Local disclosure rules"
        ],
        "techStack": [
          "MLS",
          "Listing CMS",
          "LLM gateway",
          "Compliance workflow"
        ],
        "examples": [
          "MLS descriptions",
          "Rental listings",
          "Property brochure drafts"
        ],
        "relatedUseCases": [
          "real-estate-valuation",
          "marketing-content-generation"
        ],
        "algorithmDetails": [
          {
            "name": "Structured generation",
            "benefit": "In Real Estate Listing Generator (Real Estate · Listing Operations), In a Large Language Model setup, Forces JSON, XML, or schema-valid outputs from LLMs for downstream systems. Eliminates parse failures in EHR, billing, and API integrations. Use grammar-guided decoding where available."
          },
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Real Estate Listing Generator (Real Estate · Listing Operations), In a Large Language Model setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Policy classification",
            "benefit": "In Real Estate Listing Generator (Real Estate · Listing Operations), In a Large Language Model setup, Maps free-text or metadata to policy categories for routing and enforcement. Speeds content moderation and internal policy helpdesks. Maintain taxonomy versioning when regulations change."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Real Estate Listing Generator pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Real Estate commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: MLS descriptions; Rental listings; Property brochure drafts",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Real Estate Listing Generator.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      }
    ],
    "retail.json": [
      {
        "id": "retail-product-recommendations",
        "title": "Personalized Product Recommendations",
        "domain": "Retail & E-commerce",
        "subdomain": "Merchandising",
        "tags": [
          "recommendations",
          "embeddings",
          "personalization"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Rank products for each shopper using behavior, catalog embeddings, and business rules.",
        "businessValue": "Increase conversion, AOV, and engagement across home and PDP surfaces.",
        "problem": "Static merchandising ignores individual intent and context.",
        "whyAiFit": "Collaborative filtering and embedding retrieval capture affinity at scale.",
        "solution": "Two-tower or session models retrieve candidates; a ranker reorders under business constraints.",
        "architecture": {
          "type": "Hybrid embeddings + ranking ML",
          "pipeline": [
            {
              "step": "Event Stream",
              "detail": "Clicks, views, purchases, search",
              "kind": "input"
            },
            {
              "step": "Candidate Generation",
              "detail": "Embedding ANN retrieval / CF",
              "kind": "process"
            },
            {
              "step": "Ranking",
              "detail": "Learn-to-rank with context features",
              "kind": "process"
            },
            {
              "step": "Business Rules",
              "detail": "Stock, margin, diversity filters",
              "kind": "process"
            },
            {
              "step": "Serve",
              "detail": "Personalized shelves via API",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Tabular / Behavioral events",
          "format": "User-item logs + catalog",
          "notes": "Cold-start users need content features."
        },
        "output": {
          "type": "Ranked list",
          "format": "Product IDs + scores",
          "notes": "Per placement slot."
        },
        "modelRecommendation": {
          "category": "Embedding Models + Learning-to-Rank",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Retail & E-commerce; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a embedding models + learning-to-rank pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Embedding dim",
          "ANN top-k",
          "Diversity lambda",
          "Freshness decay"
        ],
        "algorithms": [
          "Two-tower retrieval",
          "Approximate nearest neighbors",
          "Learning-to-rank"
        ],
        "optimizationTechniques": [
          "Negative sampling",
          "Exploration/exploitation",
          "Feature caching",
          "A/B testing"
        ],
        "performanceMetrics": [
          "CTR",
          "Conversion",
          "Revenue per visitor",
          "Catalog coverage",
          "Latency"
        ],
        "evaluationLoop": "Offline ranking metrics (NDCG) then online A/B tests per placement.",
        "challenges": [
          "Cold start",
          "Feedback loops",
          "Seasonality",
          "Privacy preferences"
        ],
        "techStack": [
          "Event pipeline",
          "Feature store",
          "ANN index",
          "Experimentation platform"
        ],
        "examples": [
          "Homepage for-you rails",
          "Frequently bought together",
          "Email product picks"
        ],
        "relatedUseCases": [
          "retail-visual-search",
          "retail-demand-forecasting",
          "media-content-recommendation"
        ],
        "algorithmDetails": [
          {
            "name": "Two-tower retrieval",
            "benefit": "In Personalized Product Recommendations (Retail & E-commerce · Merchandising), In an Embedding Models + Learning-to-Rank setup, Separate encoders for queries and items enable billion-scale recommendation and search. Trained with in-batch negatives and click logs. Refresh item tower when catalog changes frequently."
          },
          {
            "name": "Approximate nearest neighbors",
            "benefit": "In Personalized Product Recommendations (Retail & E-commerce · Merchandising), In an Embedding Models + Learning-to-Rank setup, Retrieves semantically similar items in milliseconds at scale using vector indexes (HNSW, IVF). Essential for RAG, deduplication, and recommendation when brute-force search is too slow. Rebuild or refresh indexes when embeddings or catalog drift; monitor recall@k on held-out queries."
          },
          {
            "name": "Learning-to-rank",
            "benefit": "In Personalized Product Recommendations (Retail & E-commerce · Merchandising), In an Embedding Models + Learning-to-Rank setup, Orders search results by relevance labels—better than raw cosine for product, talent, and legal search. Pairwise and listwise losses optimize user clicks and conversions. Refresh with click logs and editorial judgments."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Personalized Product Recommendations pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Retail & E-commerce commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Homepage for-you rails; Frequently bought together; Email product picks",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Personalized Product Recommendations.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "retail-visual-search",
        "title": "Visual Product Search",
        "domain": "Retail & E-commerce",
        "subdomain": "Discovery",
        "tags": [
          "computer vision",
          "embeddings",
          "search"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Let shoppers upload a photo and find visually similar products in the catalog.",
        "businessValue": "Improve discovery when shoppers lack the right keywords.",
        "problem": "Text search fails for style and appearance-driven shopping.",
        "whyAiFit": "Vision embeddings map images into a searchable similarity space.",
        "solution": "Embed catalog images offline; embed query photo online; ANN retrieve and re-rank.",
        "architecture": {
          "type": "Vision embedding retrieval pipeline",
          "pipeline": [
            {
              "step": "Catalog Indexing",
              "detail": "Embed product images offline",
              "kind": "input"
            },
            {
              "step": "Query Upload",
              "detail": "User photo intake",
              "kind": "process"
            },
            {
              "step": "Query Embedding",
              "detail": "Same vision encoder",
              "kind": "process"
            },
            {
              "step": "ANN Search",
              "detail": "Nearest catalog vectors",
              "kind": "process"
            },
            {
              "step": "Filters & Rank",
              "detail": "Price, size, availability",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Image",
          "format": "JPEG/PNG smartphone photos",
          "notes": "Optional crop/object detection first."
        },
        "output": {
          "type": "Ranked product list",
          "format": "IDs + similarity scores",
          "notes": "Show visual matches with attributes."
        },
        "modelRecommendation": {
          "category": "Vision Embedding / Contrastive Image Models",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Retail & E-commerce; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "Segment Anything (SAM) / SAM 2",
              "role": "Promptable segmentation",
              "whyFit": "Strong zero-shot masks for vision embedding / contrastive image models—useful for lesion, defect, or field boundary delineation before measurement."
            },
            {
              "name": "CLIP / SigLIP-class embeddings",
              "role": "Image–text alignment",
              "whyFit": "Powers visual search, weakly supervised labels, and OOD checks when paired with a text ontology."
            },
            {
              "name": "ViT / ConvNeXt fine-tuned classifiers",
              "role": "Supervised vision backbone",
              "whyFit": "Default production path for image classification with transfer learning on domain photos."
            },
            {
              "name": "YOLO / RT-DETR detectors",
              "role": "Real-time object detection",
              "whyFit": "When you must localize multiple instances per frame on edge hardware or production lines."
            },
            {
              "name": "Gemini Pro / GPT-4.1 vision",
              "role": "Multimodal reasoning layer",
              "whyFit": "Use for narrative explanations, rare-case reasoning, or combining image + policy text—not as sole safety-critical classifier."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a vision embedding / contrastive image models pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "Hugging Face + PyTorch",
              "purpose": "Vision, speech, and custom model pipelines",
              "fit": "Supports task-specific multimodal models, offline evaluation, and fine-tuning where a general LLM is insufficient."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Embedding dimension",
          "Image resolution",
          "ANN efSearch",
          "Score threshold"
        ],
        "algorithms": [
          "Contrastive learning",
          "Cosine similarity search",
          "Optional object detection"
        ],
        "optimizationTechniques": [
          "Hard-negative mining",
          "Multi-view catalog images",
          "Caching popular queries"
        ],
        "performanceMetrics": [
          "Recall@k",
          "Click-through",
          "Conversion from visual search",
          "Latency"
        ],
        "evaluationLoop": "Human-judged relevance sets + online CTR experiments.",
        "challenges": [
          "Lighting/occlusion",
          "Brand duplicates",
          "Category confusion",
          "Mobile bandwidth"
        ],
        "techStack": [
          "Image CDN",
          "Vision model serving",
          "Vector index",
          "Search API"
        ],
        "examples": [
          "Fashion look-alike search",
          "Home decor match",
          "Marketplace search-by-image"
        ],
        "relatedUseCases": [
          "retail-product-recommendations",
          "media-image-tagging"
        ],
        "algorithmDetails": [
          {
            "name": "Contrastive learning",
            "benefit": "In Visual Product Search (Retail & E-commerce · Discovery), In a Vision Embedding / Contrastive Image Models setup, Trains embeddings so similar pairs are close and dissimilar pairs are far—improves retrieval and few-shot classification. Powerful for multimodal alignment (image–text) and deduplication. Needs careful negative sampling to avoid collapse."
          },
          {
            "name": "Cosine similarity search",
            "benefit": "In Visual Product Search (Retail & E-commerce · Discovery), In a Vision Embedding / Contrastive Image Models setup, Vector search using cosine distance—standard for text and image embeddings in production indexes. Scale with approximate nearest neighbor libraries and shard by tenant or catalog partition. Track query latency and hit rate by segment."
          },
          {
            "name": "Optional object detection",
            "benefit": "In Visual Product Search (Retail & E-commerce · Discovery), In a Vision Embedding / Contrastive Image Models setup, Detects objects that may be absent (PPE, lesions)—avoids false alarms when object missing is informative. Adjust decision thresholds per safety criticality. Useful in workplace safety and medical screening assist."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Visual Product Search pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Retail & E-commerce commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Fashion look-alike search; Home decor match; Marketplace search-by-image",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Visual Product Search.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "retail-demand-forecasting",
        "title": "Demand Forecasting for Inventory",
        "domain": "Retail & E-commerce",
        "subdomain": "Supply Planning",
        "tags": [
          "time-series",
          "forecasting",
          "tabular"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Forecast SKU-level demand to optimize inventory, promotions, and replenishment.",
        "businessValue": "Reduce stockouts and overstock while improving working capital.",
        "problem": "Demand is noisy across seasonality, promos, and local shocks.",
        "whyAiFit": "Time-series and gradient boosting models capture complex demand drivers at scale.",
        "solution": "Hierarchical forecasting across store/SKU with promo and price features feeding replenishment.",
        "architecture": {
          "type": "Time-series forecasting / hybrid classical ML",
          "pipeline": [
            {
              "step": "History Load",
              "detail": "Sales, inventory, promo calendar",
              "kind": "input"
            },
            {
              "step": "Feature Build",
              "detail": "Lags, seasonality, price elasticity proxies",
              "kind": "process"
            },
            {
              "step": "Forecast Model",
              "detail": "SKU-store horizon predictions",
              "kind": "process"
            },
            {
              "step": "Reconcile",
              "detail": "Hierarchical consistency",
              "kind": "process"
            },
            {
              "step": "Plan Export",
              "detail": "Replenishment / buy recommendations",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Tabular / Time-series",
          "format": "Daily sales panels + promo flags",
          "notes": "Include weather/events if available."
        },
        "output": {
          "type": "Forecast series",
          "format": "Point + interval forecasts per SKU",
          "notes": "Multi-horizon (7/28/90 days)."
        },
        "modelRecommendation": {
          "category": "Time-Series Forecasting Model",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Retail & E-commerce; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "Chronos / TimesFM / Prophet-class",
              "role": "Time-series foundation forecasts",
              "whyFit": "Strong baselines for demand, load, and yield with minimal feature engineering."
            },
            {
              "name": "Temporal Fusion Transformer",
              "role": "Multivariate forecasting",
              "whyFit": "When many correlated series (SKU, region, weather) must be modeled jointly."
            },
            {
              "name": "XGBoost / LightGBM",
              "role": "Tabular regression",
              "whyFit": "Excels with engineered lags, holidays, and promotions—often beats deep models on structured ops data."
            },
            {
              "name": "GPT-4.1 / DeepSeek-R1",
              "role": "Scenario narration & planning",
              "whyFit": "Explains forecast drivers and drafts planning memos; not a replacement for calibrated numeric models."
            },
            {
              "name": "Llama 3.x (on-prem)",
              "role": "Private batch analytics",
              "whyFit": "For sensitive planning data that cannot use external APIs."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a time-series forecasting model pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Forecast horizon",
          "Training window",
          "Quantile levels",
          "Hierarchy aggregation"
        ],
        "algorithms": [
          "Gradient boosting",
          "Temporal deep learning",
          "Hierarchical reconciliation"
        ],
        "optimizationTechniques": [
          "Intermittent demand methods",
          "Promo uplift models",
          "Backtesting automation"
        ],
        "performanceMetrics": [
          "WAPE/MAPE",
          "Bias",
          "Stockout rate",
          "Inventory turns",
          "Forecast value added"
        ],
        "evaluationLoop": "Rolling origin backtests; planner override analysis; A/B on replenishment policies.",
        "challenges": [
          "Sparse SKUs",
          "Promo leakage",
          "Supply constraints",
          "New product cold start"
        ],
        "techStack": [
          "Data warehouse",
          "Forecasting service",
          "Planning system integration",
          "Dashboards"
        ],
        "examples": [
          "Grocery replenishment",
          "Fashion buy planning",
          "Marketplace seller forecasts"
        ],
        "relatedUseCases": [
          "manufacturing-demand-planning",
          "logistics-route-optimization",
          "retail-product-recommendations"
        ],
        "algorithmDetails": [
          {
            "name": "Gradient boosting",
            "benefit": "In Demand Forecasting for Inventory (Retail & E-commerce · Supply Planning), In a Time-Series Forecasting Model setup, Ensemble of decision trees excels on tabular data with mixed types, missing values, and nonlinear interactions. Strong default for fraud, credit, churn, and yield prediction with SHAP explainability. Use monotonic constraints when business rules require directional consistency."
          },
          {
            "name": "Temporal deep learning",
            "benefit": "In Demand Forecasting for Inventory (Retail & E-commerce · Supply Planning), In a Time-Series Forecasting Model setup, LSTMs, TCNs, and transformers on sequences for demand, ECG, and telemetry. Captures long-range dependencies rule engines miss. Needs careful train/validation splits respecting time order."
          },
          {
            "name": "Hierarchical reconciliation",
            "benefit": "In Demand Forecasting for Inventory (Retail & E-commerce · Supply Planning), In a Time-Series Forecasting Model setup, Adjusts independent forecasts so child series sum to parent totals without large accuracy loss. Keeps finance and operations on one number. Automate in planning pipelines after model refresh."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Demand Forecasting for Inventory pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Retail & E-commerce commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Grocery replenishment; Fashion buy planning; Marketplace seller forecasts",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Demand Forecasting for Inventory.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "retail-customer-review-insights",
        "title": "Customer Review Insight Mining",
        "domain": "Retail & E-commerce",
        "subdomain": "Voice of Customer",
        "tags": [
          "NLP",
          "sentiment",
          "topic modeling"
        ],
        "difficulty": "Beginner",
        "buildComplexity": "Low",
        "summary": "Mine product reviews for themes, sentiment, and actionable product issues.",
        "businessValue": "Prioritize product fixes and messaging based on real customer language.",
        "problem": "Thousands of reviews go unread; qualitative insights stay anecdotal.",
        "whyAiFit": "NLP clusters themes and extracts aspect-level sentiment at scale.",
        "solution": "Classify aspects/sentiment and generate weekly insight briefs for merchandising and QA.",
        "architecture": {
          "type": "NLP classification + LLM summarization",
          "pipeline": [
            {
              "step": "Ingest Reviews",
              "detail": "Marketplace and site reviews",
              "kind": "input"
            },
            {
              "step": "Clean & Dedup",
              "detail": "Spam/bot filtering",
              "kind": "process"
            },
            {
              "step": "Aspect Sentiment",
              "detail": "Tag quality, fit, shipping, etc.",
              "kind": "process"
            },
            {
              "step": "Theme Cluster",
              "detail": "Group emerging issues",
              "kind": "process"
            },
            {
              "step": "Insight Brief",
              "detail": "LLM executive summary",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Text",
          "format": "Review text + rating + SKU metadata",
          "notes": "Multi-language common."
        },
        "output": {
          "type": "Structured insights",
          "format": "Themes JSON + summary markdown",
          "notes": "Trend over time charts."
        },
        "modelRecommendation": {
          "category": "Large Language Model / Text Classification",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Retail & E-commerce; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit large language model / text classification workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model / text classification pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Batch size",
          "Temperature low for labeling",
          "Cluster count",
          "Language detection"
        ],
        "algorithms": [
          "Sentiment analysis",
          "Topic clustering",
          "Aspect extraction"
        ],
        "optimizationTechniques": [
          "Few-shot labeling",
          "Active learning on edge reviews",
          "Caching embeddings"
        ],
        "performanceMetrics": [
          "Aspect F1",
          "Theme coherence",
          "Analyst usefulness rating",
          "Time saved"
        ],
        "evaluationLoop": "Human-labeled review sample; weekly product-team feedback on briefs.",
        "challenges": [
          "Sarcasm",
          "Fake reviews",
          "Multi-aspect sentences",
          "Language mix"
        ],
        "techStack": [
          "Review warehouse",
          "NLP pipeline",
          "BI dashboard",
          "Alerting"
        ],
        "examples": [
          "Defect spike detection",
          "Size/fit insights for apparel",
          "Competitor review benchmarking"
        ],
        "relatedUseCases": [
          "marketing-sentiment-listening",
          "retail-product-recommendations"
        ],
        "algorithmDetails": [
          {
            "name": "Sentiment analysis",
            "benefit": "In Customer Review Insight Mining (Retail & E-commerce · Voice of Customer), In a Large Language Model / Text Classification setup, Estimates polarity and tone in reviews, social, and surveys for brand and product insights. Aspect-level sentiment is more actionable than document-level alone. Watch sarcasm and domain-specific negation."
          },
          {
            "name": "Topic clustering",
            "benefit": "In Customer Review Insight Mining (Retail & E-commerce · Voice of Customer), In a Large Language Model / Text Classification setup, Discovers emergent themes in unstructured feedback without predefined codes. Helps product and policy teams spot new issues early. Name clusters with human review before executive reporting."
          },
          {
            "name": "Aspect extraction",
            "benefit": "In Customer Review Insight Mining (Retail & E-commerce · Voice of Customer), In a Large Language Model / Text Classification setup, Pulls fine-grained opinion facets (price, support, delivery) from reviews or surveys for actionable dashboards. Combine with sentiment per aspect to prioritize product or service fixes. Domain-specific aspect taxonomies outperform generic open extraction in regulated reporting."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Customer Review Insight Mining pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Retail & E-commerce commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Defect spike detection; Size/fit insights for apparel; Competitor review benchmarking",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Customer Review Insight Mining.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "retail-ai-shopping-concierge",
        "title": "AI Shopping Concierge",
        "domain": "Retail & E-commerce",
        "subdomain": "Conversational Commerce",
        "tags": [
          "2026",
          "production AI",
          "conversational commerce",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Provide a multimodal product advisor that respects inventory, policies, and customer intent.",
        "businessValue": "Reduces cycle time and decision friction in conversational commerce while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented catalog, shopper dialogue, and images under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized catalog, shopper dialogue, and images, retrieve relevant evidence, apply task-specific models and rules, then produce a cited personalized cart for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved personalized cart and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify catalog, shopper dialogue, and images; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "personalized cart",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal conversational commerce pilot with expert review",
          "Controlled rollout using catalog, shopper dialogue, and images",
          "Human-approved personalized cart integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Retail & E-commerce; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In AI Shopping Concierge (Retail & E-commerce · Conversational Commerce), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In AI Shopping Concierge (Retail & E-commerce · Conversational Commerce), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In AI Shopping Concierge (Retail & E-commerce · Conversational Commerce), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In AI Shopping Concierge (Retail & E-commerce · Conversational Commerce), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Rufus",
            "company": "Amazon",
            "description": "Amazon launched Rufus, a generative shopping assistant that answers product and shopping questions using catalog context.",
            "period": "2024-2025"
          },
          {
            "name": "GenAI Search",
            "company": "Walmart",
            "description": "Walmart introduced generative AI search and shopping experiences designed to turn intent into more useful product discovery.",
            "period": "2024-2025"
          },
          {
            "name": "Sidekick",
            "company": "Shopify",
            "description": "Shopify rolled out Sidekick for merchant assistance, illustrating conversational support connected to commerce operations.",
            "period": "2024-2025"
          }
        ]
      }
    ],
    "scientific-research.json": [
      {
        "id": "science-literature-mining",
        "title": "Scientific Literature Mining",
        "domain": "Scientific Research",
        "subdomain": "Research Intelligence",
        "tags": [
          "agents",
          "RAG",
          "knowledge graphs"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Search, screen, extract, and synthesize scientific literature into traceable evidence maps for researchers.",
        "businessValue": "Reduce literature-review time while making evidence provenance and uncertainty visible.",
        "problem": "Researchers must keep up with a rapidly growing, heterogeneous literature across databases and formats.",
        "whyAiFit": "Retrieval, information extraction, and tool-using agents can organize papers and surface cited evidence.",
        "solution": "Plan database searches, retrieve licensed metadata and full text, extract structured findings, build evidence maps, and require researcher review.",
        "architecture": {
          "type": "Tool-using literature research agent",
          "pipeline": [
            {
              "step": "Research Question",
              "detail": "Capture PICO-style question, scope, inclusion criteria, and date range",
              "kind": "input"
            },
            {
              "step": "Search Planning",
              "detail": "Formulate reproducible queries across approved scholarly sources",
              "kind": "process"
            },
            {
              "step": "Retrieval and Screening",
              "detail": "Deduplicate records and screen against inclusion criteria",
              "kind": "process"
            },
            {
              "step": "Evidence Extraction",
              "detail": "Extract methods, population, outcomes, limitations, and cited spans",
              "kind": "process"
            },
            {
              "step": "Researcher Review",
              "detail": "Verify evidence table, synthesis, and bibliography",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Scientific text / Metadata",
          "format": "Research question, article metadata, licensed full text",
          "notes": "Respect publisher licenses and copyright."
        },
        "output": {
          "type": "Evidence synthesis",
          "format": "Cited evidence table, study map, search log, draft narrative",
          "notes": "Researchers validate every conclusion."
        },
        "modelRecommendation": {
          "category": "Large Language Model with RAG and Scholarly Tools",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Scientific Research; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model with rag and scholarly tools pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Search-plan-extract literature agent with researcher checkpoints",
          "tools": [
            "Scholarly database search",
            "DOI/metadata lookup",
            "PDF text extraction",
            "Reference graph search",
            "Citation manager export"
          ],
          "notes": "Log every query and source; require researcher approval for inclusion decisions and final synthesis."
        },
        "modelParameters": [
          "Search depth",
          "Retrieval top-k",
          "Screening threshold",
          "Extraction schema"
        ],
        "algorithms": [
          "Hybrid retrieval",
          "Information extraction",
          "Citation graph analysis",
          "Evidence synthesis"
        ],
        "optimizationTechniques": [
          "Deduplication",
          "Query expansion",
          "Citation verification",
          "Structured extraction schemas"
        ],
        "performanceMetrics": [
          "Screening recall",
          "Extraction accuracy",
          "Citation precision",
          "Researcher time saved"
        ],
        "evaluationLoop": "Benchmark against expert-curated reviews and audit citations and exclusions.",
        "challenges": [
          "Publication bias",
          "Paywalls",
          "Hallucinated citations",
          "Conflicting studies"
        ],
        "techStack": [
          "Scholarly APIs",
          "Document parser",
          "Vector index",
          "Citation manager",
          "Research workspace"
        ],
        "examples": [
          "Systematic-review assist",
          "Drug-target landscape",
          "Methods survey"
        ],
        "relatedUseCases": [
          "science-experiment-analysis",
          "government-policy-analysis"
        ],
        "algorithmDetails": [
          {
            "name": "Hybrid retrieval",
            "benefit": "In Scientific Literature Mining (Scientific Research · Research Intelligence), In a Large Language Model with RAG and Scholarly Tools setup, Combines keyword (BM25) and semantic search so exact IDs and paraphrases both hit. Reduces missed retrieval on SKUs, statutes, and error codes. Tune fusion weights per collection with offline eval."
          },
          {
            "name": "Information extraction",
            "benefit": "In Scientific Literature Mining (Scientific Research · Research Intelligence), In a Large Language Model with RAG and Scholarly Tools setup, Turns unstructured text into typed records (events, obligations, vitals) for databases and workflows. Layout-aware models handle tables and checkboxes in scans. Confidence per field drives selective human QA."
          },
          {
            "name": "Citation graph analysis",
            "benefit": "In Scientific Literature Mining (Scientific Research · Research Intelligence), In a Large Language Model with RAG and Scholarly Tools setup, Maps how claims, patents, or papers cite one another to surface authority, novelty, and related prior art. Graph metrics (PageRank, community detection) prioritize review targets. In legal and research copilots, citations reduce hallucinated references."
          },
          {
            "name": "Evidence synthesis",
            "benefit": "In Scientific Literature Mining (Scientific Research · Research Intelligence), In a Large Language Model with RAG and Scholarly Tools setup, Combines heterogeneous signals (stats, quotes, sensor data) into a coherent recommendation narrative. Reduces siloed reading across teams. Structure output as claim–evidence–confidence triples."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Scientific Literature Mining pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Scientific Research commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Systematic-review assist; Drug-target landscape; Methods survey",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Scientific Literature Mining.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "science-experiment-analysis",
        "title": "Experiment Analysis Assistant",
        "domain": "Scientific Research",
        "subdomain": "Data Analysis",
        "tags": [
          "statistics",
          "ML",
          "scientific computing"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Assist researchers in validating datasets, selecting analyses, and producing reproducible result summaries.",
        "businessValue": "Shorten analysis cycles while improving statistical rigor and reproducibility.",
        "problem": "Experimental datasets are complex, and ad hoc analysis can introduce errors, p-hacking, or irreproducible results.",
        "whyAiFit": "Statistical tooling and models can automate checks, identify patterns, and generate transparent analysis reports.",
        "solution": "Validate data and preregistered assumptions, run approved statistical workflows, generate figures and diagnostics, and require researcher interpretation.",
        "architecture": {
          "type": "Reproducible statistical analysis workflow",
          "pipeline": [
            {
              "step": "Data Intake",
              "detail": "Load data, schema, protocol, and analysis plan",
              "kind": "input"
            },
            {
              "step": "Quality Validation",
              "detail": "Check missingness, outliers, units, and protocol deviations",
              "kind": "process"
            },
            {
              "step": "Analysis Selection",
              "detail": "Recommend approved tests or models based on design assumptions",
              "kind": "process"
            },
            {
              "step": "Compute and Diagnose",
              "detail": "Run reproducible scripts, effect sizes, uncertainty, and diagnostics",
              "kind": "process"
            },
            {
              "step": "Researcher Interpretation",
              "detail": "Review outputs, limitations, and publishable report",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Tabular / Scientific data",
          "format": "Experimental measurements, metadata, protocol, analysis plan",
          "notes": "Preserve raw data and provenance."
        },
        "output": {
          "type": "Analysis report",
          "format": "Reproducible code, figures, statistics, diagnostics, limitations",
          "notes": "Researcher validates interpretation and claims."
        },
        "modelRecommendation": {
          "category": "Statistical Modeling + Scientific ML",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Scientific Research; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a statistical modeling + scientific ml pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Significance level",
          "Priors",
          "Multiple-testing correction",
          "Random seed"
        ],
        "algorithms": [
          "Hypothesis testing",
          "Mixed-effects modeling",
          "Bayesian inference",
          "Cross-validation"
        ],
        "optimizationTechniques": [
          "Data validation",
          "Pre-registered analysis templates",
          "Reproducible environments"
        ],
        "performanceMetrics": [
          "Reproducibility rate",
          "Calibration",
          "Effect-size stability",
          "Diagnostic pass rate"
        ],
        "evaluationLoop": "Use simulated data, held-out replications, and independent statistician review for critical studies.",
        "challenges": [
          "Confounding",
          "Multiple comparisons",
          "Small samples",
          "Data provenance"
        ],
        "techStack": [
          "Notebook platform",
          "Statistical packages",
          "Workflow orchestrator",
          "Versioned data store"
        ],
        "examples": [
          "Clinical trial analysis",
          "Materials experiment modeling",
          "Lab QC dashboards"
        ],
        "relatedUseCases": [
          "science-literature-mining",
          "agriculture-yield-prediction"
        ],
        "algorithmDetails": [
          {
            "name": "Hypothesis testing",
            "benefit": "In Experiment Analysis Assistant (Scientific Research · Data Analysis), In a Statistical Modeling + Scientific ML setup, Validates whether observed lifts (A/B tests, policy changes) exceed chance with statistical rigor. Prevents overreacting to noisy campaign or clinical pilot results. Pre-register metrics and guard against peeking."
          },
          {
            "name": "Mixed-effects modeling",
            "benefit": "In Experiment Analysis Assistant (Scientific Research · Data Analysis), In a Statistical Modeling + Scientific ML setup, Models grouped data (patients, stores, fields) with random effects for heterogeneity. Improves forecasts and trials analysis when units differ systematically. Report fixed and random components for scientists."
          },
          {
            "name": "Bayesian inference",
            "benefit": "In Experiment Analysis Assistant (Scientific Research · Data Analysis), In a Statistical Modeling + Scientific ML setup, Quantifies uncertainty in parameters and predictions—valuable when decisions need credible intervals, not point estimates. Supports prior knowledge from domain experts and updates as new evidence arrives. Report intervals to stakeholders so low-data regions trigger escalation."
          },
          {
            "name": "Cross-validation",
            "benefit": "In Experiment Analysis Assistant (Scientific Research · Data Analysis), In a Statistical Modeling + Scientific ML setup, Estimates generalization with multiple train/validation splits—guards against lucky single splits on small datasets. Use stratified or grouped CV when labels or users cluster. Report variance across folds, not just mean metrics."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Experiment Analysis Assistant pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Scientific Research commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Clinical trial analysis; Materials experiment modeling; Lab QC dashboards",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Experiment Analysis Assistant.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "science-ai-protein-design-copilot",
        "title": "Protein Design Copilot",
        "domain": "Scientific Research",
        "subdomain": "Computational Biology",
        "tags": [
          "2026",
          "production AI",
          "computational biology",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Propose and rank protein design hypotheses while keeping wet-lab validation and biosafety review central.",
        "businessValue": "Reduces cycle time and decision friction in computational biology while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented target constraints and assay results under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized target constraints and assay results, retrieve relevant evidence, apply task-specific models and rules, then produce a cited ranked design hypotheses for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved ranked design hypotheses and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify target constraints and assay results; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "ranked design hypotheses",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal computational biology pilot with expert review",
          "Controlled rollout using target constraints and assay results",
          "Human-approved ranked design hypotheses integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Scientific Research; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Protein Design Copilot (Scientific Research · Computational Biology), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In Protein Design Copilot (Scientific Research · Computational Biology), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In Protein Design Copilot (Scientific Research · Computational Biology), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In Protein Design Copilot (Scientific Research · Computational Biology), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "AlphaFold 3",
            "company": "Google DeepMind and Isomorphic Labs",
            "description": "Google DeepMind introduced AlphaFold 3 for biomolecular structure prediction, a major enabling capability for research workflows.",
            "period": "2024"
          },
          {
            "name": "AI drug discovery",
            "company": "Isomorphic Labs",
            "description": "Isomorphic Labs has advanced AI-first drug-discovery partnerships, illustrating how computational design remains paired with laboratory validation.",
            "period": "2024-2026"
          },
          {
            "name": "ESM3",
            "company": "EvolutionaryScale",
            "description": "EvolutionaryScale introduced ESM3 for generative protein modeling, a public example of model-assisted protein design research.",
            "period": "2024"
          }
        ]
      }
    ],
    "software-dev.json": [
      {
        "id": "software-code-assistant",
        "title": "Software Code Assistant",
        "domain": "Software Development",
        "subdomain": "Developer Productivity",
        "tags": [
          "LLM",
          "agents",
          "code generation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Assist developers with repository-aware code changes, tests, and explanations using scoped development tools.",
        "businessValue": "Accelerate implementation and onboarding while preserving developer review and CI safeguards.",
        "problem": "Developers spend time navigating large codebases and implementing repetitive changes.",
        "whyAiFit": "Code models can reason over local context and use tools to inspect, edit, test, and explain changes.",
        "solution": "Retrieve repository context, plan a constrained change, edit in a sandbox, run approved checks, and present a reviewable diff.",
        "architecture": {
          "type": "Repository-aware coding agent",
          "pipeline": [
            {
              "step": "Task Intake",
              "detail": "Capture developer request, constraints, and target repository",
              "kind": "input"
            },
            {
              "step": "Codebase Retrieval",
              "detail": "Search files, symbols, docs, and relevant tests",
              "kind": "process"
            },
            {
              "step": "Plan and Edit",
              "detail": "Propose and apply scoped code changes in a workspace",
              "kind": "process"
            },
            {
              "step": "Verification",
              "detail": "Run allowlisted tests, linters, and static analysis",
              "kind": "process"
            },
            {
              "step": "Developer Review",
              "detail": "Present diff, results, and limitations for approval",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Code / Text",
          "format": "Developer request, repository files, build configuration",
          "notes": "Respect repository access and secret boundaries."
        },
        "output": {
          "type": "Code change",
          "format": "Patch, explanation, tests run, diagnostics",
          "notes": "Developer reviews before merge or deployment."
        },
        "modelRecommendation": {
          "category": "Code Large Language Model with Tools",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Software Development; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit code large language model with tools workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a code large language model with tools pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Plan-act-verify coding agent",
          "tools": [
            "Code search",
            "File editor",
            "Terminal/test runner",
            "Static analyzer",
            "Documentation search"
          ],
          "notes": "Use least-privilege workspace tools, require developer review for commits and never exfiltrate secrets."
        },
        "modelParameters": [
          "Context budget",
          "Max changed files",
          "Test timeout",
          "Tool-call budget"
        ],
        "algorithms": [
          "Code retrieval",
          "Program synthesis",
          "Static analysis",
          "Test execution"
        ],
        "optimizationTechniques": [
          "Symbol-aware chunking",
          "Incremental testing",
          "Diff minimization",
          "Secret redaction"
        ],
        "performanceMetrics": [
          "Developer acceptance",
          "Build pass rate",
          "Test pass rate",
          "Review rework",
          "Latency"
        ],
        "evaluationLoop": "Benchmark on repository tasks, require CI, and review security-sensitive patches.",
        "challenges": [
          "Hallucinated APIs",
          "Insecure code",
          "Secret exposure",
          "Overbroad changes"
        ],
        "techStack": [
          "Code index",
          "Sandbox",
          "CI",
          "Linter",
          "Secret scanner",
          "PR workflow"
        ],
        "examples": [
          "Feature scaffolding",
          "Bug fixes",
          "Refactoring assistance",
          "Onboarding Q&A"
        ],
        "relatedUseCases": [
          "software-code-review",
          "software-test-generation",
          "software-docs-generation"
        ],
        "algorithmDetails": [
          {
            "name": "Code retrieval",
            "benefit": "In Software Code Assistant (Software Development · Developer Productivity), In a Code Large Language Model with Tools setup, Finds relevant functions, patterns, and prior fixes across large monorepos using semantic and symbol search. Reduces duplicate work and surfaces conventions to coding agents. Index on AST chunks and docstrings, not raw text alone."
          },
          {
            "name": "Program synthesis",
            "benefit": "In Software Code Assistant (Software Development · Developer Productivity), In a Code Large Language Model with Tools setup, Generates programs from specifications or examples—powerful but risky without tests. Use for small verified snippets, SQL, or config transforms. Always validate with property tests and sandbox execution."
          },
          {
            "name": "Static analysis",
            "benefit": "In Software Code Assistant (Software Development · Developer Productivity), In a Code Large Language Model with Tools setup, Analyzes code without running it—finds security flaws, dead code, and policy violations. First line of defense for agent-generated patches. Gate merges on critical severity findings."
          },
          {
            "name": "Test execution",
            "benefit": "In Software Code Assistant (Software Development · Developer Productivity), In a Code Large Language Model with Tools setup, Runs unit and integration tests on candidate code changes—non-negotiable gate for SWE agents. Flaky test quarantine and coverage thresholds reduce false confidence. Store results in audit trail per PR."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Software Code Assistant pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Software Development commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: Feature scaffolding; Bug fixes; Refactoring assistance; Onboarding Q&A",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Software Code Assistant.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "software-code-review",
        "title": "Automated Code Review Assist",
        "domain": "Software Development",
        "subdomain": "Quality Engineering",
        "tags": [
          "LLM",
          "static analysis",
          "code review"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Review pull-request diffs for likely bugs, maintainability issues, and missing tests with actionable evidence.",
        "businessValue": "Catch issues earlier and reduce reviewer effort without replacing human ownership.",
        "problem": "Reviewers must understand unfamiliar changes quickly and can miss edge cases under time pressure.",
        "whyAiFit": "Code-aware models and static analysis can compare diffs against local patterns and APIs.",
        "solution": "Analyze the diff and affected call graph, run static checks, then produce ranked comments linked to evidence.",
        "architecture": {
          "type": "Diff-aware analysis pipeline",
          "pipeline": [
            {
              "step": "Diff Intake",
              "detail": "Load changed files, tests, and pull-request context",
              "kind": "input"
            },
            {
              "step": "Context Retrieval",
              "detail": "Find symbols, callers, contracts, and related tests",
              "kind": "process"
            },
            {
              "step": "Static Checks",
              "detail": "Run linters, type checkers, and security analyzers",
              "kind": "process"
            },
            {
              "step": "Review Analysis",
              "detail": "Identify likely defects, regressions, and test gaps",
              "kind": "process"
            },
            {
              "step": "Human Review",
              "detail": "Post suggestions for maintainer acceptance or dismissal",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Source code / Diff",
          "format": "Git diff, repository context, CI diagnostics",
          "notes": "Analyze only authorized repositories."
        },
        "output": {
          "type": "Review suggestions",
          "format": "Severity, file/line, rationale, evidence, suggested test",
          "notes": "Avoid ungrounded style nitpicks."
        },
        "modelRecommendation": {
          "category": "Code Large Language Model + Static Analysis",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Software Development; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit code large language model + static analysis workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a code large language model + static analysis pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Comment confidence",
          "Max comments",
          "Context depth",
          "Severity threshold"
        ],
        "algorithms": [
          "Static analysis",
          "Data-flow analysis",
          "Diff-aware code reasoning"
        ],
        "optimizationTechniques": [
          "Deduplicate findings",
          "Test-aware context",
          "Repository-specific rules"
        ],
        "performanceMetrics": [
          "Accepted finding rate",
          "Defect recall",
          "False-positive rate",
          "Review latency"
        ],
        "evaluationLoop": "Evaluate on historical bugs and maintainer-labeled review comments.",
        "challenges": [
          "Noisy comments",
          "Incomplete context",
          "Generated-code churn",
          "Security false negatives"
        ],
        "techStack": [
          "Git hosting integration",
          "Code index",
          "Static analyzers",
          "CI"
        ],
        "examples": [
          "PR review bot",
          "Regression-risk review",
          "API migration checks"
        ],
        "relatedUseCases": [
          "software-code-assistant",
          "software-test-generation"
        ],
        "algorithmDetails": [
          {
            "name": "Static analysis",
            "benefit": "In Automated Code Review Assist (Software Development · Quality Engineering), In a Code Large Language Model + Static Analysis setup, Analyzes code without running it—finds security flaws, dead code, and policy violations. First line of defense for agent-generated patches. Gate merges on critical severity findings."
          },
          {
            "name": "Data-flow analysis",
            "benefit": "In Automated Code Review Assist (Software Development · Quality Engineering), In a Code Large Language Model + Static Analysis setup, Traces how data moves through code or pipelines to find leaks, PII exposure, and unsafe transformations. Static analysis complements runtime monitoring for compliance. Critical in dev agents and ETL governance."
          },
          {
            "name": "Diff-aware code reasoning",
            "benefit": "In Automated Code Review Assist (Software Development · Quality Engineering), In a Code Large Language Model + Static Analysis setup, Focuses model attention on changed hunks and surrounding context for review and patch generation. Cuts token cost and noise in large repositories. Pair with static analysis findings for higher-signal suggestions."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Automated Code Review Assist pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Software Development commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: PR review bot; Regression-risk review; API migration checks",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Automated Code Review Assist.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "software-test-generation",
        "title": "Automated Test Generation",
        "domain": "Software Development",
        "subdomain": "Quality Engineering",
        "tags": [
          "LLM",
          "testing",
          "program analysis"
        ],
        "difficulty": "Intermediate",
        "buildComplexity": "Medium",
        "summary": "Generate unit and integration-test candidates from code behavior, specifications, and observed failures.",
        "businessValue": "Increase coverage of edge cases and reduce time spent writing repetitive test scaffolding.",
        "problem": "Critical edge cases are often missed because developers prioritize feature delivery.",
        "whyAiFit": "Code models and program analysis can propose tests, fixtures, and assertions from executable context.",
        "solution": "Inspect target code and existing conventions, generate tests in an isolated branch, execute them, and surface only passing candidates.",
        "architecture": {
          "type": "Code generation with execution feedback",
          "pipeline": [
            {
              "step": "Target Selection",
              "detail": "Identify changed or uncovered functions and behavior contracts",
              "kind": "input"
            },
            {
              "step": "Context Retrieval",
              "detail": "Load source, existing tests, fixtures, and test conventions",
              "kind": "process"
            },
            {
              "step": "Test Draft",
              "detail": "Generate focused unit or integration tests",
              "kind": "process"
            },
            {
              "step": "Execution",
              "detail": "Run generated tests in isolated environment",
              "kind": "process"
            },
            {
              "step": "Review Queue",
              "detail": "Present passing tests and uncovered edge cases to developers",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Source code / Tests",
          "format": "Target code, specs, existing tests, coverage report",
          "notes": "Run in a sandbox with deterministic fixtures."
        },
        "output": {
          "type": "Test patch",
          "format": "Test files, assertions, execution results, coverage delta",
          "notes": "Developer verifies test intent."
        },
        "modelRecommendation": {
          "category": "Code Large Language Model + Program Analysis",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Software Development; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "GPT-4.1 / o-series",
              "role": "Tool-use reasoning and structured synthesis",
              "whyFit": "Strong instruction following, JSON/tool calling, and evidence synthesis suit code large language model + program analysis workflows; use o-series for difficult multi-step reasoning."
            },
            {
              "name": "Claude Sonnet / Opus",
              "role": "Long-context analysis and review",
              "whyFit": "Useful for careful document reasoning, nuanced writing, and reviewer-style critique over long source material."
            },
            {
              "name": "Gemini Pro class",
              "role": "Long-context retrieval and analysis",
              "whyFit": "A good candidate when the pipeline benefits from large context windows."
            },
            {
              "name": "Llama 3/4 family",
              "role": "Private or self-hosted inference",
              "whyFit": "Supports deployments where data residency, customization, predictable throughput, or offline evaluation matter."
            },
            {
              "name": "DeepSeek-R1 class",
              "role": "Cost-efficient deliberative reasoning",
              "whyFit": "Useful for offline research, planning, and second-opinion workflows where latency is less important than transparent intermediate checks."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a code large language model + program analysis pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Max test count",
          "Execution timeout",
          "Coverage target",
          "Fixture constraints"
        ],
        "algorithms": [
          "Program analysis",
          "Property-based testing",
          "Fuzzing",
          "Code generation"
        ],
        "optimizationTechniques": [
          "Execution feedback",
          "Flake detection",
          "Coverage-guided selection"
        ],
        "performanceMetrics": [
          "Passing-test rate",
          "Mutation score",
          "Coverage delta",
          "Defects caught"
        ],
        "evaluationLoop": "Run generated tests repeatedly, assess mutation score, and review against known bugs.",
        "challenges": [
          "Flaky tests",
          "Overfitting to implementation",
          "Test environment cost",
          "Unsafe execution"
        ],
        "techStack": [
          "Test runner",
          "Sandbox",
          "Coverage tool",
          "Code index",
          "CI"
        ],
        "examples": [
          "API edge cases",
          "Regression tests from bug reports",
          "Property tests"
        ],
        "relatedUseCases": [
          "software-code-assistant",
          "software-code-review"
        ],
        "algorithmDetails": [
          {
            "name": "Program analysis",
            "benefit": "In Automated Test Generation (Software Development · Quality Engineering), In a Code Large Language Model + Program Analysis setup, Statically inspects code for bugs, taint flows, and API misuse before execution. Essential guardrail for autonomous coding agents. Integrate findings into CI gates and reviewer dashboards."
          },
          {
            "name": "Property-based testing",
            "benefit": "In Automated Test Generation (Software Development · Quality Engineering), In a Code Large Language Model + Program Analysis setup, Generates random inputs to verify invariants hold—catches edge cases unit tests miss. Strong complement to LLM-generated code review. Run on critical paths before merge."
          },
          {
            "name": "Fuzzing",
            "benefit": "In Automated Test Generation (Software Development · Quality Engineering), In a Code Large Language Model + Program Analysis setup, Probes inputs automatically to find crashes, injection points, and security flaws in code and APIs. Complements static analysis for agent-generated code and legacy services. Run in CI before promoting autonomous dev changes."
          },
          {
            "name": "Code generation",
            "benefit": "In Automated Test Generation (Software Development · Quality Engineering), In a Code Large Language Model + Program Analysis setup, Produces implementation drafts from specs, tests, or issue descriptions—accelerating delivery when bounded by repo context. Constrain outputs with linters, type checkers, and test gates before merge. Best for boilerplate, migrations, and well-specified tickets."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Automated Test Generation pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Software Development commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: API edge cases; Regression tests from bug reports; Property tests",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Automated Test Generation.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      },
      {
        "id": "software-docs-generation",
        "title": "Software Documentation Generation",
        "domain": "Software Development",
        "subdomain": "Documentation",
        "tags": [
          "LLM",
          "RAG",
          "documentation"
        ],
        "difficulty": "Beginner",
        "buildComplexity": "Low",
        "summary": "Draft API references, developer guides, changelogs, and code explanations from verified repository sources.",
        "businessValue": "Keep documentation current and reduce the burden of explaining implementation changes.",
        "problem": "Documentation often lags code because authors must repeatedly translate technical details for different audiences.",
        "whyAiFit": "LLMs can synthesize supplied code, tests, and specs into structured drafts with source links.",
        "solution": "Retrieve code and API contracts, generate targeted documentation, validate examples, and route drafts to maintainers.",
        "architecture": {
          "type": "Repository-grounded documentation generation",
          "pipeline": [
            {
              "step": "Doc Request",
              "detail": "Choose audience, scope, format, and repository revision",
              "kind": "input"
            },
            {
              "step": "Source Retrieval",
              "detail": "Load public APIs, code comments, tests, and design documents",
              "kind": "process"
            },
            {
              "step": "Draft Generation",
              "detail": "Create docs, examples, or changelog entries",
              "kind": "process"
            },
            {
              "step": "Validation",
              "detail": "Compile snippets and verify referenced symbols",
              "kind": "process"
            },
            {
              "step": "Maintainer Approval",
              "detail": "Review, edit, and publish documentation",
              "kind": "decision"
            }
          ]
        },
        "input": {
          "type": "Code / Text",
          "format": "Repository symbols, tests, specs, and changelog context",
          "notes": "Pin source revision for reproducibility."
        },
        "output": {
          "type": "Documentation draft",
          "format": "Markdown/MDX with links, examples, and source references",
          "notes": "Maintainer approves technical claims."
        },
        "modelRecommendation": {
          "category": "Large Language Model with Code Retrieval",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Software Development; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "Semantic Kernel",
              "pattern": "Policy-governed plugin orchestration",
              "whenToUse": "For enterprise integrations that benefit from typed functions and policy boundaries.",
              "whyFit": "Connects model interactions to controlled application functions without requiring a broad autonomous loop."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a large language model with code retrieval pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "agentRequired": false,
        "agentDetails": null,
        "modelParameters": [
          "Audience level",
          "Output format",
          "Context revision",
          "Example timeout"
        ],
        "algorithms": [
          "Code retrieval",
          "Summarization",
          "Structured generation"
        ],
        "optimizationTechniques": [
          "Symbol linking",
          "Snippet execution",
          "Template-based generation"
        ],
        "performanceMetrics": [
          "Doc freshness",
          "Snippet pass rate",
          "Maintainer acceptance",
          "Search success"
        ],
        "evaluationLoop": "Compare drafts to source and require successful snippet checks and maintainer review.",
        "challenges": [
          "Stale source context",
          "Incorrect examples",
          "Undocumented behavior",
          "Information leakage"
        ],
        "techStack": [
          "Code index",
          "Docs site",
          "Snippet runner",
          "CI",
          "API reference generator"
        ],
        "examples": [
          "SDK guides",
          "API references",
          "Release notes",
          "Architecture overviews"
        ],
        "relatedUseCases": [
          "software-code-assistant",
          "software-test-generation"
        ],
        "algorithmDetails": [
          {
            "name": "Code retrieval",
            "benefit": "In Software Documentation Generation (Software Development · Documentation), In a Large Language Model with Code Retrieval setup, Finds relevant functions, patterns, and prior fixes across large monorepos using semantic and symbol search. Reduces duplicate work and surfaces conventions to coding agents. Index on AST chunks and docstrings, not raw text alone."
          },
          {
            "name": "Summarization",
            "benefit": "In Software Documentation Generation (Software Development · Documentation), In a Large Language Model with Code Retrieval setup, Compresses long documents to key points for executive review and triage. Extractive methods are safer; abstractive are more readable. Always link to source sections for verification."
          },
          {
            "name": "Structured generation",
            "benefit": "In Software Documentation Generation (Software Development · Documentation), In a Large Language Model with Code Retrieval setup, Forces JSON, XML, or schema-valid outputs from LLMs for downstream systems. Eliminates parse failures in EHR, billing, and API integrations. Use grammar-guided decoding where available."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "Software Documentation Generation pilot pattern",
            "company": "Enterprise design partners",
            "description": "2024-2026 pilots in Software Development commonly combine governed retrieval, workflow integration, and human approval. Applicable evidence: SDK guides; API references; Release notes; Architecture overviews",
            "period": "2024-2026"
          },
          {
            "name": "Production copilots and workflow automation",
            "company": "Microsoft, Google Cloud, AWS ecosystem customers",
            "description": "Organizations are operationalizing domain copilots with identity controls, observability, evaluation sets, and escalation paths relevant to Software Documentation Generation.",
            "period": "2025-2026"
          },
          {
            "name": "Open-model governed deployment",
            "company": "Regulated and data-residency-sensitive organizations",
            "description": "Teams are evaluating self-hosted model families alongside managed APIs when privacy, latency, cost, or policy controls require deployment flexibility.",
            "period": "2024-2026"
          }
        ]
      }
    ],
    "software-development.json": [
      {
        "id": "software-autonomous-swe-agent",
        "title": "Autonomous Software Engineering Agent",
        "domain": "Software Development",
        "subdomain": "Developer Productivity",
        "tags": [
          "2026",
          "production AI",
          "developer productivity",
          "human oversight",
          "evaluation"
        ],
        "difficulty": "Advanced",
        "buildComplexity": "High",
        "summary": "Plan, implement, test, and propose scoped code changes inside a guarded repository workflow.",
        "businessValue": "Reduces cycle time and decision friction in developer productivity while creating a traceable path from evidence to action.",
        "problem": "Teams must interpret fragmented issue, repository, tests, and documentation under time, policy, and quality constraints; manual handoffs make prioritization inconsistent and hard to audit.",
        "whyAiFit": "The work combines unstructured evidence, structured operational signals, and repeated expert judgment. AI can accelerate synthesis and prioritization, while deterministic controls and accountable humans retain final authority.",
        "solution": {
          "approach": "Grounded, policy-constrained decision support",
          "description": "Ingest authorized issue, repository, tests, and documentation, retrieve relevant evidence, apply task-specific models and rules, then produce a cited reviewable pull request for human approval."
        },
        "architecture": {
          "type": "Event-driven retrieval, model, and human-review pipeline",
          "pipeline": [
            "Ingest and validate authorized inputs",
            "Retrieve filtered evidence and structured context",
            "Run specialist model or optimization step",
            "Apply policy, confidence, and safety checks",
            "Route exceptions to accountable reviewer",
            "Write approved reviewable pull request and audit trace"
          ]
        },
        "input": {
          "type": "Authorized multimodal and structured operational data",
          "format": "API events, documents, tables, media, and metadata",
          "notes": "Minimize and classify issue, repository, tests, and documentation; enforce tenant, role, consent, and retention controls before retrieval."
        },
        "output": {
          "type": "reviewable pull request",
          "format": "Typed JSON plus reviewer-facing report",
          "notes": "Every material recommendation includes sources, confidence, assumptions, and an escalation state."
        },
        "agentRequired": true,
        "agentDetails": {
          "pattern": "Supervisor with bounded specialists and approval gates",
          "tools": [
            "retrieval service",
            "policy engine",
            "domain system API",
            "observability and audit log"
          ],
          "notes": "Agents may draft, retrieve, and propose actions; side effects require idempotent tools, least privilege, and explicit approval."
        },
        "modelParameters": [
          "Temperature 0.1-0.3 for factual tasks; reserve higher creativity for drafting",
          "Structured JSON schema with validation and retry limits",
          "Source-required generation and confidence thresholding",
          "Per-tenant access filters, redaction, and audit logging"
        ],
        "algorithms": [
          "Retrieval-augmented generation",
          "Hybrid semantic and metadata search",
          "Confidence calibration and abstention",
          "Human-in-the-loop evaluation"
        ],
        "optimizationTechniques": [
          "Cache approved retrieval results with invalidation",
          "Batch offline extraction and evaluation",
          "Route simple requests to smaller models",
          "Trace latency, tool failures, and groundedness by workflow stage"
        ],
        "performanceMetrics": [
          "Task success and expert acceptance rate",
          "Groundedness / citation precision",
          "P95 latency and cost per completed workflow",
          "Safety escalation, override, and incident rates"
        ],
        "evaluationLoop": "Maintain a versioned, consented evaluation set with hard negatives and representative edge cases. Review sampled outputs with domain experts, monitor production drift, and block promotion until quality, safety, privacy, and fairness thresholds are met.",
        "challenges": [
          "Data quality, permissions, and provenance",
          "Automation bias and unclear accountability",
          "Prompt injection and unsafe tool use",
          "Distribution shift, model changes, and vendor dependency"
        ],
        "techStack": [
          "Python",
          "FastAPI",
          "PostgreSQL + pgvector",
          "Object storage",
          "OpenTelemetry",
          "Policy-as-code",
          "CI evaluation harness"
        ],
        "examples": [
          "Internal developer productivity pilot with expert review",
          "Controlled rollout using issue, repository, tests, and documentation",
          "Human-approved reviewable pull request integrated with an existing system of record"
        ],
        "relatedUseCases": [],
        "modelRecommendation": {
          "category": "Applied AI",
          "options": [
            "Fast managed multimodal model",
            "Reasoning model with tool calling",
            "Private open-weight deployment"
          ],
          "notes": "Select models after domain-specific evaluation for Software Development; treat generated output as decision support and preserve audit trails.",
          "llms": [
            {
              "name": "OpenAI / Cohere embedding models",
              "role": "Semantic vectors",
              "whyFit": "High-quality text embeddings for catalog, resume, or document similarity at scale."
            },
            {
              "name": "Two-tower / DSSM (custom or Vertex)",
              "role": "Large-scale matching",
              "whyFit": "Trains query–item towers for billion-item retrieval with click/conversion labels."
            },
            {
              "name": "GPT-4.1 / Claude",
              "role": "Ranking features & explanations",
              "whyFit": "Generates human-readable reasons and re-ranks top-k candidates with business rules."
            },
            {
              "name": "BGE / E5 open embeddings",
              "role": "Self-hosted retrieval",
              "whyFit": "Cost-effective semantic search when data residency or volume favors open models."
            },
            {
              "name": "LightGBM / XGBoost reranker",
              "role": "Tabular re-ranking",
              "whyFit": "Blends behavioral, price, and inventory features atop semantic candidates."
            }
          ],
          "agents": [
            {
              "name": "LangGraph",
              "pattern": "Stateful graph with checkpoints and human gates",
              "whenToUse": "When work has retries, branches, or approval states.",
              "whyFit": "Makes the workflow inspectable and resumable rather than hiding critical decisions in an unconstrained loop."
            },
            {
              "name": "OpenAI Agents / Responses API",
              "pattern": "Tool-using specialist with typed outputs",
              "whenToUse": "When managed tools and a compact production integration are preferred.",
              "whyFit": "Supports explicit tool contracts, traces, and structured outputs for operational workflows."
            },
            {
              "name": "LlamaIndex Agents",
              "pattern": "Retrieval-first agent",
              "whenToUse": "When answers must be grounded in a changing corpus.",
              "whyFit": "Connects source-aware retrieval, metadata filtering, and citation-oriented answer generation."
            },
            {
              "name": "CrewAI",
              "pattern": "Role-based supervised team",
              "whenToUse": "For separable research, verification, and drafting tasks.",
              "whyFit": "Encourages clear responsibilities, but needs a deterministic supervisor and bounded tool permissions."
            },
            {
              "name": "Microsoft AutoGen",
              "pattern": "Conversational multi-agent collaboration",
              "whenToUse": "For prototyping expert collaboration or code/tool agents.",
              "whyFit": "Useful when specialists need to critique one another before a human-approved final action."
            }
          ],
          "frameworks": [
            {
              "name": "LangChain",
              "purpose": "Prompt, tool, and retrieval integration",
              "fit": "Provides common integration primitives for a applied ai pipeline."
            },
            {
              "name": "LlamaIndex",
              "purpose": "Document ingestion and grounded retrieval",
              "fit": "Use metadata-aware retrieval, source citations, and evaluation datasets to reduce unsupported output."
            },
            {
              "name": "FastAPI",
              "purpose": "Typed serving API and integration boundary",
              "fit": "Separates the application contract from models and makes authentication, validation, and observability explicit."
            },
            {
              "name": "PostgreSQL + pgvector",
              "purpose": "Transactional data and vector retrieval",
              "fit": "Keeps operational state, access controls, filters, and semantic retrieval close together."
            },
            {
              "name": "vLLM / Ray Serve",
              "purpose": "High-throughput or self-hosted inference",
              "fit": "Useful when traffic, cost control, or data boundaries justify serving open-weight models."
            }
          ]
        },
        "algorithmDetails": [
          {
            "name": "Retrieval-augmented generation",
            "benefit": "In Autonomous Software Engineering Agent (Software Development · Developer Productivity), In an Applied AI setup, Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately."
          },
          {
            "name": "Hybrid semantic and metadata search",
            "benefit": "In Autonomous Software Engineering Agent (Software Development · Developer Productivity), In an Applied AI setup, Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG."
          },
          {
            "name": "Confidence calibration and abstention",
            "benefit": "In Autonomous Software Engineering Agent (Software Development · Developer Productivity), In an Applied AI setup, Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates."
          },
          {
            "name": "Human-in-the-loop evaluation",
            "benefit": "In Autonomous Software Engineering Agent (Software Development · Developer Productivity), In an Applied AI setup, Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains."
          }
        ],
        "realWorldDeployments": [
          {
            "name": "GitHub Copilot coding agent",
            "company": "GitHub",
            "description": "GitHub introduced a coding agent that can work on issues and create pull requests inside guarded repository workflows.",
            "period": "2025"
          },
          {
            "name": "Jules",
            "company": "Google",
            "description": "Google announced Jules, an asynchronous coding agent designed to work with repositories and developer tasks.",
            "period": "2025"
          },
          {
            "name": "Devin",
            "company": "Cognition",
            "description": "Cognition continued demonstrating Devin as an autonomous software-engineering agent, underscoring the need for tests and code review.",
            "period": "2024-2025"
          }
        ]
      }
    ]
  }
};
