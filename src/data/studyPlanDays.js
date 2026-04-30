export const studyDays = [
  {
    day: 1,
    title: "Data Ingestion: Streaming & Batch",
    subtitle: "S3, Kinesis Data Streams, Kinesis Data Firehose",
    hours: 2,
    domain: "Data Preparation for ML",
    domainColor: "#4F46E5",
    analogy: {
      title: "A city's water supply system",
      body: "Your ML pipeline is a city that needs water (data). Batch ingestion is a tanker truck — delivers large quantities periodically, but you wait for the delivery. Streaming is the city's water pipes — water flows continuously and is available the moment you turn the tap. Amazon S3 is the reservoir (stores everything reliably). Kinesis Data Streams are the pipes (real-time flow you control). Kinesis Data Firehose is an automated pump that takes water from the pipes and routes it straight to the reservoir — no one needs to drive the truck.",
      breakdown: [
        { concept: "Amazon S3", maps_to: "The reservoir — stores all data reliably at rest" },
        { concept: "Kinesis Data Streams", maps_to: "City water pipes — real-time, you control the flow" },
        { concept: "Kinesis Data Firehose", maps_to: "Automated pump to storage — no manual work needed" },
        { concept: "Batch upload to S3", maps_to: "Water tanker truck — periodic, large deliveries" },
      ],
    },
    objectives: [
      "Distinguish batch vs. streaming ingestion patterns",
      "Know when to choose KDS vs. Kinesis Firehose",
      "Understand S3 as the primary ML data lake foundation",
      "Know Firehose buffer size/interval trigger semantics",
    ],
    topics: [
      {
        name: "Amazon S3 for ML Data Lakes",
        content:
          "S3 is the foundation of nearly every AWS ML pipeline. Objects are stored in buckets and referenced by prefix paths (acting like folders). Key ML uses: store raw training data, processed datasets, model artifacts, batch predictions, and logs. Versioning preserves every object version. Lifecycle policies automatically transition data to cheaper tiers (S3-IA, Glacier) when it ages — critical for cost optimization.",
      },
      {
        name: "Kinesis Data Streams (KDS)",
        content:
          "KDS ingests real-time data from thousands of producers. Capacity is controlled via shards — each shard handles 1 MB/s write, 2 MB/s read. Default retention is 24 hours (extendable to 365 days). Multiple independent consumers can read the same stream simultaneously, each tracking their own position. Choose KDS when you need multiple consumers, custom processing logic, or sub-second latency with precise control.",
      },
      {
        name: "Kinesis Data Firehose",
        content:
          "Firehose is fully managed — no shards, no consumers to write. It buffers incoming records and delivers to S3, Redshift, OpenSearch, or Splunk. Delivery triggers when EITHER the buffer size (1–128 MB) OR the buffer interval (60–900 seconds) threshold is reached first. Can invoke a Lambda for inline transformation before delivery. Use Firehose when you want a managed, zero-code path from stream to S3 for ML batch training.",
      },
    ],
    questions: [
      {
        id: "d1q1",
        question:
          "A company streams clickstream events at 500,000 events/second and needs to store them in Amazon S3 for nightly ML retraining. The solution must be fully managed with no capacity planning. Which service is MOST appropriate?",
        options: [
          "Amazon Kinesis Data Streams with a custom Lambda consumer",
          "Amazon Kinesis Data Firehose",
          "Amazon MSK (Managed Streaming for Kafka)",
          "AWS Database Migration Service",
        ],
        correct: 1,
        explanation:
          "Kinesis Data Firehose is purpose-built for delivering streaming data to S3 (and other destinations) with zero capacity planning — you just configure a buffer size and interval and it handles everything else. KDS requires you to manage shards explicitly and write consumer code. MSK (Kafka) is powerful but operationally heavier. DMS is for database migration, not streaming ingestion.",
      },
      {
        id: "d1q2",
        question:
          "A Kinesis Data Firehose delivery stream is configured with buffer size = 5 MB and buffer interval = 300 seconds. The stream receives 0.5 MB/minute of data. When will Firehose deliver to S3?",
        options: [
          "After exactly 5 MB accumulates",
          "After exactly 300 seconds",
          "After 300 seconds, because the size threshold won't be reached first",
          "Whichever threshold — 5 MB or 300 seconds — is reached first",
        ],
        correct: 2,
        explanation:
          "At 0.5 MB/min, it takes 10 minutes (600 seconds) to reach 5 MB — far longer than the 300-second interval threshold. Since delivery triggers on whichever threshold fires first, the 300-second interval wins here. The general rule is always OR (first-to-fire), but in this specific scenario the interval threshold fires first given the low data rate. This guarantees bounded delivery latency even during low-traffic periods.",
      },
      {
        id: "d1q3",
        question:
          "A fraud detection system needs three independent consumers — a real-time ML model, an audit logger, and an alerting engine — each processing every transaction with different logic. Which ingestion service is MOST appropriate?",
        options: [
          "Amazon Kinesis Data Firehose",
          "Amazon Kinesis Data Streams",
          "Amazon SQS Standard Queue",
          "Amazon S3 Event Notifications",
        ],
        correct: 1,
        explanation:
          "KDS supports multiple independent consumers reading the same stream simultaneously — each maintains its own sequence-number position. This fan-out to independent consumers is a core KDS capability. Firehose supports only one destination per delivery stream. SQS delivers each message to one consumer (not fan-out without SNS). S3 event notifications are for object-creation events, not real-time transaction streams.",
      },
    ],
  },

  {
    day: 2,
    title: "Data Storage, Cataloging & Governance",
    subtitle: "S3 Storage Classes, AWS Glue Data Catalog, AWS Lake Formation",
    hours: 2,
    domain: "Data Preparation for ML",
    domainColor: "#4F46E5",
    analogy: {
      title: "A public library system",
      body: "Imagine your data lake is a large library network. S3 storage classes are the different sections of the library — the main reading room (S3 Standard) holds popular books you access daily, the archive basement (Glacier) stores rare books you rarely need, and S3-IA is the off-site annex for books you need occasionally. The Glue Data Catalog is the card catalog — it doesn't hold books, but it tells you exactly what books exist, where they are, and what's inside them. Lake Formation is the library's access control policy — deciding who can read which books and preventing unauthorized access.",
      breakdown: [
        { concept: "S3 Standard", maps_to: "Main reading room — frequently accessed, instant retrieval" },
        { concept: "S3-IA / Glacier", maps_to: "Off-site archive — cheaper, but retrieval takes time" },
        { concept: "Glue Data Catalog", maps_to: "Card catalog — metadata about what data exists and where" },
        { concept: "Lake Formation", maps_to: "Library access policy — who can read, write, or borrow what" },
      ],
    },
    objectives: [
      "Choose the right S3 storage class for ML datasets at different lifecycle stages",
      "Understand the Glue Data Catalog's role as a central metadata store",
      "Know how Glue Crawlers automatically populate the catalog",
      "Understand Lake Formation's column- and row-level security for ML",
    ],
    topics: [
      {
        name: "S3 Storage Classes for ML",
        content:
          "S3 Standard: default, low latency, high throughput — for active training datasets. S3 Standard-IA: lower cost, same latency — for datasets used monthly. S3 Glacier Instant Retrieval: millisecond access, much cheaper — for historical training data accessed quarterly. S3 Glacier Deep Archive: cheapest, 12-hour retrieval — for compliance data you'll almost never touch. S3 Intelligent-Tiering automatically moves objects between tiers based on access patterns — ideal when access is unpredictable.",
      },
      {
        name: "AWS Glue Data Catalog",
        content:
          "The Glue Data Catalog is a centralized metadata repository. It stores table definitions (schema, column names, data types), partition information, and data locations. Glue Crawlers automatically scan S3 paths (or databases), infer schema, and register tables in the catalog. Once cataloged, data is queryable by Athena, EMR, SageMaker, and Redshift Spectrum without moving data. This is the 'schema-on-read' approach — raw data stays in S3, structure is imposed at query time.",
      },
      {
        name: "AWS Lake Formation",
        content:
          "Lake Formation sits on top of S3 + Glue Catalog to provide fine-grained access control. It supports table-level, column-level, and row-level permissions — crucial for ML when engineers need feature access but must be blocked from PII columns. Tag-based access control (LF-Tags) lets you define permissions by sensitivity label rather than per-table. For ML, Lake Formation ensures data scientists can only access the columns they're authorized to train on.",
      },
    ],
    questions: [
      {
        id: "d2q1",
        question:
          "An ML team stores 200 TB of training datasets in S3. Active experiments use the last 30 days of data daily. Data older than 90 days is accessed only once per quarter. Data older than 1 year is kept for compliance but never accessed. Which S3 configuration minimizes cost?",
        options: [
          "Store all data in S3 Standard",
          "Store all data in S3 Glacier Deep Archive",
          "S3 Lifecycle policy: Standard (0-30d) → Standard-IA (30-90d) → Glacier Instant (90d-1y) → Glacier Deep Archive (1y+)",
          "S3 Intelligent-Tiering for all data",
        ],
        correct: 2,
        explanation:
          "A tiered lifecycle policy matches each storage class to the actual access pattern: Standard for active daily data, Standard-IA for monthly access, Glacier Instant Retrieval for quarterly access with millisecond retrieval, and Deep Archive for compliance-only data. Intelligent-Tiering works but charges a monitoring fee per object — on 200 TB with many small files, lifecycle rules are cheaper and more predictable. Storing everything in Standard or Glacier doesn't optimize the full spectrum.",
      },
      {
        id: "d2q2",
        question:
          "A data engineer needs to make 50 TB of Parquet files in S3 queryable by Amazon Athena and Amazon SageMaker without moving the data. The schema changes monthly as new features are added. What should they configure?",
        options: [
          "Copy data to Amazon Redshift for structured access",
          "Create a Glue Crawler to scan S3 and populate the Glue Data Catalog, then query via Athena",
          "Convert all Parquet files to CSV for compatibility",
          "Use S3 Select to query individual files",
        ],
        correct: 1,
        explanation:
          "Glue Crawlers automatically scan S3, infer the Parquet schema, and register tables in the Glue Data Catalog. Athena and SageMaker can then query this catalog — data stays in S3, no ETL required. Crawlers can be re-run on a schedule to pick up schema changes monthly. Copying to Redshift duplicates data unnecessarily. CSV conversion loses Parquet's compression/columnar benefits. S3 Select queries individual files — not a scalable catalog solution.",
      },
      {
        id: "d2q3",
        question:
          "A healthcare company's data scientists need to train ML models on patient data in a Glue-cataloged S3 data lake, but regulations prohibit access to the 'patient_ssn' and 'patient_dob' columns. Which service enforces this column-level restriction?",
        options: [
          "Amazon S3 Bucket Policies",
          "AWS Lake Formation column-level permissions",
          "AWS Glue job bookmarks",
          "Amazon Macie",
        ],
        correct: 1,
        explanation:
          "Lake Formation provides column-level (and row-level) access control on top of the Glue Data Catalog. You can explicitly deny access to specific columns like 'patient_ssn', so queries from Athena or SageMaker that reference those columns are rejected — even if the underlying S3 object contains them. S3 bucket policies operate at the object level, not column level. Glue job bookmarks track ETL job progress. Macie discovers and classifies PII but doesn't restrict query access.",
      },
    ],
  },

  {
    day: 3,
    title: "Data Transformation & ETL",
    subtitle: "AWS Glue ETL, SageMaker Data Wrangler, SageMaker Processing Jobs",
    hours: 2.5,
    domain: "Data Preparation for ML",
    domainColor: "#4F46E5",
    analogy: {
      title: "A commercial kitchen",
      body: "Raw data is like unprocessed ingredients delivered to a restaurant. AWS Glue ETL is the industrial prep kitchen that handles bulk processing — chopping 1,000 onions, marinating 500 chicken breasts — efficiently and at scale. SageMaker Data Wrangler is the head chef's personal workstation — a visual, interactive station where they taste, adjust, and perfect the recipe before it goes to production. SageMaker Processing Jobs are the sous chef who takes the finalized recipe and executes it precisely as a repeatable step in the production pipeline.",
      breakdown: [
        { concept: "AWS Glue ETL", maps_to: "Industrial prep kitchen — bulk, scheduled, serverless" },
        { concept: "Data Wrangler", maps_to: "Head chef's workstation — visual, exploratory, interactive" },
        { concept: "Processing Jobs", maps_to: "Sous chef executing the recipe — reproducible, containerized" },
        { concept: "Raw S3 data", maps_to: "Unprocessed ingredients delivered to the kitchen" },
      ],
    },
    objectives: [
      "Know when to use Glue ETL vs. Data Wrangler vs. Processing Jobs",
      "Understand Glue job types (PySpark, Python Shell, Glue Ray)",
      "Know Data Wrangler's capabilities and output options",
      "Understand SageMaker Processing Job use cases and container options",
    ],
    topics: [
      {
        name: "AWS Glue ETL Jobs",
        content:
          "Glue ETL runs serverless Spark jobs for large-scale transformation. Three job types: PySpark (for big data transformations with Spark), Python Shell (for lightweight pandas/scikit-learn scripts, up to 16 GB), and Glue Ray (distributed Python for ML preprocessing). Glue job bookmarks track processed data so re-runs don't reprocess completed files. Dynamic Frames are Glue's abstraction over Spark DataFrames — they handle schema inconsistencies more gracefully. Schedule with Glue Triggers or EventBridge.",
      },
      {
        name: "SageMaker Data Wrangler",
        content:
          "Data Wrangler is a visual, no-code/low-code tool in SageMaker Studio for data exploration and transformation. You can import data from S3, Athena, Redshift, or Feature Store, then apply 300+ built-in transforms (imputation, encoding, scaling, balancing) via a drag-and-drop interface. Crucially, it generates the underlying PySpark or Python code — you can export a Data Wrangler flow as a Processing Job, Pipeline step, or Glue job. Use it for rapid exploration; use Processing Jobs for production runs.",
      },
      {
        name: "SageMaker Processing Jobs",
        content:
          "Processing Jobs run custom ML preprocessing and postprocessing scripts in managed containers. You provide a script (Python/R) or custom Docker image, and SageMaker provisions instances, copies data from S3, runs the script, and uploads outputs back to S3. Supports scikit-learn, Spark, and custom containers. Ideal for: data preprocessing before training, model evaluation after training, and bias analysis with Clarify. They integrate natively as steps in SageMaker Pipelines.",
      },
    ],
    questions: [
      {
        id: "d3q1",
        question:
          "A data team needs to join and aggregate 10 TB of daily transaction logs stored in S3, applying complex business rules written in PySpark, on a scheduled basis with no server management. Which service fits best?",
        options: [
          "AWS Lambda",
          "AWS Glue ETL with a PySpark job",
          "Amazon EMR with manual cluster management",
          "SageMaker Data Wrangler",
        ],
        correct: 1,
        explanation:
          "Glue ETL PySpark jobs are serverless, support complex Spark transformations, and run on a schedule — perfect for 10 TB daily batch processing without server management. Lambda has a 15-minute timeout and 10 GB memory limit — far too small for 10 TB. EMR is powerful but requires managing a cluster. Data Wrangler is interactive/exploratory; it's not designed for scheduled production ETL on 10 TB.",
      },
      {
        id: "d3q2",
        question:
          "A data scientist uses SageMaker Data Wrangler to build a transformation pipeline including median imputation, one-hot encoding, and feature scaling. She wants to run this same transformation as a repeatable, automated step in a SageMaker Pipeline. What should she do?",
        options: [
          "Manually rewrite the transformations in a SageMaker training script",
          "Export the Data Wrangler flow as a SageMaker Processing Job and add it as a ProcessingStep in the pipeline",
          "Schedule the Data Wrangler flow directly as a cron job",
          "Re-implement the transformations as a Glue ETL job",
        ],
        correct: 1,
        explanation:
          "Data Wrangler can export a flow directly as a SageMaker Processing Job — it generates the underlying code automatically. That Processing Job can then be integrated as a ProcessingStep in a SageMaker Pipeline, making the transformation reproducible and automated. There's no need to manually rewrite anything. Data Wrangler itself cannot be directly scheduled as a cron job in production pipelines.",
      },
      {
        id: "d3q3",
        question:
          "After a SageMaker training job completes, a team needs to evaluate model quality by running a custom Python script that computes precision, recall, and F1 against a held-out test set stored in S3, and outputs a JSON metrics file. Which SageMaker feature should they use?",
        options: [
          "SageMaker Training Job with an evaluation flag",
          "SageMaker Processing Job with a custom scikit-learn container",
          "AWS Glue Python Shell job",
          "AWS Lambda function",
        ],
        correct: 1,
        explanation:
          "SageMaker Processing Jobs are the standard mechanism for pre/post-training scripts including model evaluation. A Processing Job runs your Python evaluation script in a managed container (built-in scikit-learn or custom Docker), reads the test set and model artifacts from S3, and writes the metrics JSON back to S3. This integrates natively as an EvaluationStep in SageMaker Pipelines. Glue Python Shell could work but lacks native Pipeline integration. Lambda has resource limits and no native SageMaker Pipeline step type.",
      },
    ],
  },

  {
    day: 4,
    title: "Feature Engineering & Feature Store",
    subtitle: "Encoding, Scaling, Selection, SageMaker Feature Store",
    hours: 2,
    domain: "Data Preparation for ML",
    domainColor: "#4F46E5",
    analogy: {
      title: "Preparing athletes for a competition",
      body: "Raw data is like raw athletic talent. Feature engineering is the coaching and conditioning process that turns raw talent into competition-ready performance. One-hot encoding is like assigning each athlete a lane number — transforming a categorical label ('sprinter', 'swimmer') into a positional format the scoreboard (model) can process. Normalization is like making all athletes compete on the same scale — a 100-meter time and a marathon time are both 'running', but need to be on comparable scales. SageMaker Feature Store is the athletes' health record system — a central place where every feature is documented, versioned, and can be instantly retrieved both during training (offline records) and during the actual competition (online lookups).",
      breakdown: [
        { concept: "One-hot encoding", maps_to: "Assigning lane numbers — machine-readable categories" },
        { concept: "Normalization/Scaling", maps_to: "Competing on the same scale — comparable magnitudes" },
        { concept: "Feature selection", maps_to: "Picking the right athletes — remove dead weight" },
        { concept: "Feature Store (Online)", maps_to: "Real-time health check lookup during competition" },
        { concept: "Feature Store (Offline)", maps_to: "Historical health records for training analysis" },
      ],
    },
    objectives: [
      "Apply appropriate encoding for categorical features",
      "Know when to use normalization vs. standardization vs. no scaling",
      "Understand Feature Store Online vs. Offline store trade-offs",
      "Know how Feature Store solves the training-serving skew problem",
    ],
    topics: [
      {
        name: "Categorical Encoding",
        content:
          "One-hot encoding creates a binary column per category — use for nominal categories with low cardinality (e.g., color: red/blue/green). Ordinal encoding preserves order — use when categories have a meaningful rank (e.g., size: S < M < L < XL). Target encoding replaces a category with the mean target value — powerful for high-cardinality features but risks data leakage if not done carefully. Embeddings (learned dense representations) work best for very high cardinality (e.g., user IDs, product IDs).",
      },
      {
        name: "Feature Scaling",
        content:
          "Min-max normalization scales features to [0,1] — preserves zero values, sensitive to outliers. Standardization (z-score) transforms to mean=0, std=1 — robust for most algorithms, especially those using gradient descent. Tree-based models (XGBoost, Random Forest) are scale-invariant — scaling doesn't improve them. Distance-based models (KNN, K-Means, SVM) and neural networks are scale-sensitive — always scale. Log transformation compresses skewed distributions and reduces outlier impact.",
      },
      {
        name: "SageMaker Feature Store",
        content:
          "Feature Store solves training-serving skew — the bug where features computed differently at training time vs. inference time cause silent model degradation. It provides: an Online Store (DynamoDB-backed, <10ms lookups for real-time inference), and an Offline Store (S3-backed Parquet files for batch training). Features are organized in Feature Groups with schema enforcement. You write features once using the Feature Store SDK; both training pipelines and inference endpoints read from the same definitions, guaranteeing consistency.",
      },
    ],
    questions: [
      {
        id: "d4q1",
        question:
          "A dataset contains a 'city' column with 5,000 unique cities. A data scientist plans to one-hot encode it. What is the PRIMARY concern with this approach?",
        options: [
          "One-hot encoding doesn't work for string columns",
          "It will create 5,000 binary columns, causing a high-dimensional sparse feature space (curse of dimensionality)",
          "One-hot encoding requires the column to be sorted first",
          "It will introduce data leakage into the training set",
        ],
        correct: 1,
        explanation:
          "One-hot encoding a 5,000-cardinality column creates 5,000 sparse binary features, dramatically increasing dimensionality. This increases memory usage, slows training, and can hurt model performance (curse of dimensionality). Better alternatives for high-cardinality categoricals: target encoding, frequency encoding, or learned embeddings. One-hot encoding is appropriate for low-cardinality features (typically <20–50 unique values).",
      },
      {
        id: "d4q2",
        question:
          "A team trains a fraud detection model using features computed from a batch pipeline. At inference time, the same features are recomputed using a different code path, leading to subtle differences in feature values and degraded model accuracy. Which AWS service directly solves this training-serving skew problem?",
        options: [
          "AWS Glue Data Catalog",
          "Amazon SageMaker Feature Store",
          "Amazon SageMaker Model Monitor",
          "Amazon SageMaker Clarify",
        ],
        correct: 1,
        explanation:
          "SageMaker Feature Store is purpose-built to eliminate training-serving skew. Features are computed once and stored in the Feature Store; the Offline Store is used for training, and the Online Store (low-latency) is used for real-time inference. Both paths read the same feature values — there's no separate code path to diverge. Model Monitor detects skew after it happens; Feature Store prevents it by design.",
      },
      {
        id: "d4q3",
        question:
          "A real-time recommendation system needs to retrieve a user's precomputed feature vector (last 10 purchases, location, age group) in under 10ms during inference. Where should these features be stored in SageMaker Feature Store?",
        options: [
          "Offline Store only",
          "Online Store",
          "Both Online and Offline Store",
          "Amazon S3 directly",
        ],
        correct: 1,
        explanation:
          "The Online Store is DynamoDB-backed and provides sub-10ms feature retrieval — designed exactly for real-time inference where low latency is critical. The Offline Store is S3-backed Parquet — suitable for batch training jobs that can tolerate seconds of read latency. For a real-time recommendation that must respond in milliseconds, the Online Store is the correct choice. The Offline Store alone cannot meet the latency requirement.",
      },
    ],
  },

  {
    day: 5,
    title: "Data Quality, Labeling & Class Imbalance",
    subtitle: "Missing Values, Ground Truth, SMOTE, Bias Detection",
    hours: 2,
    domain: "Data Preparation for ML",
    domainColor: "#4F46E5",
    analogy: {
      title: "A scientific survey with flawed methodology",
      body: "Imagine you're conducting a survey to predict election outcomes. Missing values are like survey respondents who skipped questions — you need a sensible policy for handling them (ignore the respondent, or fill in a typical answer). Class imbalance is like surveying a city where 98% of residents prefer Party A — your survey will almost certainly predict 'Party A wins' for everyone, even if the 2% minority represents swing voters who actually determine the outcome. Data labeling with Ground Truth is like hiring expert pollsters to hand-label uncertain responses — using active learning means you only ask experts to review the ambiguous cases, saving 70% of the cost. Pre-training bias detection with Clarify is like checking if your survey sample over-represents wealthy neighborhoods before you even run the election model.",
      breakdown: [
        { concept: "Missing values", maps_to: "Skipped survey questions — need imputation policy" },
        { concept: "Class imbalance", maps_to: "98% Party A survey — model learns to predict majority" },
        { concept: "Ground Truth active learning", maps_to: "Expert review of only ambiguous responses" },
        { concept: "Clarify pre-training bias", maps_to: "Checking sample quality before building the model" },
      ],
    },
    objectives: [
      "Choose the right imputation strategy for different data distributions",
      "Understand and remediate class imbalance",
      "Know SageMaker Ground Truth labeling job types and active learning",
      "Use Clarify to measure pre-training bias metrics",
    ],
    topics: [
      {
        name: "Handling Missing Values",
        content:
          "Three strategies: deletion (drop rows/columns) — only safe when data is missing completely at random (MCAR) and <5% of rows; imputation — replace with mean (normal distribution), median (skewed/outliers), or mode (categorical); and model-based imputation (KNN imputer, iterative imputer) for complex relationships. In SageMaker Data Wrangler, imputation is a built-in transform. Critically: fit imputers on training data only, then apply the same learned values to validation/test sets to avoid data leakage.",
      },
      {
        name: "Class Imbalance",
        content:
          "Imbalanced classes cause models to optimize by predicting the majority class — achieving high accuracy but failing the minority class (the class you often care most about). Solutions: (1) Resampling — SMOTE oversamples minority class by creating synthetic examples; random undersampling reduces majority class. (2) Class weights — most sklearn/XGBoost models accept `class_weight` or `scale_pos_weight` parameters that upweight minority class in the loss function. (3) Threshold adjustment — lower the decision threshold to increase minority class recall. Evaluation: never use accuracy on imbalanced data; use precision, recall, F1, or AUC-PR.",
      },
      {
        name: "SageMaker Ground Truth & Active Learning",
        content:
          "Ground Truth manages the entire labeling workflow: task UI (bounding box, text classification, semantic segmentation), workforce (public via Mechanical Turk, private internal team, or AWS Marketplace vendors), and automated data labeling via active learning. Active learning works: a model is trained on expert-labeled examples; it auto-labels records it's confident about and routes uncertain records to human reviewers. This typically reduces human labeling effort by 70–80%. Quality control: annotation consolidation averages multiple annotator responses and scores agreement.",
      },
    ],
    questions: [
      {
        id: "d5q1",
        question:
          "A fraud detection model trained on data with 0.1% fraud rate achieves 99.9% accuracy on a test set. The business reports it fails to catch actual fraud. What is the MOST likely cause?",
        options: [
          "The model is overfitting due to too many features",
          "The model is predicting the majority class for all samples due to class imbalance",
          "The test set was not shuffled before evaluation",
          "The model requires more training epochs",
        ],
        correct: 1,
        explanation:
          "With 0.1% fraud, a model that predicts 'not fraud' for every single transaction achieves 99.9% accuracy — yet catches zero fraud cases. This is the classic class imbalance trap. Accuracy is a deceptive metric here. The right metrics are precision/recall on the fraud class, F1, or AUC-PR. Solutions: SMOTE, class weights (`scale_pos_weight` in XGBoost), threshold tuning, or anomaly detection approaches.",
      },
      {
        id: "d5q2",
        question:
          "A company needs to label 1 million product images for a classification model. They have 10 in-house experts who can label 500 images/day each. Using only expert labeling would take over 200 days. Which Ground Truth feature reduces this to under 30 days?",
        options: [
          "Annotation consolidation",
          "Automated data labeling with active learning",
          "AWS Mechanical Turk public workforce",
          "Pre-labeling with Amazon Rekognition",
        ],
        correct: 1,
        explanation:
          "Ground Truth's automated data labeling uses active learning: it trains a model on the initial expert-labeled examples and auto-labels high-confidence images without human review, routing only uncertain images to experts. This typically reduces human labeling needs by 70–80%, which maps 200+ expert-days down to ~30–60 days. Mechanical Turk uses low-cost crowd workers — appropriate for general images but risky for specialized product taxonomy without quality control. Rekognition can pre-label known object categories but doesn't provide fine-grained product classification.",
      },
      {
        id: "d5q3",
        question:
          "A data scientist is imputing missing values in a training dataset. The 'annual_income' feature has a highly right-skewed distribution with several extreme outliers. Which imputation strategy should they use?",
        options: [
          "Mean imputation",
          "Median imputation",
          "Zero imputation",
          "Forward-fill imputation",
        ],
        correct: 1,
        explanation:
          "For skewed distributions with outliers, median is the correct choice. The median is robust to extreme values — high-income outliers won't pull it upward the way they pull the mean. Mean imputation on skewed data introduces systematic bias by overestimating the typical value. Zero imputation is incorrect (implies zero income, not missing). Forward-fill applies to time-series data ordered by time, not to tabular income data.",
      },
    ],
  },

  {
    day: 6,
    title: "Built-in Algorithms: Supervised Learning",
    subtitle: "Linear Learner, XGBoost, K-Nearest Neighbors",
    hours: 2,
    domain: "ML Model Development",
    domainColor: "#7C3AED",
    analogy: {
      title: "Different tools for different jobs",
      body: "Choosing an ML algorithm is like choosing the right tool from a toolbox. Linear Learner is a ruler — fast, precise for straight relationships, tells you exactly how much each centimeter contributes. XGBoost is a Swiss Army knife — handles irregular shapes, missing pieces, and messy real-world problems through brute-force ensembling of many small decisions. KNN is a neighborhood committee vote — to classify a new house (data point), you look at the 5 nearest houses and vote on what category they belong to. Each tool has a sweet spot: use the ruler when relationships are linear, the Swiss Army knife for tabular competition problems, and the committee vote when you need a simple baseline or recommendation system.",
      breakdown: [
        { concept: "Linear Learner", maps_to: "Ruler — precise, fast, linear relationships only" },
        { concept: "XGBoost", maps_to: "Swiss Army knife — handles messy, non-linear, tabular data" },
        { concept: "KNN", maps_to: "Neighborhood vote — simple, instance-based, no explicit training" },
      ],
    },
    objectives: [
      "Know when to apply Linear Learner vs. XGBoost vs. KNN",
      "Understand XGBoost key hyperparameters and their effect",
      "Know Linear Learner's automatic model tuning capability",
      "Understand KNN's index-building for fast inference",
    ],
    topics: [
      {
        name: "SageMaker Linear Learner",
        content:
          "Linear Learner trains linear and logistic regression models at scale with built-in distributed SGD. Key features: automatically trains multiple models in parallel with different hyperparameters and selects the best; supports both regression (MSE, MAE loss) and binary/multiclass classification; built-in L1/L2 regularization. Best for: linearly separable data, large datasets where speed matters, when interpretability is needed. Input must be numerical (encode categoricals first).",
      },
      {
        name: "SageMaker XGBoost",
        content:
          "SageMaker's XGBoost is an optimized implementation of gradient boosted trees. Key hyperparameters: `num_round` (number of boosting rounds — more = potentially better but slower/overfitting), `max_depth` (tree depth — controls complexity), `eta` (learning rate — lower = more robust but needs more rounds), `subsample` (row sampling — reduces overfitting), `scale_pos_weight` (class imbalance ratio). For binary classification, use `eval_metric: auc`; for regression, `eval_metric: rmse`. XGBoost handles missing values natively — no imputation required.",
      },
      {
        name: "SageMaker KNN",
        content:
          "KNN in SageMaker has two phases: (1) Index building — all training points are stored in an index (exact or approximate via FAISS); (2) Inference — for each query, find k nearest neighbors and vote (classification) or average (regression). Key hyperparameters: `k` (number of neighbors — higher k = smoother but less responsive), `sample_size` (subsample for large datasets). KNN is scale-sensitive — always normalize features first. Use cases: recommendation systems, similarity search, anomaly detection baselines.",
      },
    ],
    questions: [
      {
        id: "d6q1",
        question:
          "A data scientist is predicting customer churn from 50 tabular features including account age, usage frequency, support tickets, and payment history. The dataset has 2 million rows with some missing values. Which SageMaker built-in algorithm is MOST likely to achieve the best performance with minimal preprocessing?",
        options: [
          "Linear Learner",
          "XGBoost",
          "K-Nearest Neighbors",
          "SageMaker Neural Topic Model",
        ],
        correct: 1,
        explanation:
          "XGBoost is the standard choice for tabular binary classification problems with mixed feature types. It handles missing values natively (no imputation needed), captures non-linear relationships, and consistently performs well on real-world tabular data. Linear Learner assumes linear relationships — likely too simplistic for churn with complex interactions. KNN requires all values to be present and scales poorly to 2M rows (inference becomes slow). NTM is for topic modeling text.",
      },
      {
        id: "d6q2",
        question:
          "An ML engineer trains an XGBoost churn model. Training accuracy is 96% but validation accuracy is 71%. They want to reduce overfitting without changing the dataset. Which hyperparameter change is MOST effective?",
        options: [
          "Increase num_round from 100 to 500",
          "Decrease max_depth from 8 to 3 and add subsample=0.8",
          "Increase eta from 0.1 to 0.5",
          "Remove the eval_metric parameter",
        ],
        correct: 1,
        explanation:
          "A high train/validation accuracy gap signals overfitting. Two most effective XGBoost remedies: reduce `max_depth` (shallower trees generalize better) and add row/column subsampling (`subsample`, `colsample_bytree`). Increasing `num_round` will further overfit. Increasing `eta` speeds up learning but makes overfitting worse, not better. `eval_metric` doesn't affect the model's generalization.",
      },
      {
        id: "d6q3",
        question:
          "A company uses SageMaker Linear Learner for a binary classification task. The model is deployed but has very low recall on the positive class. Without retraining, how can they improve recall?",
        options: [
          "Increase the num_round hyperparameter",
          "Adjust the classification decision threshold below 0.5",
          "Add more features to the training data",
          "Switch to XGBoost",
        ],
        correct: 1,
        explanation:
          "Recall (true positive rate) is improved by lowering the classification threshold — accepting predictions with lower confidence as positive. This reduces false negatives (missed positives) at the cost of more false positives. No retraining is needed; it's a post-training threshold adjustment. This is a standard technique for imbalanced classes or when recall is more important than precision (e.g., medical screening). The other options all require retraining.",
      },
    ],
  },

  {
    day: 7,
    title: "Built-in Algorithms: NLP & Time Series",
    subtitle: "BlazingText, Object2Vec, DeepAR, Seq2Seq",
    hours: 2,
    domain: "ML Model Development",
    domainColor: "#7C3AED",
    analogy: {
      title: "Different types of storytellers",
      body: "NLP algorithms are like different types of storytellers. BlazingText in Word2Vec mode is a linguist who listens to thousands of books and maps every word to a point on a map — words used in similar contexts land near each other (king is near queen, Paris is near France). BlazingText in Text Classification mode is a librarian who reads the title and first paragraph of a book and categorizes it instantly into genre. DeepAR is a historian who studies thousands of past time-series (sales curves, stock prices) and uses those patterns to forecast what comes next — it gets smarter with more historical series. Seq2Seq is a professional translator — it reads a whole sentence in one language and generates the equivalent in another.",
      breakdown: [
        { concept: "BlazingText Word2Vec", maps_to: "Linguist mapping words by context — word embeddings" },
        { concept: "BlazingText Text Classification", maps_to: "Librarian categorizing by content — fastText classifier" },
        { concept: "DeepAR", maps_to: "Historian forecasting from many past series" },
        { concept: "Seq2Seq", maps_to: "Professional translator — sequence-to-sequence generation" },
      ],
    },
    objectives: [
      "Know BlazingText's two modes and when to use each",
      "Understand DeepAR's multi-series forecasting advantage",
      "Know when Seq2Seq applies (translation, summarization)",
      "Understand NTM vs. LDA for topic modeling",
    ],
    topics: [
      {
        name: "SageMaker BlazingText",
        content:
          "Two distinct modes: Word2Vec (unsupervised) — trains word embeddings using Skip-gram or CBOW; embeddings capture semantic similarity. Text Classification (supervised) — implements fastText for multi-class/multi-label sentence classification; extremely fast, supports GPU/CPU, scales to billions of words. Input format: one sentence per line for classification. Choose Text Classification when you have labeled training data and need fast classification; choose Word2Vec when you need semantic embeddings for downstream tasks.",
      },
      {
        name: "SageMaker DeepAR",
        content:
          "DeepAR trains a single RNN model across many related time series simultaneously — the key differentiator over classical methods (ARIMA, ETS) which train one model per series. Training on thousands of related series (e.g., sales across all products) lets the model learn global demand patterns. Produces probabilistic forecasts (prediction intervals), not just point estimates. Input: JSON Lines with `start` timestamp and `target` array. Use DeepAR when you have many related time series with similar dynamics (retail demand, server metrics, IoT sensors).",
      },
      {
        name: "NTM vs. LDA for Topic Modeling",
        content:
          "Both discover latent topics in document collections. LDA (Latent Dirichlet Allocation) is a classical probabilistic model — fast, interpretable, good for smaller corpora. NTM (Neural Topic Model) uses a neural network encoder — typically produces better topic coherence on large corpora but is less interpretable. Neither requires labels. Use case: organize a large document collection by theme before building a search or recommendation system. Input: term-frequency vectors (Bag-of-Words). The exam distinguishes these from BlazingText — NTM/LDA discover topics; BlazingText classifies documents.",
      },
    ],
    questions: [
      {
        id: "d7q1",
        question:
          "An e-commerce company wants to automatically classify customer support tickets into 12 categories (refund, shipping, technical, etc.) based on the ticket text. They have 500,000 labeled examples. Which SageMaker algorithm is MOST appropriate?",
        options: [
          "BlazingText in Word2Vec mode",
          "BlazingText in Text Classification (supervised) mode",
          "Neural Topic Model (NTM)",
          "Latent Dirichlet Allocation (LDA)",
        ],
        correct: 1,
        explanation:
          "BlazingText Text Classification (supervised) mode implements fastText for multi-class classification — it's purpose-built for this task with labeled data. Word2Vec mode is unsupervised (produces embeddings, not classifications). NTM and LDA are unsupervised topic discovery algorithms — they don't use labels and don't output class predictions.",
      },
      {
        id: "d7q2",
        question:
          "A retail company has 10,000 product SKUs with 3 years of daily sales history. They want to generate 30-day demand forecasts for all SKUs simultaneously, with prediction intervals for safety stock planning. Which SageMaker algorithm is MOST appropriate?",
        options: [
          "SageMaker Linear Learner with time features",
          "SageMaker DeepAR",
          "SageMaker XGBoost with lag features",
          "SageMaker Random Cut Forest",
        ],
        correct: 1,
        explanation:
          "DeepAR is designed exactly for this: training a single model across thousands of related time series, producing probabilistic forecasts with prediction intervals (P10, P50, P90). This is far more scalable than fitting individual models per SKU. XGBoost with lag features can work but doesn't produce native prediction intervals and doesn't share learning across series. Linear Learner assumes linear trends. Random Cut Forest is for anomaly detection, not forecasting.",
      },
      {
        id: "d7q3",
        question:
          "A research team has a collection of 500,000 scientific papers and wants to automatically discover the underlying research themes without any labeled data. Which approach is MOST appropriate?",
        options: [
          "BlazingText Text Classification",
          "SageMaker Neural Topic Model (NTM) or LDA",
          "SageMaker Seq2Seq",
          "SageMaker Linear Learner",
        ],
        correct: 1,
        explanation:
          "Topic modeling (NTM or LDA) is the correct approach for unsupervised discovery of latent themes in a document corpus — no labels required. NTM is preferred for large corpora where topic coherence matters more than speed. BlazingText classification requires labeled training data. Seq2Seq is for translation or summarization. Linear Learner requires labeled targets.",
      },
    ],
  },

  {
    day: 8,
    title: "Built-in Algorithms: Clustering & Anomaly Detection",
    subtitle: "K-Means, PCA, Random Cut Forest, IP Insights, Factorization Machines",
    hours: 2,
    domain: "ML Model Development",
    domainColor: "#7C3AED",
    analogy: {
      title: "A hospital triage system",
      body: "Unsupervised algorithms are like a hospital triage system that has never seen a diagnosis textbook. K-Means is the triage nurse grouping patients by visible symptoms into clusters — she doesn't know what the disease is called, just that these patients look similar. PCA is the doctor who summarizes a patient's 50 test results into 3 key indicators that capture 90% of what matters — discarding redundant information. Random Cut Forest is the night watchman who has memorized 'normal hospital activity' so well that he instantly notices the one patient who arrived at 3am with unusual vital signs — the anomaly stands out because it doesn't fit the learned normal pattern. Factorization Machines is the matchmaking system that predicts which doctor a patient will respond best to, based on millions of past patient-doctor interaction records — even for rare combinations it hasn't seen before.",
      breakdown: [
        { concept: "K-Means", maps_to: "Triage nurse grouping by similarity — no labels needed" },
        { concept: "PCA", maps_to: "Doctor summarizing 50 tests into 3 key indicators" },
        { concept: "Random Cut Forest", maps_to: "Night watchman detecting unusual patterns" },
        { concept: "Factorization Machines", maps_to: "Matchmaking from sparse interaction history" },
      ],
    },
    objectives: [
      "Know the use case for each unsupervised algorithm",
      "Understand PCA as dimensionality reduction before training",
      "Know RCF's anomaly score semantics",
      "Understand Factorization Machines for sparse recommendation data",
    ],
    topics: [
      {
        name: "K-Means & PCA",
        content:
          "K-Means partitions data into k clusters by minimizing within-cluster variance. SageMaker's implementation uses a modified k-means++ initialization for better convergence. Requires normalized features (scale-sensitive). Choose k using the elbow method. PCA reduces dimensionality by projecting data onto principal components (directions of maximum variance). Use PCA before KNN, K-Means, or neural networks when features exceed hundreds — it removes noise and speeds up training. PCA outputs a `projection` model that can be applied to new data.",
      },
      {
        name: "Random Cut Forest (RCF)",
        content:
          "RCF is SageMaker's unsupervised anomaly detection algorithm. It builds an ensemble of random cut trees on the training data. At inference, each new data point is assigned an anomaly score — the average depth at which the point falls in the trees. Points that require fewer cuts (shallower) to isolate are anomalous. Higher anomaly score = more anomalous. Threshold is user-defined (typically mean + 3 standard deviations of scores on normal data). Use cases: server metric anomalies, fraud signals, sensor faults.",
      },
      {
        name: "Factorization Machines",
        content:
          "FM models pairwise feature interactions efficiently — crucial for sparse matrices. A user-item interaction matrix for 10M users × 1M products is ~99.99% sparse. FM decomposes interactions into low-dimensional latent vectors, enabling predictions even for unseen (user, item) pairs. SageMaker FM supports both regression and binary classification. Input must be in sparse recordIO-protobuf format. FM is the standard algorithm for collaborative filtering at scale in SageMaker.",
      },
    ],
    questions: [
      {
        id: "d8q1",
        question:
          "A security team wants to detect unusual API call patterns in AWS CloudTrail logs without any labeled examples of attacks. Which SageMaker algorithm is MOST appropriate?",
        options: [
          "SageMaker XGBoost with binary classification",
          "SageMaker Random Cut Forest",
          "SageMaker K-Means clustering",
          "SageMaker Linear Learner",
        ],
        correct: 1,
        explanation:
          "RCF is purpose-built for unsupervised anomaly detection — no labeled examples required. It learns the normal distribution of API call patterns and scores deviations. XGBoost and Linear Learner require labeled training data (attack/normal). K-Means clusters data into groups but doesn't produce anomaly scores or identify outliers directly. RCF is the canonical SageMaker answer for 'detect anomalies without labels'.",
      },
      {
        id: "d8q2",
        question:
          "A machine learning engineer is preparing a dataset with 800 features for training a neural network. Many features are highly correlated. Training is very slow. Which SageMaker algorithm should they apply BEFORE training to reduce dimensions while preserving 95% of variance?",
        options: [
          "K-Means",
          "PCA",
          "Random Cut Forest",
          "BlazingText Word2Vec",
        ],
        correct: 1,
        explanation:
          "PCA is the standard dimensionality reduction technique. By retaining components that explain 95% of variance, you can often reduce 800 features to 50–100 components — dramatically cutting training time while preserving most predictive signal. K-Means clusters rows, not reduces columns. RCF detects anomalies. BlazingText is for text, not tabular feature reduction.",
      },
      {
        id: "d8q3",
        question:
          "An e-commerce company is building a product recommendation engine for 5 million users and 2 million products. The user-product interaction matrix is 99.9% sparse. Which SageMaker algorithm handles this sparsity most effectively?",
        options: [
          "SageMaker KNN",
          "SageMaker Factorization Machines",
          "SageMaker XGBoost",
          "SageMaker Linear Learner",
        ],
        correct: 1,
        explanation:
          "Factorization Machines are specifically designed for sparse matrices like user-item interaction data. They decompose feature interactions into latent vectors, enabling generalization to unseen (user, product) pairs — critical when 99.9% of combinations haven't been observed. KNN on a 5M×2M matrix is computationally infeasible. XGBoost and Linear Learner don't efficiently model pairwise interaction terms in extremely sparse settings.",
      },
    ],
  },

  {
    day: 9,
    title: "Training Infrastructure & Optimization",
    subtitle: "Training Jobs, Spot Training, Input Modes, SageMaker Experiments",
    hours: 2,
    domain: "ML Model Development",
    domainColor: "#7C3AED",
    analogy: {
      title: "Running a research lab on a budget",
      body: "A SageMaker training job is like renting a fully equipped research lab — AWS delivers the exact equipment (instance type), materials (data from S3), and protocol (your training script) on demand. File mode is like ordering all your lab supplies upfront before the experiment starts — you wait for delivery, but then you have everything on hand. FastFile mode is like having a just-in-time supply chain — materials arrive exactly when the experiment needs them, so you can start immediately. Managed Spot Training is like booking a last-minute conference room at a discount — you get the same room at 70% off, but you might get bumped if someone with a full-price booking needs it; checkpointing is your lab notebook so you can resume exactly where you left off.",
      breakdown: [
        { concept: "File mode", maps_to: "Order all supplies before starting — wait, then work" },
        { concept: "FastFile mode", maps_to: "Just-in-time supply chain — start immediately" },
        { concept: "Managed Spot Training", maps_to: "Last-minute discounted room — same quality, 70% off" },
        { concept: "Checkpointing", maps_to: "Lab notebook — resume from exactly where you stopped" },
      ],
    },
    objectives: [
      "Configure SageMaker training jobs with the right instance types",
      "Choose the right input mode: File vs. Pipe vs. FastFile",
      "Implement Spot Training with checkpointing for cost savings",
      "Use SageMaker Experiments to track and compare runs",
    ],
    topics: [
      {
        name: "SageMaker Training Job Input Modes",
        content:
          "File mode: downloads all S3 data to instance storage before training starts — simple but adds startup latency for large datasets. Pipe mode: streams data from S3 as training progresses using Unix named pipes — lower startup latency but supports only sequential access. FastFile mode (recommended): mounts S3 directly via FUSE, providing POSIX-compliant access with near-S3 throughput and random access — best balance of startup time and access flexibility. For large datasets (>100 GB), use FastFile or Pipe mode to avoid waiting for full download.",
      },
      {
        name: "Managed Spot Training",
        content:
          "Spot instances offer up to 90% cost savings over on-demand but can be interrupted. SageMaker Managed Spot Training handles interruptions automatically: when a spot instance is reclaimed, SageMaker waits for a new spot instance and resumes training from the last checkpoint. You configure `use_spot_instances=True` and a `max_wait` time. Checkpoints must be saved to a local path that SageMaker syncs to S3 automatically. Best for jobs that take >10 minutes — the overhead of checkpointing is negligible.",
      },
      {
        name: "SageMaker Experiments",
        content:
          "Experiments provides automatic tracking of training runs: hyperparameters, metrics (captured from training logs), input datasets, and output artifacts are automatically logged per run. Runs are organized into Experiments → Trials → Trial Components. You can compare runs side-by-side in SageMaker Studio to identify which hyperparameter combination produced the best model. Experiments integrates with SageMaker Pipelines — each pipeline execution creates a trial automatically. No code changes required for built-in algorithms.",
      },
    ],
    questions: [
      {
        id: "d9q1",
        question:
          "A training job processes a 500 GB dataset stored in S3. The team wants to start training with minimal startup delay and needs random access to data samples for shuffling during training. Which input mode is MOST appropriate?",
        options: [
          "File mode",
          "Pipe mode",
          "FastFile mode",
          "Direct mode",
        ],
        correct: 2,
        explanation:
          "FastFile mode mounts S3 directly with POSIX semantics, supporting random access and immediate start without downloading all 500 GB first. File mode would require downloading all 500 GB before training starts — significant delay. Pipe mode supports only sequential access via named pipes — random shuffling breaks it. 'Direct mode' is not a SageMaker input mode.",
      },
      {
        id: "d9q2",
        question:
          "A deep learning training job takes 8 hours on an ml.p3.2xlarge on-demand instance ($3.06/hr). An ML engineer wants to reduce cost using Spot instances. The job supports checkpointing every 30 minutes. What is the PRIMARY risk and how does SageMaker address it?",
        options: [
          "Spot instances are slower; SageMaker compensates by using more instances",
          "Spot instances can be interrupted; SageMaker resumes from the last checkpoint on a new Spot instance automatically",
          "Spot instances don't support GPU; SageMaker falls back to CPU",
          "Spot instances expire after 2 hours; SageMaker splits jobs into 2-hour segments",
        ],
        correct: 1,
        explanation:
          "The primary risk of Spot instances is interruption when AWS reclaims capacity. SageMaker Managed Spot Training handles this transparently: when interrupted, it waits for a new Spot instance and resumes training from the last S3 checkpoint automatically — no manual intervention needed. With 30-minute checkpoints, at most 30 minutes of work is lost per interruption. At ~$0.92/hr for Spot vs. $3.06/hr on-demand, this saves ~70% with minimal risk.",
      },
      {
        id: "d9q3",
        question:
          "A data scientist runs 50 training experiments with different hyperparameter combinations. She needs to compare validation AUC across all runs and identify the top 5 configurations for further tuning. Which SageMaker feature provides this capability natively?",
        options: [
          "SageMaker Debugger",
          "SageMaker Experiments",
          "SageMaker Model Monitor",
          "AWS CloudTrail",
        ],
        correct: 1,
        explanation:
          "SageMaker Experiments automatically captures hyperparameters, training metrics (including validation AUC from training logs), and artifacts for every run. In SageMaker Studio, you can visualize and sort all 50 runs by any metric in a comparison table. Debugger monitors internal training tensors for debugging issues, not for cross-run comparison. Model Monitor monitors deployed endpoints. CloudTrail logs API calls.",
      },
    ],
  },

  {
    day: 10,
    title: "Distributed Training & Hyperparameter Tuning",
    subtitle: "Data Parallelism, Model Parallelism, SageMaker AMT",
    hours: 2.5,
    domain: "ML Model Development",
    domainColor: "#7C3AED",
    analogy: {
      title: "A large construction project",
      body: "Training a massive neural network is like constructing a skyscraper. Data parallelism is like having 8 identical construction crews — each crew builds a different floor using the same blueprint simultaneously, then they meet daily to synchronize their progress (gradient averaging). The building goes up 8x faster. Model parallelism is needed when the blueprint itself is too large for any single crew's workspace — you split the blueprint across crews, each responsible for different sections of the same floor. Hyperparameter tuning is the project manager running a series of small pilot tests — trying 3-story test buildings with different materials to find the optimal design before committing to the full 100-story build.",
      breakdown: [
        { concept: "Data parallelism", maps_to: "8 crews building different floors with the same blueprint" },
        { concept: "Model parallelism", maps_to: "Splitting the blueprint when it's too large for one workspace" },
        { concept: "Gradient averaging", maps_to: "Daily sync meeting — crews align progress" },
        { concept: "HPO with Bayesian", maps_to: "Pilot tests guided by what worked before" },
      ],
    },
    objectives: [
      "Know when to use data parallelism vs. model parallelism",
      "Understand Bayesian optimization vs. Random Search vs. Hyperband",
      "Configure SageMaker AMT objective metrics and parameter ranges",
      "Know early stopping modes in AMT",
    ],
    topics: [
      {
        name: "Data Parallelism vs. Model Parallelism",
        content:
          "Data parallelism: replicate the entire model on each GPU, split the data batch across GPUs, compute gradients independently, then average (AllReduce). Use when the model fits in a single GPU but you want to train faster. SageMaker Data Parallel (SMDDP) library is optimized for AWS network topology. Model parallelism: partition model layers across GPUs. Use when the model is too large to fit in a single GPU's memory (e.g., 70B parameter LLMs). SageMaker Model Parallel (SMP) library handles layer splitting, pipeline scheduling, and gradient synchronization automatically.",
      },
      {
        name: "SageMaker Automatic Model Tuning (AMT)",
        content:
          "AMT runs a series of training jobs with different hyperparameter configurations and identifies the best set. Three strategies: Random Search — samples randomly from ranges (good baseline, embarrassingly parallel); Bayesian Optimization — builds a probabilistic surrogate model of the objective function, selects next trial based on expected improvement (most sample-efficient for moderate budgets); Hyperband — trains multiple configurations, aggressively early-stops underperformers, concentrates resources on promising ones (best for large budgets with long jobs). Key: define `HyperParameterTuningJobConfig` with `objective_metric_name` from training logs.",
      },
      {
        name: "AMT Early Stopping",
        content:
          "AMT supports two early stopping modes: `Off` (no stopping), and `Auto` (for Bayesian strategy — stops individual training jobs if intermediate metrics show they're unlikely to beat the current best). This saves compute by not running clearly poor configurations to completion. Different from Hyperband's built-in aggressive early stopping. Best practice: use `Auto` early stopping with Bayesian optimization on expensive training jobs where each run takes >30 minutes.",
      },
    ],
    questions: [
      {
        id: "d10q1",
        question:
          "A team trains a 7-billion parameter language model. The model requires 28 GB of GPU memory in FP16. They are using ml.p3.8xlarge instances (4x V100, 16 GB each = 64 GB total). Which training strategy should they use?",
        options: [
          "Data parallelism — replicate the model on all 4 GPUs",
          "Model parallelism — partition the model layers across the 4 GPUs",
          "Single GPU training with gradient checkpointing only",
          "CPU-based training with Amazon EC2 C5 instances",
        ],
        correct: 1,
        explanation:
          "At 28 GB, the model doesn't fit on a single V100 (16 GB). Model parallelism splits the layers across GPUs — SageMaker SMP can distribute a 28 GB model across 2+ GPUs seamlessly. Data parallelism requires the full model on each GPU — impossible here. Single-GPU gradient checkpointing reduces activation memory but not parameter memory (still 28 GB of weights). CPU training is impractically slow for LLMs.",
      },
      {
        id: "d10q2",
        question:
          "An ML engineer is tuning 6 hyperparameters for an XGBoost model. Each training job takes 45 minutes. They have a budget of 40 training jobs. Which AMT strategy will find the best configuration most efficiently?",
        options: [
          "Grid search",
          "Random search",
          "Bayesian optimization",
          "Manual search",
        ],
        correct: 2,
        explanation:
          "Bayesian optimization is the most sample-efficient strategy for a fixed budget of 40 jobs with expensive (45-min) evaluations. It builds a surrogate model of the objective function and selects the most promising configurations to evaluate next, learning from each result. Grid search is impractical for 6 continuous parameters. Random search is a valid baseline but doesn't learn from previous results. With only 40 jobs and expensive evaluations, Bayesian's guided search consistently outperforms random.",
      },
      {
        id: "d10q3",
        question:
          "A SageMaker AMT job is configured with Bayesian optimization. Some training jobs are clearly underperforming after the first few epochs. What configuration minimizes wasted compute?",
        options: [
          "Set MaxParallelTrainingJobs to 1",
          "Enable early stopping mode = 'Auto'",
          "Use Random Search instead of Bayesian",
          "Reduce the hyperparameter search space",
        ],
        correct: 1,
        explanation:
          "Setting early stopping mode to `Auto` enables AMT to automatically stop individual training jobs whose intermediate metrics indicate they're unlikely to improve on the current best result — avoiding paying for full runs of clearly poor configurations. This is AMT-level early stopping (stops whole jobs), not epoch-level early stopping within a job. MaxParallelTrainingJobs=1 slows down the search but doesn't stop bad jobs. Reducing search space is useful but doesn't address wasted compute on running bad jobs to completion.",
      },
    ],
  },

  {
    day: 11,
    title: "Model Evaluation & Bias Detection",
    subtitle: "Metrics, Overfitting, Cross-Validation, SageMaker Clarify",
    hours: 2,
    domain: "ML Model Development",
    domainColor: "#7C3AED",
    analogy: {
      title: "Grading a student's performance",
      body: "Evaluating an ML model is like evaluating a student. Accuracy is the overall grade — easy to understand but hides important details. Precision is 'of all the answers the student claimed were correct, what fraction actually were?' — a student who only answers the easiest questions gets high precision but answers nothing hard. Recall is 'of all the actually correct answers, what fraction did the student find?' — a student who guesses 'correct' for everything gets 100% recall but useless precision. The F1 score is the class rank that balances both. Overfitting is the student who memorized the practice exam word-for-word but fails the actual test. Cross-validation is testing the student on different sections of the curriculum, not just one — ensuring they truly understand the material.",
      breakdown: [
        { concept: "Accuracy", maps_to: "Overall grade — easy but misleading for imbalanced classes" },
        { concept: "Precision", maps_to: "Only answering questions you're sure about" },
        { concept: "Recall", maps_to: "Never missing a correct answer (even if wrong sometimes)" },
        { concept: "Overfitting", maps_to: "Memorized the practice exam, fails the real test" },
        { concept: "Cross-validation", maps_to: "Testing on multiple curriculum sections" },
      ],
    },
    objectives: [
      "Choose the right evaluation metric for classification, regression, and ranking",
      "Diagnose overfitting vs. underfitting from train/val curves",
      "Understand SageMaker Clarify's bias metrics",
      "Apply k-fold cross-validation correctly",
    ],
    topics: [
      {
        name: "Classification Metrics",
        content:
          "Accuracy: correct predictions / total — misleading for imbalanced data. Precision: TP/(TP+FP) — optimize when false positives are costly (spam filter). Recall: TP/(TP+FN) — optimize when false negatives are costly (cancer screening). F1: harmonic mean of precision and recall — balanced. AUC-ROC: area under the ROC curve — threshold-independent, measures ranking ability; 0.5 = random, 1.0 = perfect. AUC-PR: more informative than AUC-ROC for highly imbalanced classes. Confusion matrix: foundation for all classification metrics.",
      },
      {
        name: "Regression & Ranking Metrics",
        content:
          "RMSE: root mean squared error — penalizes large errors heavily; sensitive to outliers. MAE: mean absolute error — robust to outliers; use when large errors are not disproportionately worse. R²: fraction of variance explained — 1.0 = perfect, 0 = baseline (predict mean). MAPE: mean absolute percentage error — intuitive percentage; undefined when actual = 0. For ranking/recommendations: NDCG (Normalized Discounted Cumulative Gain) measures ranking quality weighted by position; MAP (Mean Average Precision) measures precision at each relevant item rank.",
      },
      {
        name: "SageMaker Clarify Bias Metrics",
        content:
          "Clarify measures pre-training and post-training bias. Pre-training metrics on data distribution: Class Imbalance (CI) — ratio of positive to negative labels; Difference in Positive Proportions of Labels (DPL) — whether label rates differ across demographic groups. Post-training metrics on model predictions: Disparate Impact (DI) — ratio of positive prediction rates across groups; Equal Opportunity Difference — difference in recall between groups. Clarify generates a bias report and integrates as a ClarifyCheckStep in SageMaker Pipelines for automated bias gates.",
      },
    ],
    questions: [
      {
        id: "d11q1",
        question:
          "A medical imaging model detects tumors. Missing an actual tumor (false negative) is life-threatening; a false alarm (false positive) causes an unnecessary follow-up scan. Which primary metric should guide model selection?",
        options: [
          "Accuracy",
          "Recall (Sensitivity)",
          "Precision",
          "RMSE",
        ],
        correct: 1,
        explanation:
          "Recall (sensitivity) = TP/(TP+FN) directly measures the model's ability to catch all actual tumors — minimizing false negatives. In medical screening, missing a real tumor is far more costly than a false alarm, so recall is the primary metric. Accuracy is misleading on imbalanced data (most scans are normal). Precision is important secondarily. RMSE is for regression, not classification.",
      },
      {
        id: "d11q2",
        question:
          "A binary classifier achieves AUC-ROC = 0.91 on a dataset where 95% of samples are class 0. The business reports the model performs poorly on class 1. What additional metric should be evaluated?",
        options: [
          "Accuracy",
          "AUC-PR (Area Under Precision-Recall Curve)",
          "RMSE",
          "R-squared",
        ],
        correct: 1,
        explanation:
          "AUC-ROC can be misleadingly high on imbalanced datasets because the ROC curve incorporates the large number of true negatives in the denominator (specificity). AUC-PR focuses exclusively on the positive class — precision and recall — making it far more informative for imbalanced classification. A high AUC-ROC but poor AUC-PR reveals that the model is not actually performing well on the minority class. RMSE and R² are regression metrics.",
      },
      {
        id: "d11q3",
        question:
          "A financial company must demonstrate their loan approval model treats all applicants equally regardless of gender. They use SageMaker Clarify. Which metric measures whether the model produces positive predictions at different rates for male vs. female applicants?",
        options: [
          "Class Imbalance (CI)",
          "Disparate Impact (DI)",
          "RMSE by group",
          "Feature Importance",
        ],
        correct: 1,
        explanation:
          "Disparate Impact = (positive prediction rate for group A) / (positive prediction rate for group B). A value of 1.0 indicates equal rates; values significantly below 1.0 indicate the model approves one group at a lower rate. This is a post-training metric measuring model behavior across demographic groups. Class Imbalance measures label distribution in the training data (pre-training). RMSE and Feature Importance don't measure demographic fairness.",
      },
    ],
  },

  {
    day: 12,
    title: "SageMaker Inference: Core Patterns",
    subtitle: "Real-Time Endpoints, Batch Transform, Serverless, Async Inference",
    hours: 2,
    domain: "Deployment and Orchestration",
    domainColor: "#059669",
    analogy: {
      title: "Different types of restaurants",
      body: "Serving ML predictions is like running a restaurant. Real-Time Inference is a sit-down restaurant — a server is always standing by (the endpoint is always running), you order and food arrives in minutes (milliseconds). Batch Transform is a catering company — they prepare 10,000 meals overnight for an event; no live service, but maximum efficiency for bulk orders. Serverless Inference is a food truck that only shows up when customers arrive — fast to set up, zero cost when idle, but there's a wait while the truck parks (cold start). Async Inference is a fine dining reservation system — you place your order hours in advance, they prepare an elaborate multi-course meal (heavy computation), and notify you when it's ready.",
      breakdown: [
        { concept: "Real-Time Inference", maps_to: "Sit-down restaurant — always ready, instant service" },
        { concept: "Batch Transform", maps_to: "Catering company — bulk preparation, no live service" },
        { concept: "Serverless Inference", maps_to: "Food truck — shows up on demand, cold start wait" },
        { concept: "Async Inference", maps_to: "Fine dining reservation — long prep, notify when ready" },
      ],
    },
    objectives: [
      "Match each inference pattern to the right use case",
      "Configure auto-scaling for real-time endpoints",
      "Know Batch Transform's input/output format requirements",
      "Understand Serverless cold start implications",
    ],
    topics: [
      {
        name: "Real-Time Inference & Auto Scaling",
        content:
          "Real-Time endpoints provide a persistent HTTPS endpoint. Instances run continuously (billed always-on). Supports Application Auto Scaling with three policies: Target Tracking (scale on InvocationsPerInstance or CPUUtilization), Step Scaling (scale by fixed amounts at thresholds), and Scheduled Scaling (pre-scale for known traffic patterns). Production Variants allow A/B testing by routing traffic percentages to different model versions. Data Capture records request/response pairs to S3 for monitoring. Best for: <100ms latency requirements, sustained traffic, customer-facing APIs.",
      },
      {
        name: "Batch Transform & Async Inference",
        content:
          "Batch Transform: spins up instances, runs inference on all records in an S3 dataset, writes outputs to S3, terminates — no running cost between jobs. Use for: nightly scoring, large dataset inference, offline enrichment. Input strategies: `MultiRecord` (multiple records per request) and `SingleRecord`. Async Inference: accepts individual large requests (up to 1 GB payload), queues them, processes asynchronously, and notifies via SNS when complete. Use for: large document/image processing, inference >60 seconds, variable workloads with long processing times.",
      },
      {
        name: "Serverless Inference",
        content:
          "Serverless endpoints provision compute on demand — you pay only per invocation (compute time + memory). Maximum memory: 6 GB. No instances to manage. Limitations: cold starts can add 1–10 seconds of latency on the first request after idle periods; not suitable for <100ms SLA. Best for: development/testing, sporadic low-throughput production traffic, ML models with infrequent bursts. Cost-effective when traffic is unpredictable and invocations are < a few hundred per minute.",
      },
    ],
    questions: [
      {
        id: "d12q1",
        question:
          "A company scores 50 million customer records nightly for a churn prediction campaign. Results are needed by 6am to feed a morning email campaign. There is no real-time latency requirement. Which inference option minimizes cost?",
        options: [
          "Real-time endpoint running 24/7",
          "SageMaker Batch Transform",
          "SageMaker Async Inference",
          "SageMaker Serverless Inference",
        ],
        correct: 1,
        explanation:
          "Batch Transform is purpose-built for offline bulk scoring. It spins up instances, scores all 50M records, writes outputs to S3, and terminates — you only pay for the hours the job runs (~2–4 hours overnight). A real-time endpoint would run 24/7 and cost money during the other 20 hours it's idle. Async Inference handles individual large requests, not bulk batch jobs over S3 datasets. Serverless would cold-start for each record — impractical and slow for 50M records.",
      },
      {
        id: "d12q2",
        question:
          "A real-time product recommendation endpoint handles 1,000 requests/second during business hours (8am–8pm) and near-zero traffic overnight. CloudWatch shows InvocationsPerInstance averages 2,000 during peak. The team wants to minimize cost without service degradation. Which auto-scaling approach is BEST?",
        options: [
          "Target tracking scaling on InvocationsPerInstance = 1000",
          "Scheduled scale-down at 8pm + target tracking for daytime",
          "Fixed instance count sized for peak load",
          "Serverless Inference for all traffic",
        ],
        correct: 1,
        explanation:
          "Combining scheduled scaling (scale down to minimum at 8pm, scale up before 8am) with target tracking (handle unexpected daytime spikes) provides both predictable cost savings and dynamic responsiveness. Scheduled scaling alone can't handle unexpected traffic spikes. A fixed peak-sized fleet wastes ~70% of compute overnight. Serverless is not suitable for sustained 1,000 RPS with <100ms latency requirements due to cold starts.",
      },
      {
        id: "d12q3",
        question:
          "A legal tech company needs to run a large language model to analyze 500-page legal documents. Processing each document takes 4–8 minutes. Documents are submitted sporadically throughout the day. Which inference option is MOST appropriate?",
        options: [
          "Real-time inference endpoint",
          "SageMaker Async Inference",
          "SageMaker Serverless Inference",
          "SageMaker Batch Transform",
        ],
        correct: 1,
        explanation:
          "Async Inference is designed for long-running inference requests (>60 seconds) with large payloads (up to 1 GB). It accepts the document, queues the job, and sends an SNS notification when the 4–8 minute analysis completes. Real-time endpoints have a 60-second timeout. Serverless has a similar timeout constraint and can't handle 500-page documents efficiently. Batch Transform requires all documents to be uploaded to S3 in advance as a batch — not suitable for ad-hoc individual document submissions.",
      },
    ],
  },

  {
    day: 13,
    title: "Advanced Inference & Model Optimization",
    subtitle: "Multi-Model Endpoints, SageMaker Neo, Elastic Inference, Inference Pipelines",
    hours: 2,
    domain: "Deployment and Orchestration",
    domainColor: "#059669",
    analogy: {
      title: "A shared office building",
      body: "Multi-Model Endpoints are like a shared co-working space — instead of each company (model) renting an entire office building (dedicated endpoint), dozens of companies share the same building and hot-desking system. When a company needs to meet (inference request), they get a desk (GPU memory allocation); if they haven't been in for a while, their desk is freed for someone else (model eviction). SageMaker Neo is like a high-performance car tune-up — the same car (model), optimized for the specific road conditions (target hardware), runs 2x faster with the same engine. Elastic Inference is like renting just the turbocharger without buying a sports car — you add GPU acceleration to a CPU instance without committing to a full GPU instance.",
      breakdown: [
        { concept: "Multi-Model Endpoints", maps_to: "Co-working space — many tenants share one building" },
        { concept: "Model eviction (MME)", maps_to: "Hot-desking — unused desks freed for newcomers" },
        { concept: "SageMaker Neo", maps_to: "Car tune-up for specific road conditions" },
        { concept: "Elastic Inference", maps_to: "Renting just the turbocharger" },
      ],
    },
    objectives: [
      "Understand Multi-Model Endpoints (MME) and model eviction",
      "Know SageMaker Neo's compilation targets and latency benefits",
      "Understand Inference Pipelines for chained preprocessing + inference",
      "Know when to use Multi-Container Endpoints vs. MME",
    ],
    topics: [
      {
        name: "Multi-Model Endpoints (MME)",
        content:
          "MME hosts thousands of models behind a single endpoint and fleet. Models are loaded into memory on first invocation and evicted (least-recently-used) when memory is full. All models must use the same framework/container. You pass a `TargetModel` parameter in each inference request to route to the right model. Ideal for: multi-tenant SaaS (one model per customer), A/B testing many variants, cost reduction when individual models receive infrequent traffic. Savings: one endpoint at ~$0.10/hr vs. 1,000 endpoints at $100/hr.",
      },
      {
        name: "SageMaker Neo",
        content:
          "Neo compiles trained models for a specific target hardware platform (x86 CPU, ARM, NVIDIA GPU, AWS Inferentia). Compilation applies graph optimizations, operator fusion, and quantization to reduce inference latency by 2–10x and memory footprint. Supports TensorFlow, PyTorch, MXNet, XGBoost, and ONNX. After compilation, the optimized model is deployed using the Neo-DLR runtime on the target device. Key use case: edge deployment on IoT devices or cost-optimized cloud inference.",
      },
      {
        name: "SageMaker Inference Pipelines",
        content:
          "Inference Pipelines chain 2–15 containers in sequence behind a single endpoint. Each container processes the request and passes output to the next: e.g., [preprocessing (Scikit-learn) → model inference (XGBoost) → postprocessing (custom)]. Single HTTP call, multiple processing steps. All containers run on the same instance — low inter-step latency. Use when your inference requires the same preprocessing that was applied during training (avoids skew) and you want to encapsulate the full inference logic in one endpoint.",
      },
    ],
    questions: [
      {
        id: "d13q1",
        question:
          "A SaaS company has 2,000 enterprise customers, each with a separately trained churn model. Each model receives ~10 requests/hour. Hosting 2,000 individual endpoints would cost $200+/hour. What is the MOST cost-effective SageMaker deployment?",
        options: [
          "One endpoint per customer (2,000 endpoints)",
          "SageMaker Multi-Model Endpoints hosting all 2,000 models",
          "One endpoint with a large ensemble model for all customers",
          "SageMaker Serverless Inference for each customer",
        ],
        correct: 1,
        explanation:
          "MME is purpose-built for this multi-tenant pattern: 2,000 models share a single endpoint and fleet. Models are loaded on-demand and evicted when not in use. At ~10 requests/hour per model, most models can be evicted and loaded as needed without SLA impact. This reduces from 2,000 × endpoint cost to a single endpoint — typically >99% cost reduction. Serverless inference for 2,000 endpoints still means 2,000 separate endpoints (less saving). One ensemble model ignores the per-customer personalization requirement.",
      },
      {
        id: "d13q2",
        question:
          "A computer vision model needs to be deployed on AWS Inferentia chips (inf1 instance) to minimize inference cost per prediction. The model was trained in PyTorch on a GPU. What must be done before deployment?",
        options: [
          "Retrain the model from scratch using an inf1 instance",
          "Compile the model with SageMaker Neo targeting AWS Inferentia",
          "Convert the model weights to FP16 manually",
          "Deploy directly — PyTorch models work on all instance types without modification",
        ],
        correct: 1,
        explanation:
          "AWS Inferentia requires models to be compiled with SageMaker Neo (or AWS Neuron SDK) to generate an optimized binary targeting the Inferentia hardware. The compilation step transforms the PyTorch graph into Inferentia-native operations. The compiled model is then deployed using the Neuron runtime. Retraining from scratch is unnecessary — Neo compiles the already-trained weights. PyTorch models do not run directly on Inferentia without compilation.",
      },
      {
        id: "d13q3",
        question:
          "A model endpoint requires three steps: (1) tokenize and normalize text input, (2) run BERT inference, (3) decode output logits to labels. Each step uses a different framework. Which SageMaker feature encapsulates all three steps behind a single HTTPS endpoint?",
        options: [
          "SageMaker Multi-Model Endpoints",
          "SageMaker Inference Pipelines",
          "SageMaker Async Inference",
          "SageMaker Batch Transform with chained jobs",
        ],
        correct: 1,
        explanation:
          "SageMaker Inference Pipelines chain multiple containers (preprocessing → model → postprocessing) behind a single endpoint — a single API call passes through all containers sequentially. Each container can use a different framework (scikit-learn for tokenization, PyTorch for BERT, custom Python for decoding). MME is for serving many independent models, not a sequential pipeline. Async Inference and Batch Transform are deployment modes, not pipeline architectures.",
      },
    ],
  },

  {
    day: 14,
    title: "MLOps Pipelines & Orchestration",
    subtitle: "SageMaker Pipelines, Step Functions, EventBridge, CodePipeline",
    hours: 2.5,
    domain: "Deployment and Orchestration",
    domainColor: "#059669",
    analogy: {
      title: "An automated car assembly line",
      body: "An MLOps pipeline is like a modern car assembly line. Each station (pipeline step) performs a specific task — stamping metal, painting, installing the engine — in a defined sequence. SageMaker Pipelines is the assembly line controller: it knows the exact sequence, feeds inputs from one station to the next, and stops the line if a quality check fails (ConditionStep). EventBridge is the shift manager who notices when new materials arrive (new S3 data) and automatically starts the assembly line without anyone having to push a button. CodePipeline is the factory's overall production management system that triggers a new run whenever engineers update the assembly blueprints (code changes in CodeCommit/GitHub). The SageMaker Model Registry is the quality certification shelf — approved cars (models) are tagged and ready for delivery (deployment); rejected ones stay in the queue.",
      breakdown: [
        { concept: "SageMaker Pipelines", maps_to: "Assembly line controller — sequences and coordinates steps" },
        { concept: "ConditionStep", maps_to: "Quality control checkpoint — stop line if threshold fails" },
        { concept: "EventBridge", maps_to: "Shift manager — triggers line when new materials arrive" },
        { concept: "Model Registry", maps_to: "Quality certification shelf — approved, ready for delivery" },
      ],
    },
    objectives: [
      "Build a SageMaker Pipeline with Processing, Training, Evaluation, and Condition steps",
      "Use ConditionStep for automated quality gates before model registration",
      "Trigger pipelines from S3 data arrival via EventBridge",
      "Understand CI/CD for ML with CodePipeline",
    ],
    topics: [
      {
        name: "SageMaker Pipelines",
        content:
          "SageMaker Pipelines is the native ML CI/CD orchestration service. Key step types: ProcessingStep (data transformation, evaluation), TrainingStep (model training), TuningStep (HPO), CreateModelStep (register model artifact), RegisterModelStep (add to Model Registry), ConditionStep (branch on metric threshold), TransformStep (batch transform), ClarifyCheckStep (bias/drift checks). Pipeline parameters make pipelines reusable across datasets and environments. Each execution automatically creates a trial in SageMaker Experiments for lineage.",
      },
      {
        name: "ConditionStep & Quality Gates",
        content:
          "ConditionStep evaluates a condition (e.g., model accuracy > 0.85) and branches the pipeline: if true, register the model; if false, stop or send an alert. Conditions compare property file outputs from a ProcessingStep (model evaluation metrics in JSON) against thresholds. This implements automated quality gates — preventing inferior models from reaching production without human review. Multiple conditions can be combined with AND/OR logic.",
      },
      {
        name: "Event-Driven Retraining",
        content:
          "AWS EventBridge can trigger SageMaker Pipelines when new data arrives in S3 (via S3 Event Notifications → EventBridge → SageMaker Pipeline execution). This implements event-driven retraining: as soon as a weekly data dump lands in S3, the pipeline automatically starts — no cron job or human trigger needed. Similarly, SageMaker Model Monitor can send CloudWatch alarms when drift is detected → EventBridge → trigger retraining pipeline. This is the fully automated MLOps loop.",
      },
    ],
    questions: [
      {
        id: "d14q1",
        question:
          "A SageMaker Pipeline trains a model and evaluates it. The team wants to automatically register the model in the Model Registry ONLY if validation F1 score > 0.80. Which pipeline step implements this logic?",
        options: [
          "ProcessingStep with a custom decision script",
          "ConditionStep comparing the evaluation metric to the threshold",
          "TrainingStep with an early stopping condition",
          "RegisterModelStep with a validation parameter",
        ],
        correct: 1,
        explanation:
          "ConditionStep is specifically designed for this branching logic in SageMaker Pipelines. It reads the F1 score from a JSON property file output by a ProcessingStep (model evaluation), compares it to 0.80, and routes the pipeline to RegisterModelStep (if true) or a failure step / notification (if false). ProcessingStep executes code but can't branch the pipeline flow. TrainingStep early stopping is within-training, not pipeline-level. RegisterModelStep doesn't contain conditional logic.",
      },
      {
        id: "d14q2",
        question:
          "A data science team wants to automatically retrain their demand forecasting model every time a new daily sales file is uploaded to a specific S3 prefix. Which architecture implements this with minimal operational overhead?",
        options: [
          "A daily cron job on an EC2 instance that polls S3 for new files",
          "S3 Event Notification → Amazon EventBridge → SageMaker Pipeline execution",
          "AWS Lambda polling S3 every 5 minutes and manually starting training jobs",
          "AWS Glue Workflow triggered by a Glue Trigger on a schedule",
        ],
        correct: 1,
        explanation:
          "S3 Event Notifications emit events when objects are created; EventBridge rules filter for the specific S3 prefix and trigger a SageMaker Pipeline execution automatically. This is fully serverless, event-driven, and requires no polling or cron infrastructure. EC2 cron polling is operational overhead and wastes compute. Lambda polling every 5 minutes introduces latency and manual training job management. Glue Workflows are for ETL orchestration, not ML training pipelines.",
      },
      {
        id: "d14q3",
        question:
          "An ML team wants to implement CI/CD for their ML model: when data scientists push updated training code to CodeCommit, a pipeline should automatically run preprocessing, train the model, evaluate it, and deploy to staging if quality passes. Which service orchestrates the OVERALL CI/CD workflow across these stages?",
        options: [
          "Amazon SageMaker Pipelines alone",
          "AWS CodePipeline triggering a SageMaker Pipeline",
          "AWS Step Functions",
          "Amazon EventBridge",
        ],
        correct: 1,
        explanation:
          "CodePipeline is the CI/CD orchestrator that triggers on code changes (CodeCommit push) and can invoke a SageMaker Pipeline as an action stage. SageMaker Pipelines handles the ML-specific steps (preprocessing, training, evaluation, deployment). Together they form the complete MLOps loop: code change → CodePipeline trigger → SageMaker Pipeline execution → automated deployment. SageMaker Pipelines alone doesn't monitor code repositories. Step Functions is general-purpose but lacks native SageMaker ML step types. EventBridge is event routing, not CI/CD orchestration.",
      },
    ],
  },

  {
    day: 15,
    title: "Model Registry, Versioning & Deployment Strategies",
    subtitle: "Model Registry, Blue/Green, Canary, A/B Testing, Production Variants",
    hours: 2,
    domain: "Deployment and Orchestration",
    domainColor: "#059669",
    analogy: {
      title: "Releasing a new software version to users",
      body: "Deploying an ML model is like releasing a new app version. The Model Registry is the App Store — approved builds (model versions) sit in a versioned catalog ready to ship, each with approval status, test results, and metadata. Blue/green deployment is like running two copies of your app simultaneously — the old blue version serves all live traffic while the new green version is fully tested in isolation; you flip the DNS switch instantly when ready, and can flip back if issues arise. Canary deployment is like a beta program — 5% of users get the new version first; if they don't complain, you gradually roll it out to everyone. A/B testing is a deliberate experiment — half the users get version A, half get version B, and you measure which performs better.",
      breakdown: [
        { concept: "Model Registry", maps_to: "App Store with versioned, approved builds" },
        { concept: "Blue/Green", maps_to: "Run two full copies, flip switch when ready" },
        { concept: "Canary", maps_to: "Beta program — 5% users, then gradual rollout" },
        { concept: "A/B Testing", maps_to: "Controlled experiment — measure which performs better" },
      ],
    },
    objectives: [
      "Use Model Registry for versioning and approval workflows",
      "Know SageMaker Production Variants for A/B testing",
      "Understand blue/green vs. canary vs. in-place deployment",
      "Configure traffic shifting for safe model rollouts",
    ],
    topics: [
      {
        name: "SageMaker Model Registry",
        content:
          "Model Registry organizes models into Model Groups (one per use case, e.g., 'churn-predictor'). Each trained model is registered as a Model Package Version with metadata: metrics (accuracy, F1), training data lineage, framework, and inference container. Approval status: PendingManualApproval, Approved, Rejected. Only Approved models can be deployed via automated pipelines. Integrates with CI/CD: a CodePipeline stage can wait for manual approval before deploying. Provides complete model lineage: trace any deployed model back to its training data and code.",
      },
      {
        name: "Production Variants & A/B Testing",
        content:
          "SageMaker endpoints support multiple Production Variants — each variant is a model version with a traffic weight (0–100%). A/B testing: deploy two variants with 50/50 traffic split, monitor metrics, then shift traffic to the winner via UpdateEndpointWeightsAndCapacities (no downtime). Canary rollout: start new variant at 5% traffic, monitor for errors/latency degradation, gradually increase to 100%. Shadow testing: send 100% traffic to the current model and 100% (copy) to the shadow model — compare predictions without affecting live users.",
      },
      {
        name: "Blue/Green Deployments",
        content:
          "SageMaker supports blue/green deployments via endpoint update strategies. The new (green) endpoint is fully provisioned and tested before any traffic is shifted. Traffic shift modes: AllAtOnce (immediate cutover), Canary (small initial percentage, then full), and Linear (gradually increase by fixed percentages). Auto-rollback: configure CloudWatch alarms (error rate, latency) to automatically roll back to blue if the green deployment degrades. Best practice for production: use Canary or Linear with auto-rollback enabled.",
      },
    ],
    questions: [
      {
        id: "d15q1",
        question:
          "A company's ML pipeline automatically trains and evaluates a model daily. The MLOps policy requires a human data scientist to review model metrics before any deployment to production. How should this be implemented in SageMaker?",
        options: [
          "Add a time.sleep(86400) step in the pipeline to wait for manual review",
          "Register the model in the Model Registry with PendingManualApproval status; deploy only when Approved",
          "Use a SageMaker ConditionStep that emails a data scientist",
          "Require retraining until model metrics are satisfactory",
        ],
        correct: 1,
        explanation:
          "The Model Registry's approval workflow is purpose-built for this: the pipeline registers the model with PendingManualApproval, sends a notification (SNS/email), and deployment steps are gated on Approved status. The data scientist reviews metrics in the Model Registry UI or via API and approves/rejects. Only Approved models trigger the deployment step. This is the standard human-in-the-loop MLOps gate. sleep() is a terrible anti-pattern. ConditionStep auto-evaluates metrics — it doesn't enable human approval.",
      },
      {
        id: "d15q2",
        question:
          "A new version of a recommendation model is ready. The team wants to serve it to 10% of users first, monitor click-through rates for 24 hours, then gradually increase to 100% only if CTR improves. Which deployment approach implements this?",
        options: [
          "Blue/green with AllAtOnce traffic shift",
          "Canary deployment with a Production Variant at 10% initial traffic weight",
          "In-place endpoint update replacing the model directly",
          "SageMaker Multi-Model Endpoint with two models",
        ],
        correct: 1,
        explanation:
          "Canary deployment with Production Variants implements exactly this: deploy the new model as a second variant at 10% traffic weight, monitor business metrics (CTR) for 24 hours, then shift traffic incrementally using UpdateEndpointWeightsAndCapacities. Blue/green AllAtOnce does a full cutover — no gradual rollout. In-place update replaces immediately with no testing window. MME is for multi-tenant hosting, not deployment rollout strategy.",
      },
      {
        id: "d15q3",
        question:
          "An endpoint update deploys a new model version. Shortly after, CloudWatch alarms fire showing a 5x increase in inference latency. What is the FASTEST recovery action?",
        options: [
          "Retrain the previous model version and redeploy",
          "Roll back to the previous Production Variant by shifting 100% traffic back",
          "Scale out the endpoint with more instances",
          "Re-run the SageMaker Pipeline to generate a new model",
        ],
        correct: 1,
        explanation:
          "With Production Variants, you can instantly shift 100% of traffic back to the previous (blue) variant via UpdateEndpointWeightsAndCapacities — near-instant rollback with zero downtime. The old variant instances are still running (in a blue/green deployment). Retraining or re-running the pipeline takes hours. Scaling out may reduce latency slightly but doesn't fix a model quality/bug issue. Rollback via traffic shift is the fastest recovery action.",
      },
    ],
  },

  {
    day: 16,
    title: "Model Monitoring & Drift Detection",
    subtitle: "SageMaker Model Monitor, Data Drift, Concept Drift, Retraining Triggers",
    hours: 2,
    domain: "Monitoring, Maintenance, and Security",
    domainColor: "#DC2626",
    analogy: {
      title: "A car's dashboard warning system",
      body: "Model monitoring is like a car's instrument cluster. You don't wait for the car to break down — sensors constantly check oil pressure, tire pressure, temperature, and fuel. SageMaker Model Monitor is the instrument cluster for your ML model: it checks incoming data (are features within expected ranges?), model outputs (is prediction confidence drifting?), and bias metrics (are certain demographic groups affected differently over time?). The baseline from training is like the manufacturer's specs — 'oil pressure should be 25-65 PSI'. When live readings deviate from specs (data drift), a dashboard warning light fires (CloudWatch alarm). The retraining pipeline is the mechanic that gets called automatically when warnings reach a critical level.",
      breakdown: [
        { concept: "Baseline statistics", maps_to: "Manufacturer's specs — what normal looks like" },
        { concept: "Data quality monitoring", maps_to: "Oil pressure sensor — checking input distributions" },
        { concept: "Model quality monitoring", maps_to: "Performance gauge — accuracy/AUC over time" },
        { concept: "CloudWatch alarm", maps_to: "Dashboard warning light — alert when threshold breached" },
      ],
    },
    objectives: [
      "Configure SageMaker Model Monitor with a baseline and schedule",
      "Distinguish data drift, concept drift, model drift, and bias drift",
      "Set up Data Capture on a real-time endpoint",
      "Trigger automatic retraining from monitoring alarms",
    ],
    topics: [
      {
        name: "SageMaker Model Monitor Setup",
        content:
          "Four monitor types: (1) Data Quality — checks if live input feature distributions match the training baseline (statistical tests: KS test for continuous, chi-squared for categorical); (2) Model Quality — checks if prediction accuracy/F1 drifts from baseline (requires ground truth labels piped back in); (3) Bias Drift — monitors Clarify fairness metrics over time; (4) Feature Attribution Drift — checks if SHAP feature importance shifts. Setup: enable Data Capture on endpoint → create baseline from training data → create monitoring schedule (hourly/daily) → set CloudWatch alarms on constraint violations.",
      },
      {
        name: "Types of Drift",
        content:
          "Data drift (covariate shift): input feature distribution P(X) changes — the model receives inputs unlike what it was trained on. Concept drift: the relationship P(Y|X) changes — the pattern you learned no longer holds (e.g., consumer behavior changed post-pandemic). Model drift: prediction quality degrades over time — can be caused by either type of drift. Label drift: target variable distribution P(Y) changes — the proportion of fraud cases increases. Knowing the type guides remediation: data drift → update training data; concept drift → retrain with recent data weighted higher.",
      },
      {
        name: "Monitoring Schedule & Retraining Loop",
        content:
          "Model Monitor runs as an hourly or daily monitoring job that compares captured live data to the baseline. Violations are reported to S3 and metrics published to CloudWatch. An EventBridge rule on the CloudWatch alarm triggers a SageMaker Pipeline for retraining. This closes the MLOps loop: deploy → capture data → monitor → detect drift → retrain → re-evaluate → re-deploy. Ground truth feedback loop: for model quality monitoring, predicted labels need to be joined with actual outcomes (e.g., was the predicted fraud actually fraud?), typically with a delay.",
      },
    ],
    questions: [
      {
        id: "d16q1",
        question:
          "A deployed fraud detection model's precision has dropped from 94% to 71% over 6 months. Feature monitoring shows the distribution of transaction amounts and merchant categories has shifted significantly from the training data. What type of drift is this and what is the PRIMARY remediation?",
        options: [
          "Concept drift; retrain with older historical data",
          "Data drift (covariate shift); retrain with recent data that reflects the new distribution",
          "Label drift; adjust the classification threshold",
          "Model drift; redeploy the same model with a new endpoint",
        ],
        correct: 1,
        explanation:
          "The feature distribution shift (transaction amounts, merchant categories) is data drift (covariate shift) — P(X) has changed. The model was trained on old patterns that no longer reflect reality. The primary remediation is to retrain with recent data that represents the current distribution. Concept drift would mean the relationship between features and fraud labels changed even if features look the same. Redeploying the same model doesn't address the root cause. Threshold adjustment is a band-aid, not a fix for distributional shift.",
      },
      {
        id: "d16q2",
        question:
          "A team wants to monitor their real-time SageMaker endpoint for input data quality. They want to capture 20% of live requests/responses and check feature distributions hourly. In what order must they configure these components?",
        options: [
          "Create monitoring schedule → enable Data Capture → create baseline",
          "Enable Data Capture on endpoint → create baseline from training data → create monitoring schedule",
          "Create baseline → create monitoring schedule → enable Data Capture",
          "Enable Data Capture → create monitoring schedule → create baseline",
        ],
        correct: 1,
        explanation:
          "The correct order is: (1) Enable Data Capture on the endpoint (configure sampling rate=20%, output S3 path) — this starts recording live request/response data; (2) Run a baseline job using the training dataset to compute reference statistics and constraints; (3) Create a monitoring schedule that periodically compares captured data to the baseline. You need data capture running before you can compute meaningful live statistics, and you need a baseline before you can detect violations.",
      },
      {
        id: "d16q3",
        question:
          "An ML engineer wants the retraining pipeline to trigger automatically when Model Monitor detects that the KS test statistic for a critical feature exceeds 0.3. Which architecture implements this end-to-end automation?",
        options: [
          "SageMaker Model Monitor → manual review → trigger training job",
          "SageMaker Model Monitor constraint violation → CloudWatch metric → EventBridge rule → SageMaker Pipeline execution",
          "SageMaker Debugger alert → Lambda → training job",
          "CloudTrail event → SNS → training job",
        ],
        correct: 1,
        explanation:
          "The automated MLOps drift-to-retrain loop: Model Monitor publishes constraint violation metrics to CloudWatch → a CloudWatch alarm fires when the KS statistic exceeds 0.3 → EventBridge routes the alarm event → triggers a SageMaker Pipeline execution for retraining. This is the standard fully-automated drift response architecture. Debugger monitors training tensors, not deployed model drift. CloudTrail records API calls, not model metrics.",
      },
    ],
  },

  {
    day: 17,
    title: "Security, Cost Optimization & Exam Review",
    subtitle: "IAM, VPC, KMS, PrivateLink, Savings Plans, Full Concept Review",
    hours: 3,
    domain: "Monitoring, Maintenance, and Security",
    domainColor: "#DC2626",
    analogy: {
      title: "A high-security research facility",
      body: "Securing an ML environment is like running a classified research facility. IAM roles are the employee badge system — each employee (SageMaker service, training job, engineer) has a badge that grants access only to specific rooms (AWS resources) they need. VPC network isolation is the physical perimeter fence — no one gets in or out without going through the checkpoint, and the labs (training containers) can't call home to the internet. VPC endpoints (PrivateLink) are the private tunnel between the facility and the government supply depot (AWS services like S3) — supplies arrive without ever touching a public road. KMS encryption is the vault where all research materials (training data, model weights) are stored under government-controlled lock and key. Managed Spot Training is the facility's budget strategy — doing the same high-quality research at 70% less cost during off-peak hours.",
      breakdown: [
        { concept: "IAM execution role", maps_to: "Employee badge — access only what's needed" },
        { concept: "VPC + network isolation", maps_to: "Perimeter fence — no internet, no escape" },
        { concept: "VPC Endpoints (PrivateLink)", maps_to: "Private tunnel to AWS services" },
        { concept: "KMS encryption", maps_to: "Vault — all data locked under managed keys" },
      ],
    },
    objectives: [
      "Configure SageMaker IAM execution roles with least privilege",
      "Secure training jobs and endpoints in a VPC with no internet access",
      "Apply KMS encryption to training data, models, and inter-container traffic",
      "Apply cost optimization strategies: Spot, Savings Plans, right-sizing",
    ],
    topics: [
      {
        name: "SageMaker Security Architecture",
        content:
          "Execution Role: each training job, processing job, and endpoint has an IAM role — never use access keys in containers. Network isolation: `enable_network_isolation=True` blocks all outbound internet from containers; combine with a VPC that has no internet gateway and private subnets. VPC Interface Endpoints (PrivateLink) for SageMaker API, SageMaker Runtime, and S3 Gateway Endpoint allow containers to reach AWS services privately. Inter-container encryption: `enable_inter_container_traffic_encryption=True` encrypts traffic between distributed training nodes. KMS key: specify for training volume, model artifacts, and endpoint EBS volumes.",
      },
      {
        name: "Cost Optimization Strategies",
        content:
          "Managed Spot Training: up to 90% savings for training jobs with checkpointing. SageMaker Savings Plans: 1- or 3-year commitment for predictable endpoint workloads — up to 64% savings. Right-sizing: use SageMaker Profiler or Debugger to identify under-utilized GPU/CPU and downsize instances. Batch Transform instead of always-on endpoints for offline workloads. Multi-Model Endpoints for infrequently accessed models. Serverless Inference for sporadic traffic. S3 lifecycle policies to move old training data to Glacier. Instance type selection: compute-optimized (C5) for CPU-bound preprocessing, memory-optimized (R5) for large feature stores, GPU (P3/P4) for deep learning.",
      },
      {
        name: "Exam Strategy & Key Distinctions",
        content:
          "Critical exam distinctions to memorize: KDS (multiple consumers, manage shards) vs. Firehose (managed delivery to S3, one destination). MME (many models, one container type) vs. Inference Pipeline (sequential containers, different frameworks). Data drift (P(X) changes) vs. Concept drift (P(Y|X) changes). Model parallelism (model too big) vs. Data parallelism (model fits, want speed). Batch Transform (offline bulk scoring) vs. Async Inference (individual large/slow requests). Clarify (bias + explainability) vs. Model Monitor (drift + data quality). Feature Store Online (low latency inference) vs. Offline (batch training).",
      },
    ],
    questions: [
      {
        id: "d17q1",
        question:
          "A financial institution requires that SageMaker training jobs cannot access the internet, all data must be encrypted with a customer-managed KMS key, and the training container cannot make outbound API calls except to S3 and the SageMaker API. Which configuration achieves ALL three requirements?",
        options: [
          "Deploy in a VPC with a NAT Gateway and enable SSL/TLS",
          "Enable network isolation, deploy in a private VPC subnet with no internet gateway, configure VPC Interface Endpoints for SageMaker and S3, specify a KMS key for training volume encryption",
          "Use S3 server-side encryption and block public access on the S3 bucket",
          "Enable SageMaker endpoint encryption and use HTTPS for all API calls",
        ],
        correct: 1,
        explanation:
          "All three requirements need separate configurations: (1) No internet: private VPC subnet + no internet gateway + no NAT gateway + enable_network_isolation=True; (2) Customer-managed KMS: specify kms_key_id on training job volume; (3) Allow S3 + SageMaker access without internet: S3 Gateway VPC Endpoint + SageMaker API Interface Endpoint (PrivateLink). A NAT Gateway provides internet access — that violates requirement 1. S3 bucket encryption alone doesn't block internet. HTTPS is transport encryption, not the KMS key management requirement.",
      },
      {
        id: "d17q2",
        question:
          "A company runs SageMaker endpoints continuously for a customer-facing application and has predictable traffic for the next 2 years. Which cost optimization provides the GREATEST savings over on-demand pricing?",
        options: [
          "Using Managed Spot Training",
          "Purchasing SageMaker Savings Plans for a 1-year or 3-year term",
          "Switching to Serverless Inference",
          "Using Multi-Model Endpoints",
        ],
        correct: 1,
        explanation:
          "SageMaker Savings Plans provide up to 64% savings on SageMaker endpoint instance costs for a 1- or 3-year commitment — the highest savings for predictable, always-on inference workloads. Spot Training only applies to training jobs, not endpoints. Serverless Inference is cost-effective for sporadic traffic but has cold starts and per-invocation pricing that can exceed on-demand costs at sustained high traffic. Multi-Model Endpoints reduce the number of endpoints but don't discount instance pricing.",
      },
      {
        id: "d17q3",
        question:
          "A SageMaker endpoint's P99 latency is acceptable but GPU utilization is consistently 15%. The team wants to reduce cost. What is the recommended first step?",
        options: [
          "Enable SageMaker Profiler to debug the low utilization",
          "Downsize to a smaller GPU instance type and validate that latency SLAs are still met",
          "Add more endpoint instances to distribute load",
          "Switch to Managed Spot Training",
        ],
        correct: 1,
        explanation:
          "15% GPU utilization on an endpoint is a clear right-sizing signal — the instance is vastly over-provisioned. The first step is to downsize to a smaller or fewer GPU instances and run load tests to confirm P99 latency still meets SLAs. If latency is still acceptable on a smaller instance, you reduce cost by 50–80%. Adding more instances worsens the over-provisioning. Profiler is valuable for training optimization, not for right-sizing an already-deployed endpoint. Spot Training doesn't apply to inference endpoints.",
      },
    ],
  },
];
