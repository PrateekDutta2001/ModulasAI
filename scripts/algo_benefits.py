"""Algorithm benefit explanations for Modulas.AI enrichment."""

from __future__ import annotations

# Base explanations: what the technique does and why it matters in production.
# Enrichment appends use-case title and domain context.
ALGO_BASE: dict[str, str] = {
    "Abstractive summarization": "Rewrites source material into concise prose instead of copying sentences, so summaries stay readable across varied document lengths. Control length, tone, and section templates with prompts or fine-tuning. Always ground on retrieved spans and require citation anchors so clinicians, lawyers, or analysts can verify claims.",
    "Accessibility transformation": "Converts content into alternate modalities (audio description, simplified language, captions) while preserving meaning. Use structured pipelines so transformations respect brand, legal, and safety constraints. Human QA on edge cases (idioms, charts, sensitive terms) prevents harmful simplification.",
    "Anomaly detection": "Flags transactions, sensor readings, or behaviors that deviate from learned normal patterns—critical when fraud and attacks are rare. Unsupervised methods surface unknown unknowns; supervised labels improve precision on known attack types. Tune thresholds by business cost of false positives vs missed incidents.",
    "Approximate nearest neighbors": "Retrieves semantically similar items in milliseconds at scale using vector indexes (HNSW, IVF). Essential for RAG, deduplication, and recommendation when brute-force search is too slow. Rebuild or refresh indexes when embeddings or catalog drift; monitor recall@k on held-out queries.",
    "Aspect extraction": "Pulls fine-grained opinion facets (price, support, delivery) from reviews or surveys for actionable dashboards. Combine with sentiment per aspect to prioritize product or service fixes. Domain-specific aspect taxonomies outperform generic open extraction in regulated reporting.",
    "Autoencoders": "Learn compressed representations of normal input; high reconstruction error signals anomalies or defects. Useful for multivariate sensor streams and manufacturing quality where labels are scarce. Pair with threshold calibration and human review on borderline reconstructions.",
    "Bayesian inference": "Quantifies uncertainty in parameters and predictions—valuable when decisions need credible intervals, not point estimates. Supports prior knowledge from domain experts and updates as new evidence arrives. Report intervals to stakeholders so low-data regions trigger escalation.",
    "Bayesian uncertainty estimation": "Provides prediction intervals and posterior uncertainty for forecasts and classifiers. Helps planners reserve capacity, price risk, and abstain when data is thin. Especially important in healthcare, energy, and finance where overconfidence is costly.",
    "Behavioral risk scoring": "Aggregates behavioral signals (session patterns, device changes, velocity) into risk scores complementary to static rules. Captures adaptive fraud and account takeover that rule engines miss. Refresh features frequently and audit for fairness across customer segments.",
    "Bin-packing": "Optimally groups items into containers (totes, trucks, GPU batches) to minimize waste and cost. Heuristics run fast in operations; exact solvers help offline planning. In warehouse and logistics AI, bin-packing reduces miles and handling labor.",
    "Change detection": "Identifies when satellite, network, or process baselines shift—crop stress, infrastructure damage, config drift. Temporal differencing plus learned embeddings improves robustness to seasonality. Alert operators with geo-tagged evidence, not binary flags alone.",
    "Change-point detection": "Locates when statistical properties of a time series change (demand regime, failure mode). Enables automatic retraining triggers and root-cause timelines. Use in monitoring pipelines to separate noise from structural breaks.",
    "Citation graph analysis": "Maps how claims, patents, or papers cite one another to surface authority, novelty, and related prior art. Graph metrics (PageRank, community detection) prioritize review targets. In legal and research copilots, citations reduce hallucinated references.",
    "Citation graph checks": "Validates that generated references exist and support the stated claim. Blocks publication of unsupported legal or scientific assertions. Run as a hard gate before human approval in high-stakes workflows.",
    "Clause classification": "Assigns contract clauses to obligation types (liability, termination, data processing) for faster review and obligation registers. Fine-tuned transformers outperform keyword rules on varied drafting styles. Outputs feed risk scoring and playbooks for negotiators.",
    "Clustering": "Groups similar customers, documents, or sensor profiles without predefined labels. Supports market segmentation, ticket triage, and exploratory data analysis. Choose cluster count via stability metrics and validate with domain experts.",
    "Code generation": "Produces implementation drafts from specs, tests, or issue descriptions—accelerating delivery when bounded by repo context. Constrain outputs with linters, type checkers, and test gates before merge. Best for boilerplate, migrations, and well-specified tickets.",
    "Code retrieval": "Finds relevant functions, patterns, and prior fixes across large monorepos using semantic and symbol search. Reduces duplicate work and surfaces conventions to coding agents. Index on AST chunks and docstrings, not raw text alone.",
    "Collaborative filtering": "Recommends items based on similar users' behavior—strong when interaction data is dense. Matrix factorization and neural CF capture latent taste dimensions. Cold-start users need content features or popularity fallbacks.",
    "Confidence calibration and abstention": "Aligns model confidence with actual accuracy so the system defers low-confidence cases to humans or safer defaults. Reduces automation harm in healthcare, finance, and customer service. Monitor calibration drift after model or data updates.",
    "Constrained decoding": "Forces outputs to satisfy grammars, JSON schemas, or legal clause templates during generation. Prevents malformed API payloads and policy violations at decode time. Essential for structured EHR fields, compliance forms, and tool arguments.",
    "Constraint programming": "Solves scheduling and routing problems with hard business rules (hours, skills, capacity). Combines with ML forecasts as inputs to optimization. Gives explainable feasible plans auditors can inspect.",
    "Contrastive learning": "Trains embeddings so similar pairs are close and dissimilar pairs are far—improves retrieval and few-shot classification. Powerful for multimodal alignment (image–text) and deduplication. Needs careful negative sampling to avoid collapse.",
    "Controlled generation": "Guides text or media generation with style, safety, and format controls (classifier-free guidance, system prompts, adapters). Keeps marketing and support copy on-brand. Layer policy filters after generation for defense in depth.",
    "Conversation summarization": "Distills long support or clinical dialogues into structured case notes with action items. Preserves commitments, dates, and escalation reasons analysts need. Timestamp and speaker attribution reduce misattribution risk.",
    "Convolutional Neural Networks": "Extract hierarchical visual features for detection, classification, and segmentation on images and video frames. Mature tooling and transfer learning make CNNs practical on modest datasets. Use data augmentation reflecting real camera angles and lighting.",
    "Cosine similarity": "Measures alignment between embedding vectors for semantic match scores. Fast to compute and interpret for nearest-neighbor retrieval and duplicate detection. Normalize vectors and choose embedding models matched to your domain vocabulary.",
    "Cosine similarity search": "Vector search using cosine distance—standard for text and image embeddings in production indexes. Scale with approximate nearest neighbor libraries and shard by tenant or catalog partition. Track query latency and hit rate by segment.",
    "Cost-sensitive learning": "Weights errors by business cost—missing fraud is far worse than a false alert. Improves decision thresholds for imbalanced classification. Define cost matrices with operations, not only data science defaults.",
    "Cross-validation": "Estimates generalization with multiple train/validation splits—guards against lucky single splits on small datasets. Use stratified or grouped CV when labels or users cluster. Report variance across folds, not just mean metrics.",
    "Data-flow analysis": "Traces how data moves through code or pipelines to find leaks, PII exposure, and unsafe transformations. Static analysis complements runtime monitoring for compliance. Critical in dev agents and ETL governance.",
    "Decision trees / protocol graphs": "Represent clinical or operational pathways as explicit graphs for simulation and compliance checking. Easier to audit than black-box models alone. Combine learned predictions with protocol constraints for safe recommendations.",
    "Dialogue-state tracking": "Maintains slots (order ID, symptom, account) across multi-turn conversations so agents do not lose context. Reduces repetition and incorrect tool calls in voice and chat bots. Validate state against authoritative APIs each turn.",
    "Diff-aware code reasoning": "Focuses model attention on changed hunks and surrounding context for review and patch generation. Cuts token cost and noise in large repositories. Pair with static analysis findings for higher-signal suggestions.",
    "Difficulty calibration": "Adjusts educational content difficulty to demonstrated mastery—avoids boredom and overload. Item response theory and knowledge tracing inform next questions. Measure learning gain, not just engagement time.",
    "Document classification": "Routes inbound documents (claims, mail, tickets) to queues and workflows automatically. High throughput with consistent taxonomy reduces manual sorting labor. Retrain when new document types appear in production.",
    "Document extraction": "Pulls structured fields from PDFs, scans, and forms using layout-aware models and OCR. Handles semi-structured invoices, policies, and lab reports. Human-verify low-confidence fields before downstream automation.",
    "Emotion detection": "Estimates affect from text or speech for routing, coaching, or safety escalation. Use cautiously—cultural and individual variation is high; avoid automated punitive decisions. Best as a signal alongside intent and policy checks.",
    "Entity correlation": "Links related entities (accounts, devices, suppliers) across events to reveal fraud rings or supply disruptions. Graph features boost detection beyond isolated transaction scores. Investigate clusters with analyst workflows, not auto-block alone.",
    "Entity extraction": "Identifies names, dates, amounts, and domain entities in unstructured text for indexing and rules. Feeds knowledge graphs and retrieval filters. Domain gazetteers and fine-tuning improve recall on jargon.",
    "Entity resolution": "Determines when records refer to the same real-world entity despite typos and variants. Critical for customer 360, claims linking, and supplier deduplication. Probabilistic matching with human adjudication on borderline pairs.",
    "Evidence summarization": "Compresses multiple source documents into decision-ready briefs with traceable citations. Analysts review faster without losing provenance. Mandatory in investment research, legal, and clinical decision support.",
    "Evidence synthesis": "Combines heterogeneous signals (stats, quotes, sensor data) into a coherent recommendation narrative. Reduces siloed reading across teams. Structure output as claim–evidence–confidence triples.",
    "Feature attribution": "Explains which inputs drove a prediction (SHAP, integrated gradients) for regulator and customer trust. Required in credit, healthcare triage, and underwriting assist. Present attributions in reviewer UI, not logs only.",
    "Function calling": "Lets LLMs invoke typed APIs (lookup order, book appointment) instead of guessing facts. Reduces hallucination when answers must come from systems of record. Validate arguments with schemas and permission checks per call.",
    "Fuzzing": "Probes inputs automatically to find crashes, injection points, and security flaws in code and APIs. Complements static analysis for agent-generated code and legacy services. Run in CI before promoting autonomous dev changes.",
    "Fuzzy matching": "Tolerates typos and formatting differences when linking names, addresses, and product SKUs. Improves recall in search and master data management. Set match thresholds to balance false merges vs missed links.",
    "Global forecasting": "Produces organization-wide demand or load forecasts aggregated across regions and SKUs. Feeds inventory, staffing, and grid planning. Reconcile with local forecasts to avoid double-counting.",
    "Grad-CAM for explainability": "Highlights image regions that influenced a vision model's decision—helps agronomists and inspectors trust predictions. Essential when denying claims or recommending crop treatments. Overlay heatmaps in reviewer tools.",
    "Gradient boosting": "Ensemble of decision trees excels on tabular data with mixed types, missing values, and nonlinear interactions. Strong default for fraud, credit, churn, and yield prediction with SHAP explainability. Use monotonic constraints when business rules require directional consistency.",
    "Graph analytics": "Computes centrality, communities, and paths over relationship data—suppliers, citations, accounts. Surfaces hidden dependencies in supply chain and financial crime. Combine with time-aware edges for evolving networks.",
    "Graph anomaly detection": "Finds unusual subgraphs (money mule rings, abnormal supplier clusters) that tabular models miss. Leverages topology and attribute features jointly. Investigate alerts with graph visualization for analysts.",
    "Graph correlation": "Measures co-movement and linkage strength between entities or metrics on graphs. Supports root-cause analysis in IT and operations networks. Update graphs as relationships change to avoid stale conclusions.",
    "Graph traversal": "Walks knowledge or dependency graphs to gather multi-hop context for QA and planning. Limits hallucination by retrieving connected facts before generation. Cap depth and apply cycle detection for performance.",
    "Hedonic regression": "Estimates how property or product attributes contribute to price—interpretable coefficients for appraisals and comps. Handles nonlinear amenity effects with splines or GBM extensions. Document assumptions for regulatory review.",
    "Hierarchical forecasting": "Forecasts at SKU/store/region levels then reconciles so totals align—prevents contradictory plans. MinT and bottom-up/top-down methods balance accuracy and coherence. Critical in retail and energy portfolio planning.",
    "Hierarchical reconciliation": "Adjusts independent forecasts so child series sum to parent totals without large accuracy loss. Keeps finance and operations on one number. Automate in planning pipelines after model refresh.",
    "Human-in-the-loop evaluation": "Experts label edge cases and approve production samples—creates gold sets and catches drift early. Blocks promotion when quality regresses on critical slices. Budget reviewer time for high-risk domains.",
    "Hybrid retrieval": "Combines keyword (BM25) and semantic search so exact IDs and paraphrases both hit. Reduces missed retrieval on SKUs, statutes, and error codes. Tune fusion weights per collection with offline eval.",
    "Hybrid semantic and metadata search": "Filters by tenant, date, jurisdiction, then ranks semantically within the slice. Prevents cross-customer leakage and irrelevant ancient policy hits. Standard pattern for enterprise RAG.",
    "Hypothesis testing": "Validates whether observed lifts (A/B tests, policy changes) exceed chance with statistical rigor. Prevents overreacting to noisy campaign or clinical pilot results. Pre-register metrics and guard against peeking.",
    "Image classification": "Assigns whole-image labels for triage at scale—disease, defect, content safety—before expert review. Transfer learning from strong backbones reduces labeled data needs. Add OOD detection when cameras or domains shift.",
    "Image safety classification": "Detects NSFW, violence, or policy-violating imagery before publication or ad placement. Fast CNN or ViT classifiers at upload edge reduce downstream harm. Human appeal path for borderline creator content.",
    "Information extraction": "Turns unstructured text into typed records (events, obligations, vitals) for databases and workflows. Layout-aware models handle tables and checkboxes in scans. Confidence per field drives selective human QA.",
    "Intent classification": "Routes user utterances to the right skill, department, or workflow—foundation of chatbots and IVR. High accuracy on top intents cuts misroutes and handle time. Continuously retrain on production misclassification logs.",
    "Intent routing": "Directs requests to specialized models or agents based on detected intent and confidence. Saves cost by avoiding large models on simple FAQs. Fallback to human or general model when confidence is low.",
    "Intermittent-demand modeling": "Handles SKUs with sparse sales using Croston, TSB, or zero-inflated models—avoids naive averages that stock out or overstock. Essential in spare parts and long-tail retail. Separate intermittent from smooth-demand series.",
    "Isolation forest": "Unsupervised anomaly detection isolating outliers in few splits—fast on high-dimensional tabular data. Works well for fraud and sensor spikes without many labels. Ensemble trees for stability; tune contamination prior.",
    "Isolation forests": "Same family as isolation forest—efficient unsupervised outlier detection for telemetry and transactions. Low false-alarm tuning via contamination and score thresholds. Retrain when feature distributions shift seasonally.",
    "Knowledge tracing": "Models learner mastery over skills across attempts—powers adaptive tutoring sequencing. Predicts which concept to teach next and who needs intervention. Validate on learning outcomes, not click-through alone.",
    "Layout extraction": "Recovers reading order, tables, and blocks from complex PDFs for downstream QA and extraction. Vision-language layout models outperform plain OCR on forms. Preserve bounding boxes for auditor click-through.",
    "Layout parsing": "Segments pages into titles, paragraphs, tables, and figures before NLP. Improves RAG chunk quality and citation precision. Critical for legal, medical, and financial document pipelines.",
    "Learning-to-rank": "Orders search results by relevance labels—better than raw cosine for product, talent, and legal search. Pairwise and listwise losses optimize user clicks and conversions. Refresh with click logs and editorial judgments.",
    "Logistic regression scorecards": "Transparent linear scorecards with WoE encoding—favored by credit regulators for interpretability. Coefficients map directly to policy rules. Combine with challenger ML models under governance.",
    "Mixed-effects modeling": "Models grouped data (patients, stores, fields) with random effects for heterogeneity. Improves forecasts and trials analysis when units differ systematically. Report fixed and random components for scientists.",
    "Multimodal embeddings": "Joint vectors for text, image, and audio enable cross-modal search and grounding. Powers visual product search, document figure retrieval, and drone advisory. Align training data with deployment sensors.",
    "Multivariate anomaly detection": "Monitors many correlated sensors jointly—catches subtle process faults univariate thresholds miss. Autoencoders and Gaussian models common in manufacturing. Alert with contributing feature attributions.",
    "Named entity extraction": "Same family as NER—pulls typed spans for indexing, compliance, and graph construction. Fine-tune on domain corpora for legal and clinical entities. Link to knowledge bases for disambiguation.",
    "Named entity recognition": "Labels people, organizations, locations, and domain terms in text streams. Foundation for redaction, linking, and retrieval filters. Evaluate per-entity F1 on representative dialects and OCR noise.",
    "Nearest-neighbor comparable selection": "Finds similar past transactions or properties for appraisal and underwriting benchmarks. k-NN with learned embeddings improves comp quality over zip-code averages. Document why comps were chosen for auditors.",
    "OCR": "Converts scanned text and photos to machine-readable strings—gateway for document AI. Use modern OCR with layout awareness for tables and handwriting where needed. Measure character error rate by document type.",
    "Object detection": "Localizes and classifies multiple objects per image—defects, vehicles, lesions. Enables counting and spatial analytics on factory lines and fields. Export bounding boxes to downstream measurement tools.",
    "Obligation extraction": "Pulls duties, deadlines, and conditions from regulations and contracts into trackable records. Powers compliance calendars and AI Act obligation mapping. Human legal review on high-risk extractions.",
    "One-class anomaly detection": "Learns a boundary around normal training data only—useful when attack examples are scarce. Common in cybersecurity and industrial QC. Combine with rule-based known-signature detectors.",
    "Optional object detection": "Detects objects that may be absent (PPE, lesions)—avoids false alarms when object missing is informative. Adjust decision thresholds per safety criticality. Useful in workplace safety and medical screening assist.",
    "Order batching": "Groups pick-and-pack orders to minimize travel in warehouses—saves labor minutes per wave. AI forecasts which orders to batch together under SLA deadlines. Integrate with WMS and robotics schedulers.",
    "Out-of-distribution detection": "Detects inputs unlike training data—new crop strain, camera, or attack pattern. Triggers abstention or human review instead of confident wrong answers. Monitor OOD rate as early drift signal.",
    "Policy classification": "Maps free-text or metadata to policy categories for routing and enforcement. Speeds content moderation and internal policy helpdesks. Maintain taxonomy versioning when regulations change.",
    "Program analysis": "Statically inspects code for bugs, taint flows, and API misuse before execution. Essential guardrail for autonomous coding agents. Integrate findings into CI gates and reviewer dashboards.",
    "Program synthesis": "Generates programs from specifications or examples—powerful but risky without tests. Use for small verified snippets, SQL, or config transforms. Always validate with property tests and sandbox execution.",
    "Property-based testing": "Generates random inputs to verify invariants hold—catches edge cases unit tests miss. Strong complement to LLM-generated code review. Run on critical paths before merge.",
    "Quantile regression": "Predicts conditional quantiles (P10/P50/P90) for demand, load, and risk—not just means. Supports inventory buffers and reserve planning under uncertainty. Evaluate pinball loss per quantile.",
    "RAG": "Retrieval-augmented generation grounds answers in your documents before the LLM responds. Cuts hallucination on policies, products, and clinical protocols. Tune chunking, reranking, and citation requirements per domain.",
    "RAG retrieval": "The retrieval stage of RAG—chunking, embedding, filtering, and reranking source passages. Quality here dominates end-to-end answer accuracy. Measure recall@k and citation faithfulness independently from generation.",
    "ReAct tool loop": "Alternates reasoning steps with tool calls until the task completes—core agent pattern for research and ops bots. Trace every thought-action-observation for debugging and audit. Cap iterations and tool scopes to prevent runaway loops.",
    "Residual analysis": "Examines model errors by segment (region, product, demographic) to find bias and drift. Drives targeted retraining and fairness remediation. Report residuals to governance committees, not only global accuracy.",
    "Retrieval": "Fetches relevant context from indexes, APIs, or graphs before decision or generation. Right retrieval beats larger models alone for domain QA. Log which sources were used for compliance replay.",
    "Retrieval-augmented generation": "Combines search and generation so outputs cite authorized sources—standard for enterprise copilots. Reduces fabricated facts in legal, finance, and support answers. Evaluate retrieval recall and answer groundedness separately.",
    "Retrieval-augmented summarization": "Summarizes only after retrieving authoritative passages—prevents summary hallucination on long corpora. Ideal for earnings, clinical literature, and case law digests. Require inline citations per bullet.",
    "Rubric scoring": "Scores outputs against explicit criteria (accuracy, tone, safety) for grading and model selection. Powers automated eval harnesses and human alignment. Version rubrics when policies change.",
    "Rules evaluation": "Deterministic checks (regex, policy DSL, eligibility math) alongside ML for legally required logic. ML proposes; rules veto or approve for auditability. Document rule precedence clearly.",
    "SHAP": "Shapley-based feature attributions explain tabular model predictions per case. Regulators and customers understand why a score was assigned. Compute for high-stakes decisions only if latency allows.",
    "Score calibration": "Maps raw model scores to calibrated probabilities via Platt scaling or isotonic regression. Ensures '80% confident' means ~80% correct. Recalibrate after model updates and population shift.",
    "Segmentation": "Pixel-level masks delineate lesions, defects, or land cover for measurement and treatment maps. More informative than bounding boxes when area and shape matter. Annotate consistently across labelers to avoid noisy masks.",
    "Semantic + keyword hybrid search": "Blends lexical exact match with embedding similarity—best of both for enterprise search portals. Tunes well for SKU codes, statutes, and natural language questions together. A/B test fusion weights with click metrics.",
    "Semantic retrieval": "Embedding-based search over documents, tickets, or code by meaning not keywords. Handles paraphrase and cross-language queries. Refresh embeddings when corpora or product vocabulary changes.",
    "Semantic search": "User-facing semantic lookup—powers knowledge bases, commerce discovery, and support deflection. Add filters for permissions and freshness. Monitor zero-result rate and click-through.",
    "Semantic segmentation": "Classifies each pixel into categories—roads, crops, organs—for GIS and medical analytics. Enables acreage and severity quantification from imagery. Use domain-adapted backbones for aerial and clinical domains.",
    "Semantic similarity": "Scores how alike two texts or items are—used for dedup, clustering, and matching. Choose embedding models trained on your domain language. Threshold per use case after precision/recall tradeoff study.",
    "Sentiment analysis": "Estimates polarity and tone in reviews, social, and surveys for brand and product insights. Aspect-level sentiment is more actionable than document-level alone. Watch sarcasm and domain-specific negation.",
    "Sentiment classification": "Categorical positive/neutral/negative labels for routing and dashboards. Fast models handle high-volume streams in real time. Validate on domain slang and multilingual inputs if applicable.",
    "Sequence features": "Engineers lag, rolling, and event-sequence attributes for time-series ML. Captures seasonality and user journey patterns tabular models exploit. Align window lengths with business decision horizons.",
    "Severity scoring rules": "Maps detections to priority tiers (P1–P4) using explicit thresholds and business impact. Ensures SOC and ops teams handle critical issues first. Review rules quarterly as threat landscape evolves.",
    "Shingling / fingerprinting": "Hashes overlapping chunks to find near-duplicate documents, malware variants, or plagiarized content. Fast at scale for corpus dedup and threat intel. Tune shingle size for desired sensitivity.",
    "Shortest path": "Finds minimum-cost routes on graphs—networks, supply routes, org hierarchies. Dijkstra and A* power logistics ETAs and dependency tracing. Update edge weights with live traffic or inventory.",
    "Socratic prompting": "Asks guiding questions instead of giving answers—improves learning retention in tutors. Prevents academic dishonesty while building mastery. Combine with knowledge tracing for pacing.",
    "Span highlighting": "Returns exact source spans supporting an answer—clickable evidence for reviewers. Reduces time verifying RAG and extraction outputs. Train models with span supervision where possible.",
    "Spatial cross-validation": "Validation folds respect geography—prevents optimistic yield or risk models that leak nearby fields. Mandatory for geospatial ML generalization claims. Report performance on held-out regions.",
    "Spectral feature extraction": "Derives frequency-domain features from audio, vibration, or signals for classification. Useful in predictive maintenance and voice biometrics. Pair with deep models when data volume allows.",
    "Static analysis": "Analyzes code without running it—finds security flaws, dead code, and policy violations. First line of defense for agent-generated patches. Gate merges on critical severity findings.",
    "Streaming ASR": "Transcribes speech in real time for voice agents and ambient documentation. Low-latency models with punctuation and diarization improve downstream NLU. Handle accents and domain vocabulary with custom language models.",
    "Structured generation": "Forces JSON, XML, or schema-valid outputs from LLMs for downstream systems. Eliminates parse failures in EHR, billing, and API integrations. Use grammar-guided decoding where available.",
    "Structured output generation": "Same intent as structured generation—typed fields for machine consumption. Validate with JSON Schema and repair loops on failure. Log invalid attempts for prompt tuning.",
    "Structured prompting": "Templates with slots, examples, and output format instructions improve consistency. Cheaper than fine-tuning for many enterprise tasks. Version prompts like code in git.",
    "Stylometry features": "Writing-style signals help authorship verification and phishing detection. Complements content classifiers for deepfake text and impersonation. Not sufficient alone—combine with metadata and graph signals.",
    "Summarization": "Compresses long documents to key points for executive review and triage. Extractive methods are safer; abstractive are more readable. Always link to source sections for verification.",
    "Survival analysis": "Models time-to-event (churn, failure, default) with censoring—better than binary labels. Produces hazard curves for intervention timing. Report concordance and calibration on held-out cohorts.",
    "Temporal deep learning": "LSTMs, TCNs, and transformers on sequences for demand, ECG, and telemetry. Captures long-range dependencies rule engines miss. Needs careful train/validation splits respecting time order.",
    "Test execution": "Runs unit and integration tests on candidate code changes—non-negotiable gate for SWE agents. Flaky test quarantine and coverage thresholds reduce false confidence. Store results in audit trail per PR.",
    "Text classification": "Assigns categories to documents, tickets, or messages at scale. Foundation for routing, moderation, and analytics. Monitor per-class precision when classes are imbalanced.",
    "Tool calling": "Invokes external functions from LLM plans—lookup, book, file ticket. Typed schemas prevent malformed API calls. Enforce OAuth scopes and idempotency keys per tool.",
    "Tool planning": "Decides which tools to use in what order before execution—reduces wasted API calls in agents. Planner models or heuristics with cost budgets improve reliability. Log plans for replay and debugging.",
    "Topic clustering": "Discovers emergent themes in unstructured feedback without predefined codes. Helps product and policy teams spot new issues early. Name clusters with human review before executive reporting.",
    "Transfer Learning": "Starts from pretrained weights and fine-tunes on smaller domain datasets—default for vision and NLP. Cuts data and compute versus training from scratch. Watch for negative transfer if source domain mismatches.",
    "Travel-time regression": "Predicts ETA from distance, traffic, weather, and mode features. Feeds routing and customer promise times. Update with live traffic APIs and measure MAPE by corridor.",
    "Two-tower retrieval": "Separate encoders for queries and items enable billion-scale recommendation and search. Trained with in-batch negatives and click logs. Refresh item tower when catalog changes frequently.",
    "URL lexical analysis": "Inspects URLs for suspicious patterns, homoglyphs, and redirect chains—fast phishing triage. Complements ML with deterministic expert features. Low latency at email and web gateways.",
    "Uplift modeling": "Estimates incremental impact of a treatment (campaign, offer) per user—not just response likelihood. Targets persuadables and avoids wasting discounts on sure buyers. Requires randomized or quasi-experimental training data.",
    "Vehicle routing problem": "Optimizes multi-stop routes under capacity and time windows—core OR for last-mile logistics. Metaheuristics scale to thousands of stops daily. Integrate ML demand forecasts as inputs.",
}


