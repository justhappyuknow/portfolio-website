export const PORTFOLIO_DATA = {
  profile: {
    name: "Pariyashi Sahu",
    role: "Software Developer | AI/ML & Generative AI Engineer",
    company: "Cognida.ai",
    location: "Hyderabad, India",
    summary: "Software Developer specializing in building AI-powered applications and production-grade data solutions. Works across Generative AI, machine learning, computer vision, NLP, anomaly detection, data engineering, and full-stack enterprise applications across Finance, Manufacturing, Healthcare, Construction, and Aviation.",
    tagline: "Bridging the gap between experimental AI/ML POCs and high-scale production enterprise applications.",
    bio: "Pariyashi leads AI application engineering at Cognida.ai, bringing experience across the complete AI lifecycle—from data ingestion and Spark/Kafka processing to LLM orchestration, computer vision, FastAPI/Django backends, and React interfaces. Former DRDO Summer Intern specializing in ELK security log analytics and malware detection.",
    metrics: [
      { label: "Enterprise Projects", value: "6+", highlight: "POC to Production" },
      { label: "Pro Certifications", value: "4", highlight: "Databricks & Anthropic" },
      { label: "Industry Domains", value: "5", highlight: "Finance, Aviation, Security..." },
      { label: "Core Stack", value: "AI + Data", highlight: "Spark, LLMs, Vision, React" }
    ],
    social: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      email: "pariyashi.sahu@example.com"
    }
  },

  certifications: [
    {
      id: "db-ml-prof",
      title: "Databricks Certified Machine Learning Professional",
      issuer: "Databricks",
      level: "Professional",
      badgeColor: "#ff3366",
      icon: "Award",
      verifyUrl: "https://credentials.databricks.com/54ff9a4c-aa2e-4d81-9672-a8b64153154d#acc.dCmntgAq",
      skillsCovered: ["MLOps", "Model Tracking", "Feature Store", "Distributed Training", "Spark MLlib"]
    },
    {
      id: "db-de-prof",
      title: "Databricks Certified Data Engineer Professional",
      issuer: "Databricks",
      level: "Professional",
      badgeColor: "#ff9900",
      icon: "Database",
      verifyUrl: "https://credentials.databricks.com/d9df620c-ee97-4ac7-8741-acf85ddc7dab#acc.QA5oBfPg",
      skillsCovered: ["Delta Lake", "PySpark", "ETL Pipelines", "Structured Streaming", "Data Warehousing"]
    },
    {
      id: "db-genai-assoc",
      title: "Databricks Certified Generative AI Engineer Associate",
      issuer: "Databricks",
      level: "Associate",
      badgeColor: "#00d2ff",
      icon: "Sparkles",
      verifyUrl: "https://credentials.databricks.com/17271005-6b4b-4a1b-904d-02e5d4892ffa#acc.ivbA63qh",
      skillsCovered: ["RAG Systems", "LLM Evaluation", "Vector DBs", "Fine-Tuning", "Prompt Engineering"]
    },
    {
      id: "anthropic-claude-arch",
      title: "Claude Certified Architect – Foundation",
      issuer: "Anthropic",
      level: "Certified Architect",
      badgeColor: "#d97706",
      icon: "Cpu",
      verifyUrl: "https://verify.skilljar.com/c/dn98fi4eqsqs",
      skillsCovered: ["Anthropic API", "Agentic Workflows", "Structured Output", "Prompt Architecture", "Claude 3.5 Sonnet"]
    }
  ],

  projects: [
    {
      id: "expense-auditing",
      priority: 1,
      title: "Intelligent Expense Auditing & Multi-Model Anomaly System",
      category: "Finance / BFSI",
      domainTag: "Enterprise Audit",
      imageUrl: "/images/expense-anomaly.png",
      shortDesc: "Automated expense fraud platform utilizing Isolation Forest, Benford's Law, and a 8-stage LLM hypothesis-to-code execution pipeline.",
      technologies: ["Python", "Pandas", "Scikit-learn", "LLMs", "Azure OpenAI", "Anthropic Claude", "Streamlit", "SQL"],
      keyContributions: [
        "Designed innovative 8-Layer AI Pipeline: SME Hypothesis -> LLM Generation -> Pseudocode -> Python Code Gen -> Execution -> Union -> LLM Explanation.",
        "Implemented Benford's Law, Isolation Forest, K-Means, and repetitive payment detection algorithms.",
        "Engineered behavioral features: median category expense, normalized time gaps, and 30-day claim velocity.",
        "Generated auditor-friendly plain language anomaly explanations powered by Claude & Azure OpenAI."
      ],
      architectureDiagram: `[Expense Claim Data] ──> [SME & AI Hypothesis Layer] ──> [LLM Pseudocode & Code Gen]
                                                                     │
[Auditor Review UI] <── [LLM Explanation Synthesis] <── [Multi-Model Anomaly Union Engine]`,
      codeSnippet: `class MultiLayerExpenseAuditor:
    def evaluate_benfords_law(self, amounts: np.ndarray) -> float:
        first_digits = [int(str(abs(val))[0]) for val in amounts if val > 0]
        # Benford frequency verification log-likelihood
        counts = np.bincount(first_digits, minlength=10)[1:]
        actual_freq = counts / len(first_digits)
        expected_freq = np.log10(1 + 1 / np.arange(1, 10))
        return float(np.sum((actual_freq - expected_freq) ** 2))`
    },

    {
      id: "fraud-pipeline",
      priority: 2,
      title: "Real-Time Credit Card Fraud Detection Pipeline",
      category: "Finance / BFSI",
      domainTag: "Streaming ML",
      imageUrl: "/images/fraud-streaming.png",
      shortDesc: "Distributed real-time fraud pipeline streaming synthetic credit-card transactions through Kafka, Spark ML, HDFS, OpenSearch, and Kibana.",
      technologies: ["Python", "Apache Kafka", "Apache Spark", "PySpark", "HDFS", "OpenSearch", "Kibana", "Docker", "Random Forest"],
      keyContributions: [
        "Built synthetic credit card transaction generator using Faker with customizable spatial/temporal drift.",
        "Configured Apache Kafka stream consumers connected to PySpark Structured Streaming cluster.",
        "Trained and deployed Spark ML Random Forest model evaluating latency-sensitive fraud indicators.",
        "Indexed output into OpenSearch and built live operational Kibana monitoring dashboards."
      ],
      architectureDiagram: `[Faker Data Gen] ──> [Kafka Stream] ──> [PySpark ML Random Forest] ──> [HDFS Store]
                                                                     │
[Kibana Live Monitoring] <─────── [OpenSearch Indexing Engine] <─────┘`,
      codeSnippet: `from pyspark.sql.functions import from_json, col
from pyspark.ml.classification import RandomForestClassificationModel

streaming_df = spark.readStream \\
    .format("kafka") \\
    .option("kafka.bootstrap.servers", "localhost:9092") \\
    .option("subscribe", "credit_card_tx") \\
    .load()

parsed_tx = streaming_df.select(from_json(col("value").cast("string"), schema).alias("tx"))
predictions = spark_rf_model.transform(parsed_tx)`
    },

    {
      id: "vfr-aviation",
      priority: 3,
      title: "VFR Aviation Chart Intelligence & Georeferencing",
      category: "Aviation / Computer Vision",
      domainTag: "Aviation / Geospatial AI",
      imageUrl: "/images/aviation-georeference.png",
      shortDesc: "Computer vision chart intelligence system for detecting aviation symbols, neatlines, border ticks, and automated georeferencing on Greek AIP charts.",
      technologies: ["Python", "OpenCV", "PyMuPDF", "Tesseract OCR", "Streamlit", "Plotly", "Computer Vision", "Zernike Descriptors"],
      keyContributions: [
        "Developed rotation-invariant template matching using Zernike descriptors and CLAHE preprocessing.",
        "Implemented Canny Edge Detection & Hough Line Transform for accurate chart border tick extraction.",
        "Extracted OCR degree-minute-second (DMS) border annotations and calculated pixel-to-latitude/longitude affine maps.",
        "Created interactive Streamlit + Plotly coordinate mapping interface."
      ],
      architectureDiagram: `[AIP PDF Document] ──> [PyMuPDF Render] ──> [CLAHE / OTSU Thresholding] ──> [Zernike Symbol Matching]
                                                                                      │
[Georeferenced Chart Output] <── [Affine Geo Transform] <── [OCR DMS Border Tick Extraction]`,
      codeSnippet: `def compute_neatline_georeference(top_left_pixel, bottom_right_pixel, dms_bounds):
    # Parse Degree-Minute-Second OCR text to decimal degrees
    lat_min, lat_max = parse_dms(dms_bounds['lat'])
    lon_min, lon_max = parse_dms(dms_bounds['lon'])
    
    # Calculate affine transformation matrix from image coordinates to Geo Coordinates
    transform = cv2.getAffineTransform(
        np.float32([top_left_pixel, bottom_right_pixel]),
        np.float32([[lon_min, lat_max], [lon_max, lat_min]])
    )
    return transform`
    },

    {
      id: "construction-intelligence",
      priority: 4,
      title: "Construction PDF Schedule Intelligence",
      category: "Construction / Document AI",
      domainTag: "Document AI / GenAI",
      imageUrl: "/images/construction-document.png",
      shortDesc: "Automated document understanding pipeline parsing construction schedules, extracting CSI codes, and populating procurement templates via LLMs.",
      technologies: ["Python", "PDF Processing", "OCR", "LLMs", "Document Intelligence", "Data Extraction", "Excel Automation"],
      keyContributions: [
        "Extracted complex multi-column schedule tables from construction blueprints and PDFs.",
        "Utilized LLMs for automated CSI (MasterFormat) construction code classification.",
        "Automated Excel procurement template population, saving hours of manual data entry."
      ],
      architectureDiagram: `[Blueprint / Schedule PDF] ──> [Table Parser & OCR] ──> [LLM CSI Code Classifier] ──> [Excel Procurement Exporter]`,
      codeSnippet: `def extract_csi_procurement(pdf_path: str):
    raw_tables = pdfplumber.open(pdf_path)
    structured_rows = []
    for page in raw_tables.pages:
        table = page.extract_table()
        csi_classified = llm_classify_csi_codes(table)
        structured_rows.extend(csi_classified)
    return write_procurement_excel(structured_rows)`
    },

    {
      id: "manufacturing-cv",
      priority: 5,
      title: "Door & Window Recognition & Architectural Pricing",
      category: "Manufacturing",
      domainTag: "Computer Vision",
      shortDesc: "Hackathon project automating architectural component classification and price estimation using YOLO object detection.",
      technologies: ["Python", "Computer Vision", "YOLOv8", "OpenCV", "Machine Learning"],
      keyContributions: [
        "Trained YOLOv8 model on custom annotated architectural dataset using CVAT & Label Studio.",
        "Implemented automated dimension scaling and price estimation algorithms."
      ],
      architectureDiagram: `[Image Input] ──> [YOLOv8 Bounding Box] ──> [Dimension Estimator] ──> [Pricing Rule Engine]`,
      codeSnippet: `results = yolo_model.predict(source=image_frame, conf=0.5)
for box in results[0].boxes:
    cls_id = int(box.cls[0])
    label = model.names[cls_id] # 'door' or 'window'
    estimated_cost = calculate_architectural_cost(label, box.xywh[0])`
    },

    {
      id: "drdo-security",
      priority: 6,
      title: "DRDO Security Log Analytics & Malware Detection",
      category: "Cybersecurity (DRDO)",
      domainTag: "Cybersecurity",
      shortDesc: "Defence Research & Development Organisation internship project building ELK log visualization and malware analysis monitoring pipelines.",
      technologies: ["Elasticsearch", "Logstash", "Kibana", "Python", "Log Analytics", "Cybersecurity", "Malware Analysis"],
      keyContributions: [
        "Configured Logstash pipelines to ingest and normalize system event logs for security auditing.",
        "Built Kibana security dashboards visualizing anomaly spikes and malware telemetry.",
        "Gained hands-on experience in threat monitoring, log analysis, and system security."
      ],
      architectureDiagram: `[DRDO Security Logs] ──> [Logstash Normalizer] ──> [Elasticsearch Cluster] ──> [Kibana Monitoring Dashboards]`,
      codeSnippet: `input {
  file {
    path => "/var/log/syslog"
    type => "system_security"
  }
}
filter {
  grok { match => { "message" => "%{SYSLOGTIMESTAMP:syslog_timestamp} %{SYSLOGHOST:syslog_hostname} %{DATA:syslog_program}: %{GREEDYDATA:syslog_message}" } }
}
output {
  elasticsearch { hosts => ["localhost:9200"] index => "drdo-security-%{+YYYY.MM.dd}" }
}`
    }
  ],

  experience: [
    {
      id: "cognida-fulltime",
      role: "Software Developer",
      company: "Cognida.ai",
      period: "Jan 2025 – Present",
      location: "Hyderabad, India",
      type: "Full-Time",
      description: "Working on enterprise AI application lifecycle: Generative AI workflows, anomaly detection pipelines, document intelligence, computer vision, data engineering, backend APIs, and React applications across Finance, Manufacturing, Healthcare, Construction, and Aviation.",
      highlights: [
        "Converted experimental POCs into production-grade microservices and applications.",
        "Built multi-layered LLM anomaly detection pipelines incorporating Benford's law & Isolation Forest.",
        "Designed Spark & Kafka streaming pipelines for high-throughput fraud analytics.",
        "Extracted geospatial aviation chart features using OpenCV, Zernike descriptors, and Tesseract OCR."
      ]
    },
    {
      id: "drdo-intern",
      role: "Summer Intern",
      company: "DRDO (Defence Research and Development Organisation)",
      period: "Summer 2024",
      location: "India",
      type: "Internship",
      description: "Focused on security analytics, ELK stack log processing, and malware detection workflows.",
      highlights: [
        "Processed large volumes of security logs using Logstash and Elasticsearch.",
        "Designed custom Kibana dashboards for system threat detection.",
        "Gained deep exposure to security engineering, malware patterns, and log visualization."
      ]
    },
    {
      id: "skolar-intern",
      role: "Web Development Intern",
      company: "Skolar",
      period: "July 2022 – Sept 2022",
      location: "Noida, India",
      type: "Internship",
      description: "Gained foundational experience in web application development, HTML/CSS, JavaScript, and user experience design.",
      highlights: [
        "Built responsive website layouts and interactive UI components.",
        "Collaborated on frontend optimization and cross-browser testing."
      ]
    }
  ],

  skills: {
    "AI & Machine Learning": [
      "Machine Learning", "Deep Learning", "Generative AI", "NLP", "Computer Vision",
      "Anomaly Detection", "Fraud Detection", "Clustering", "Random Forest",
      "Isolation Forest", "Transformers", "Object Detection", "RAG", "AI Agents"
    ],
    "Generative AI & LLMs": [
      "OpenAI API", "Azure OpenAI", "Anthropic Claude", "LangChain", "Ollama",
      "Llama Models", "Prompt Engineering", "Agentic Workflows", "Structured Output Gen"
    ],
    "Data Engineering": [
      "Apache Spark", "PySpark", "Hadoop / HDFS", "Apache Kafka", "Pandas",
      "Parquet", "ETL Pipelines", "Distributed Processing", "Databricks"
    ],
    "Computer Vision & OCR": [
      "OpenCV", "YOLOv8", "Tesseract OCR", "PyMuPDF", "Template Matching",
      "Zernike Descriptors", "Label Studio", "CVAT", "Georeferencing"
    ],
    "Databases & Search": [
      "PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch",
      "OpenSearch", "AWS Redshift"
    ],
    "Backend & Web": [
      "Python", "FastAPI", "Flask", "Django", "Node.js", "Express.js", "REST APIs"
    ],
    "Frontend": [
      "React", "ReactJS", "JavaScript", "HTML5", "CSS3 / Vanilla CSS", "Tailwind CSS"
    ],
    "DevOps & Infrastructure": [
      "Docker", "Docker Compose", "Linux", "Git", "GitHub", "AWS", "Conda"
    ]
  }
};