def normalize_algo(name: str) -> str:
    return " ".join(name.strip().split())


def benefit_for(algo: str, usecase: dict) -> str:
    """Return a detailed benefit string contextualized to the use case."""
    title = usecase.get("title", "this system")
    domain = usecase.get("domain", "the domain")
    subdomain = usecase.get("subdomain", "")
    category = usecase.get("modelRecommendation", {}).get("category", "")
    key = normalize_algo(algo)
    base = ALGO_BASE.get(key)
    if not base:
        lower = key.lower()
        if "retrieval" in lower or key in {"RAG", "Semantic search"}:
            base = ALGO_BASE.get("Retrieval-augmented generation")
        elif "anomaly" in lower or "outlier" in lower:
            base = ALGO_BASE.get("Anomaly detection")
        elif "forecast" in lower or "time-series" in lower:
            base = ALGO_BASE.get("Temporal deep learning")
        elif "classif" in lower:
            base = ALGO_BASE.get("Text classification")
        elif "segment" in lower:
            base = ALGO_BASE.get("Segmentation")
        elif "detect" in lower:
            base = ALGO_BASE.get("Object detection")
        else:
            base = (
                f"{key} strengthens a measurable step in the pipeline—improving accuracy, latency, or auditability "
                f"when applied to {domain.lower()} data with proper evaluation slices."
            )
    scope = f"{domain}" + (f" · {subdomain}" if subdomain else "")
    if category:
        article = "an" if category[0].lower() in "aeiou" else "a"
        cat_note = f" In {article} {category} setup,"
    else:
        cat_note = ""
    return f"In {title} ({scope}),{cat_note} {base}"
