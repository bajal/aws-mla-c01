export const quizQuestions = [
  // Domain 1: Data Preparation for ML
  {
    id: 1,
    domain: "Data Preparation for ML",
    question:
      "A data engineer needs to ingest streaming sensor data from 10,000 IoT devices into an ML pipeline for near-real-time anomaly detection. The pipeline must process data within seconds and store it in Amazon S3 for batch training. Which AWS service combination is MOST appropriate?",
    options: [
      "Amazon SQS → AWS Lambda → Amazon S3",
      "Amazon Kinesis Data Streams → Amazon Kinesis Data Firehose → Amazon S3",
      "Amazon MSK → AWS Glue Streaming → Amazon S3",
      "AWS IoT Core → Amazon DynamoDB Streams → Amazon S3",
    ],
    correct: 1,
    explanation:
      "Amazon Kinesis Data Streams handles high-throughput real-time streaming ingestion from thousands of producers. Kinesis Data Firehose then automatically buffers and delivers the data to Amazon S3 without custom code. This is the canonical AWS pattern for IoT/streaming → S3 ML pipelines. SQS is not designed for streaming analytics. MSK (Kafka) works but adds operational overhead. IoT Core → DynamoDB Streams → S3 is an indirect and inefficient path for bulk ML storage.",
  },
  {
    id: 2,
    domain: "Data Preparation for ML",
    question:
      "A company stores 50 TB of raw transactional data in Amazon S3. They need to perform data quality checks, remove duplicates, join multiple datasets, and output clean Parquet files for SageMaker training — all on a scheduled basis. Which service is BEST suited for this ETL workload?",
    options: [
      "Amazon EMR with Apache Spark",
      "AWS Glue ETL jobs",
      "AWS Lambda with pandas",
      "Amazon SageMaker Processing jobs",
    ],
    correct: 1,
    explanation:
      "AWS Glue is the purpose-built, serverless ETL service for data cataloging and transformation at scale. It supports PySpark and Python Shell jobs, handles S3 → S3 transformations natively, integrates with the Glue Data Catalog, and supports scheduling via Glue Triggers or EventBridge. EMR works but requires cluster management. Lambda has a 15-minute timeout and 10 GB memory limit — impractical for 50 TB. SageMaker Processing jobs are designed for ML pre/post-processing, not general-purpose ETL.",
  },
  {
    id: 3,
    domain: "Data Preparation for ML",
    question:
      "An ML team wants to reuse feature computations across multiple models and ensure consistent feature values between training and inference. Which AWS service directly addresses this requirement?",
    options: [
      "AWS Glue Data Catalog",
      "Amazon SageMaker Feature Store",
      "Amazon Redshift ML",
      "AWS Lake Formation",
    ],
    correct: 1,
    explanation:
      "Amazon SageMaker Feature Store is specifically designed to store, retrieve, and share ML features. It provides both an Online Store (low-latency retrieval for real-time inference) and an Offline Store (S3-backed for batch training), ensuring training-serving consistency — a key MLOps concern. Glue Data Catalog stores metadata, not feature values. Redshift ML exposes ML predictions from Redshift, not feature management. Lake Formation governs data access, not feature reuse.",
  },
  {
    id: 4,
    domain: "Data Preparation for ML",
    question:
      "A dataset for training a fraud detection model has 98% legitimate transactions and 2% fraudulent ones. After training, the model achieves 98% accuracy but fails to detect fraud. What is the PRIMARY cause and the BEST remediation?",
    options: [
      "Overfitting; apply L2 regularization",
      "Class imbalance; use SMOTE oversampling or adjust class weights",
      "Data leakage; re-split the dataset",
      "Underfitting; increase model complexity",
    ],
    correct: 1,
    explanation:
      "The model is exploiting class imbalance by predicting the majority class (legitimate) for every example, achieving high accuracy while being useless for fraud detection. This is the classic class imbalance problem. Solutions include: oversampling the minority class (SMOTE), undersampling the majority class, adjusting class weights in the loss function, or using anomaly detection approaches. Accuracy is a misleading metric here — use precision, recall, F1, or AUC-PR instead.",
  },
  {
    id: 5,
    domain: "Data Preparation for ML",
    question:
      "A data scientist needs to label 500,000 medical images for a classification model. The team has 5 in-house experts but needs labels within 2 weeks. Which Amazon SageMaker Ground Truth approach is MOST cost-effective while maintaining quality?",
    options: [
      "Use only Amazon Mechanical Turk workers for all images",
      "Use automated data labeling with active learning, routing uncertain samples to experts",
      "Have the 5 experts label all images manually",
      "Use Amazon Rekognition Custom Labels to auto-label all images",
    ],
    correct: 1,
    explanation:
      "SageMaker Ground Truth's automated data labeling uses active learning: a model is trained on expert-labeled examples and used to auto-label 'easy' samples with high confidence, routing only uncertain or difficult samples to human reviewers. This typically reduces human labeling effort by 70-80% while maintaining accuracy. Using MT workers alone risks quality for medical data. 5 experts cannot label 500K images in 2 weeks. Rekognition Custom Labels requires pre-labeled data to start.",
  },

  // Domain 2: ML Model Development
  {
    id: 6,
    domain: "ML Model Development",
    question:
      "A company wants to build a text classification model using Amazon SageMaker. The dataset has 100,000 labeled sentences. They want to minimize training time and cost. Which SageMaker built-in algorithm is MOST appropriate for this use case?",
    options: [
      "SageMaker BlazingText in Word2Vec mode",
      "SageMaker BlazingText in Text Classification mode",
      "SageMaker Sequence-to-Sequence (seq2seq)",
      "SageMaker Neural Topic Model (NTM)",
    ],
    correct: 1,
    explanation:
      "SageMaker BlazingText in Text Classification (supervised) mode is a highly optimized implementation of the fastText algorithm for multi-class/multi-label text classification. It trains significantly faster than deep learning approaches, supports GPU/CPU, and scales to large datasets. BlazingText Word2Vec mode generates word embeddings (unsupervised). Seq2Seq is for translation/summarization. NTM is for topic discovery, not classification.",
  },
  {
    id: 7,
    domain: "ML Model Development",
    question:
      "An ML engineer is training a deep neural network on SageMaker using a single ml.p3.2xlarge instance, but training takes 72 hours. The model and data are too large to fit in one GPU's memory. What is the MOST appropriate solution?",
    options: [
      "Switch to a larger instance type like ml.p3.16xlarge",
      "Use SageMaker distributed training with model parallelism",
      "Reduce the batch size to fit in single GPU memory",
      "Use Amazon Elastic Inference to add GPU capacity",
    ],
    correct: 1,
    explanation:
      "When the model is too large for a single GPU, SageMaker's distributed training with model parallelism (SageMaker Model Parallel library) partitions the model layers across multiple GPUs/instances. This directly solves the memory constraint. Switching to ml.p3.16xlarge helps with data parallelism but doesn't solve model-too-large-for-single-GPU. Reducing batch size helps with activation memory but not parameter memory. Elastic Inference adds inference acceleration, not training capacity.",
  },
  {
    id: 8,
    domain: "ML Model Development",
    question:
      "A data scientist is tuning hyperparameters for a SageMaker XGBoost model. The hyperparameter search space has 5 parameters with wide ranges, and each training job takes 30 minutes. They have a budget of 50 training jobs. Which SageMaker Automatic Model Tuning strategy will find better hyperparameters compared to random search within the same budget?",
    options: [
      "Grid search",
      "Bayesian optimization",
      "Hyperband",
      "Random search with early stopping",
    ],
    correct: 1,
    explanation:
      "Bayesian optimization builds a probabilistic model of the objective function and uses it to select the most promising hyperparameter configurations to evaluate next — it learns from past results to guide the search. This is significantly more sample-efficient than random search for a fixed budget. Grid search is impractical for continuous ranges. Hyperband is effective for large budgets but requires many total jobs. Random search with early stopping (Hyperband variant) is also good but Bayesian is generally superior for moderate budgets and expensive evaluations.",
  },
  {
    id: 9,
    domain: "ML Model Development",
    question:
      "A company is building a recommendation system for an e-commerce platform with 10 million users and 1 million products. The training data is user-item interaction history. Which SageMaker built-in algorithm is MOST suitable?",
    options: [
      "SageMaker K-Nearest Neighbors (KNN)",
      "SageMaker Factorization Machines",
      "SageMaker Linear Learner",
      "SageMaker Random Cut Forest",
    ],
    correct: 1,
    explanation:
      "SageMaker Factorization Machines are specifically designed for sparse datasets typical of recommendation systems (user-item matrices). They capture interaction effects between features efficiently even in sparse settings, making them ideal for collaborative filtering at scale. KNN requires storing and searching all training data — impractical at 10M users. Linear Learner doesn't capture user-item interactions. Random Cut Forest is for anomaly detection.",
  },
  {
    id: 10,
    domain: "ML Model Development",
    question:
      "An ML engineer needs to train a model where the training dataset is too large to fit in memory and is stored as 500 individual CSV files in S3. They want to minimize data transfer time during training on SageMaker. Which input mode should they use?",
    options: [
      "File mode",
      "Pipe mode",
      "FastFile mode",
      "Direct mode",
    ],
    correct: 2,
    explanation:
      "FastFile mode (introduced as an improvement over Pipe mode) uses POSIX-compliant access to stream data directly from S3 to the training instance without downloading the full dataset first, and supports random access unlike Pipe mode. It provides near-S3 performance without the overhead of File mode (which downloads everything first). File mode downloads all data before training starts — slow for 500 files. Pipe mode streams sequentially but doesn't support random access and is being superseded. 'Direct mode' is not a SageMaker input mode.",
  },
  {
    id: 11,
    domain: "ML Model Development",
    question:
      "A data scientist trains a model with 95% training accuracy and 62% validation accuracy. The model will be deployed to production. What does this pattern indicate and what is the recommended first step?",
    options: [
      "Underfitting; collect more training data",
      "Overfitting; apply regularization, dropout, or reduce model complexity",
      "Data leakage; audit the feature pipeline",
      "Distribution shift; collect new validation data",
    ],
    correct: 1,
    explanation:
      "A large gap between high training accuracy (95%) and low validation accuracy (62%) is the classic signature of overfitting — the model has memorized training data but fails to generalize. First steps: add regularization (L1/L2), add dropout (for neural networks), reduce model complexity, increase training data, or use cross-validation. If the gap were small and both scores were low, that would indicate underfitting. Data leakage would show unrealistically high validation accuracy, not low.",
  },

  // Domain 3: Deployment and Orchestration
  {
    id: 12,
    domain: "Deployment and Orchestration",
    question:
      "A company needs to deploy a SageMaker model that serves predictions with <100ms latency for a customer-facing API handling 10,000 requests per second with unpredictable traffic spikes. Which deployment option is MOST appropriate?",
    options: [
      "SageMaker Batch Transform",
      "SageMaker Real-Time Inference with auto-scaling",
      "SageMaker Serverless Inference",
      "SageMaker Asynchronous Inference",
    ],
    correct: 1,
    explanation:
      "SageMaker Real-Time Inference endpoints provide persistent, low-latency inference (<100ms achievable) and support Application Auto Scaling to handle traffic spikes — scaling out instances based on InvocationsPerInstance or CPUUtilization metrics. Batch Transform is for offline batch predictions, not real-time APIs. Serverless Inference has cold starts that can exceed 100ms and is not designed for sustained 10K RPS. Async Inference is for workloads that tolerate minutes of latency (large inputs, long processing).",
  },
  {
    id: 13,
    domain: "Deployment and Orchestration",
    question:
      "An ML team uses SageMaker Pipelines to automate their ML workflow. They need the pipeline to automatically retrain the model when new data arrives in S3 and only deploy if the new model's accuracy exceeds the currently deployed model. Which SageMaker feature enables the conditional deployment step?",
    options: [
      "SageMaker Clarify",
      "SageMaker Model Registry with approval workflow and ConditionStep",
      "SageMaker Experiments",
      "SageMaker Debugger",
    ],
    correct: 1,
    explanation:
      "SageMaker Pipelines supports a ConditionStep that evaluates metrics (e.g., model accuracy from an evaluation step) and branches the pipeline accordingly — registering the model only if it meets the threshold. Combined with SageMaker Model Registry (which has Approved/Rejected/PendingManualApproval statuses), this implements automated quality gates before deployment. Clarify is for bias/explainability. Experiments tracks runs. Debugger monitors training, not deployment gates.",
  },
  {
    id: 14,
    domain: "Deployment and Orchestration",
    question:
      "A team wants to deploy multiple ML models behind a single HTTPS endpoint to reduce infrastructure costs, where each model serves different tenants. The models have similar hardware requirements. Which SageMaker feature should they use?",
    options: [
      "SageMaker Multi-Model Endpoints",
      "SageMaker Multi-Container Endpoints",
      "Multiple single-model endpoints behind an ALB",
      "SageMaker Serverless Inference",
    ],
    correct: 0,
    explanation:
      "SageMaker Multi-Model Endpoints (MME) allow hosting thousands of models on a single endpoint and fleet of instances. Models are loaded/unloaded dynamically based on usage, sharing compute and memory. This is ideal for multi-tenant scenarios where each tenant has their own model. MME significantly reduces costs compared to one endpoint per model. Multi-Container Endpoints host multiple containers (e.g., preprocessing + inference) in a pipeline, not multiple independent models. Multiple endpoints behind ALB defeats the cost-saving purpose.",
  },
  {
    id: 15,
    domain: "Deployment and Orchestration",
    question:
      "A company needs to run inference on large batches of 5 million product images nightly for catalog enrichment. Processing one image takes 2 seconds. There is no latency requirement — results are needed within 8 hours. Which SageMaker inference option minimizes cost?",
    options: [
      "SageMaker Real-Time Inference with auto-scaling",
      "SageMaker Batch Transform",
      "SageMaker Asynchronous Inference",
      "SageMaker Serverless Inference",
    ],
    correct: 1,
    explanation:
      "SageMaker Batch Transform is purpose-built for offline, large-scale batch inference. It spins up instances, processes the entire dataset, writes results to S3, and terminates — you only pay for the time instances run. For 5M images with 8-hour tolerance, this is optimal. Real-Time endpoints sit idle between batches, wasting money. Async Inference handles individual large-payload requests (up to 1GB), not batch jobs over millions of items. Serverless is for sporadic, small payloads.",
  },
  {
    id: 16,
    domain: "Deployment and Orchestration",
    question:
      "An ML engineer is building a CI/CD pipeline for model deployment using AWS services. After a SageMaker training job completes, the pipeline should automatically evaluate the model, register it, and deploy it to a staging endpoint. Which AWS service orchestrates this multi-step workflow MOST natively?",
    options: [
      "AWS Step Functions",
      "AWS CodePipeline with SageMaker Actions",
      "Amazon SageMaker Pipelines",
      "AWS Glue Workflows",
    ],
    correct: 2,
    explanation:
      "Amazon SageMaker Pipelines is the native CI/CD orchestration service for ML workflows on SageMaker. It provides purpose-built steps (TrainingStep, ProcessingStep, EvaluationStep, RegisterModelStep, ConditionStep, DeployStep) with tight SageMaker integration, lineage tracking, and experiment logging. Step Functions is a general-purpose workflow service — it works but lacks ML-specific steps and lineage. CodePipeline with SageMaker Actions is a valid approach for triggering pipelines from code changes but is not the orchestrator itself. Glue Workflows are for ETL, not ML deployment.",
  },

  // Domain 4: Monitoring, Maintenance, and Security
  {
    id: 17,
    domain: "Monitoring, Maintenance, and Security",
    question:
      "A production ML model's prediction accuracy has degraded over 3 months. Analysis shows the statistical distribution of input features has shifted significantly from the training data distribution. What is this phenomenon called, and which SageMaker service detects it?",
    options: [
      "Concept drift; SageMaker Debugger",
      "Data drift (covariate shift); SageMaker Model Monitor",
      "Model decay; SageMaker Clarify",
      "Label drift; SageMaker Experiments",
    ],
    correct: 1,
    explanation:
      "This is data drift (also called covariate shift or feature drift) — the distribution of input features P(X) changes while the relationship P(Y|X) remains the same. SageMaker Model Monitor continuously monitors deployed endpoints, comparing live traffic distributions against a baseline captured from training data using statistical tests (KL divergence, chi-squared, etc.) and alerts when drift exceeds thresholds. Concept drift is when P(Y|X) changes. Debugger monitors training tensors. Clarify detects bias. Experiments tracks runs.",
  },
  {
    id: 18,
    domain: "Monitoring, Maintenance, and Security",
    question:
      "A financial services company is deploying an ML model for loan approval. Regulators require that the model does not discriminate based on protected attributes (age, gender, race) and that predictions can be explained to applicants. Which AWS service addresses BOTH fairness monitoring and prediction explainability?",
    options: [
      "Amazon SageMaker Debugger",
      "Amazon SageMaker Clarify",
      "Amazon SageMaker Model Monitor",
      "AWS Trusted Advisor",
    ],
    correct: 1,
    explanation:
      "Amazon SageMaker Clarify provides two critical capabilities: (1) Bias detection — it measures pre-training and post-training bias metrics (DPL, DPPL, FT, etc.) across protected attribute groups; and (2) Explainability — it uses SHAP values to explain individual predictions and global feature importance. This directly addresses regulatory requirements for fair lending (ECOA, Fair Housing Act compliance). Model Monitor tracks data/model drift. Debugger profiles training. Trusted Advisor is a general AWS optimization tool.",
  },
  {
    id: 19,
    domain: "Monitoring, Maintenance, and Security",
    question:
      "A company wants to ensure that their SageMaker training jobs and endpoints can only access data within a private VPC and cannot communicate with the internet. They also need all data to be encrypted in transit. Which configuration achieves this?",
    options: [
      "Enable SageMaker network isolation mode and use HTTPS endpoints",
      "Deploy SageMaker resources in a VPC with no internet gateway, enable network isolation, and use VPC endpoints for S3 and SageMaker API",
      "Use AWS PrivateLink for SageMaker and enable S3 server-side encryption",
      "Configure SageMaker to use a NAT Gateway and enable SSL/TLS",
    ],
    correct: 1,
    explanation:
      "The complete solution requires: (1) Deploy training/endpoint in a VPC with private subnets and no internet gateway — prevents internet egress; (2) Enable SageMaker network isolation — prevents outbound network calls from containers; (3) Create VPC Interface Endpoints (PrivateLink) for SageMaker API, SageMaker Runtime, and S3 Gateway Endpoint — allows private access to AWS services without internet; (4) Enable inter-container traffic encryption for distributed training. A NAT Gateway provides internet access (insecure). HTTPS alone doesn't prevent internet access. PrivateLink without VPC isolation is incomplete.",
  },
  {
    id: 20,
    domain: "Monitoring, Maintenance, and Security",
    question:
      "An ML engineer needs to grant a SageMaker training job access to read from a specific S3 bucket and write to Amazon DynamoDB, without storing credentials in the training script. What is the CORRECT approach?",
    options: [
      "Embed IAM access keys in the training container environment variables",
      "Create an IAM role with the required permissions and attach it as the SageMaker execution role",
      "Store AWS credentials in AWS Secrets Manager and access them from the training script",
      "Use an S3 pre-signed URL for the bucket and hardcode DynamoDB endpoint credentials",
    ],
    correct: 1,
    explanation:
      "The AWS-recommended approach is to create an IAM role (SageMaker execution role) with a trust policy allowing SageMaker to assume it, and attach permission policies for S3 and DynamoDB. SageMaker automatically provides temporary credentials to the training container via the EC2 instance metadata service — no credentials are stored or embedded. Embedding access keys is a security anti-pattern (credential exposure, rotation difficulty). Secrets Manager works but adds complexity unnecessarily when IAM roles solve the problem cleanly. Pre-signed URLs have expiry issues and don't cover DynamoDB.",
  },
  {
    id: 21,
    domain: "Monitoring, Maintenance, and Security",
    question:
      "A company runs SageMaker training jobs daily at a fixed time. After a model update, inference endpoint costs increased by 300%. CloudWatch metrics show the endpoint is provisioned for peak load 24/7 even during low-traffic nights. What is the MOST cost-effective solution?",
    options: [
      "Switch to a smaller instance type",
      "Configure Application Auto Scaling with scheduled scaling and target tracking",
      "Delete and recreate the endpoint daily",
      "Use SageMaker Batch Transform instead",
    ],
    correct: 1,
    explanation:
      "Application Auto Scaling for SageMaker endpoints supports both: (1) Target tracking scaling — automatically scales instance count based on metrics like InvocationsPerInstance; and (2) Scheduled scaling actions — pre-scale down during known low-traffic periods (nights/weekends) and scale up before expected peaks. This combination reduces costs by right-sizing capacity dynamically rather than provisioning for peak 24/7. A smaller fixed instance might not handle peak load. Deleting/recreating causes downtime. Batch Transform requires changing the inference architecture.",
  },
  {
    id: 22,
    domain: "ML Model Development",
    question:
      "A machine learning engineer is training a computer vision model on SageMaker using PyTorch. The training loss decreases consistently but validation loss starts increasing after epoch 10. The team wants to automatically stop training when validation loss doesn't improve for 5 consecutive epochs and save the best checkpoint. Which SageMaker feature handles this natively?",
    options: [
      "SageMaker Automatic Model Tuning with early stopping",
      "SageMaker Debugger with ProfilerRule and early stopping",
      "Implement early stopping logic in the training script using PyTorch callbacks",
      "SageMaker Managed Spot Training with checkpointing",
    ],
    correct: 2,
    explanation:
      "Early stopping based on validation metrics and checkpoint saving are implemented within the training script using framework callbacks/hooks (PyTorch's built-in mechanisms or libraries like PyTorch Lightning). SageMaker supports this by allowing the script to save checkpoints to a local path that SageMaker syncs to S3. SageMaker AMT early stopping operates at the hyperparameter tuning job level (stops underperforming training jobs), not within a single training job. Debugger with ProfilerRule monitors system resources and training issues, not custom early stopping. Managed Spot Training uses Spot instances with checkpointing for cost savings, not early stopping.",
  },
  {
    id: 23,
    domain: "Data Preparation for ML",
    question:
      "A data scientist is using Amazon SageMaker Data Wrangler to prepare a dataset. After joining two tables, they notice that 15% of rows have missing values in a critical numerical feature. The feature has a skewed distribution. What is the MOST appropriate imputation strategy?",
    options: [
      "Mean imputation",
      "Median imputation",
      "Drop all rows with missing values",
      "Forward fill imputation",
    ],
    correct: 1,
    explanation:
      "For skewed distributions, median imputation is preferred over mean imputation because the median is robust to outliers and skewness — it represents the central tendency more accurately than the mean when the distribution is non-symmetric. Median imputation also preserves the distributional shape better. Mean imputation is appropriate for normally distributed features. Dropping 15% of rows can introduce significant bias if the missing data is not completely random (MCAR), and 15% is too large a fraction to discard. Forward fill is for time series data, not tabular joins.",
  },
  {
    id: 24,
    domain: "Deployment and Orchestration",
    question:
      "A company wants to deploy a large language model (70B parameters) for inference on SageMaker with cost optimization. The model requires 140 GB of GPU memory. They want to minimize the number of instances needed. Which approach is MOST appropriate?",
    options: [
      "Use a single ml.p4d.24xlarge instance with 8x NVIDIA A100 GPUs",
      "Use SageMaker with tensor parallelism across multiple instances using LMI (Large Model Inference) container",
      "Quantize the model to INT4 and deploy on a single ml.g5.48xlarge",
      "Use Amazon Bedrock instead of SageMaker",
    ],
    correct: 2,
    explanation:
      "INT4 quantization reduces the model size from ~140 GB (FP16) to ~35 GB, which fits on a single ml.g5.48xlarge (8x A10G GPUs, 192 GB total GPU memory). This minimizes infrastructure cost while maintaining reasonable accuracy for most tasks. The ml.p4d.24xlarge has 320 GB GPU memory and works without quantization but is significantly more expensive. Tensor parallelism across multiple instances adds network overhead and cost. Amazon Bedrock is a managed service for foundation models but doesn't give you control over deployment optimization for custom or fine-tuned models.",
  },
  {
    id: 25,
    domain: "Monitoring, Maintenance, and Security",
    question:
      "An ML team needs to track all experiments, including hyperparameters, metrics, and artifacts, across hundreds of training runs to reproduce any past experiment and compare model versions. Which combination of SageMaker features provides this capability?",
    options: [
      "SageMaker Experiments + SageMaker Model Registry",
      "SageMaker Debugger + SageMaker Pipelines",
      "AWS CloudTrail + S3 versioning",
      "SageMaker Feature Store + SageMaker Clarify",
    ],
    correct: 0,
    explanation:
      "SageMaker Experiments automatically tracks training runs, hyperparameters, metrics, input data, and output artifacts — enabling comparison and reproduction of any past experiment. SageMaker Model Registry provides versioned model storage with metadata, approval workflows, and deployment tracking. Together they form the core MLOps foundation for experiment tracking and model governance. Debugger monitors training internals but doesn't catalog experiments. CloudTrail tracks API calls (audit), not ML metadata. Feature Store manages features, not experiment tracking.",
  },
];

export const studyPlan = [
  {
    domain: "Domain 1",
    title: "Data Preparation for Machine Learning",
    weight: "28%",
    color: "#4F46E5",
    icon: "🗄️",
    estimatedHours: 20,
    topics: [
      {
        name: "Data Ingestion & Storage",
        subtopics: [
          "Amazon S3 storage classes and lifecycle policies",
          "Amazon Kinesis Data Streams vs Kinesis Data Firehose",
          "AWS Glue Data Catalog and crawlers",
          "Amazon DynamoDB, RDS, Redshift as ML data sources",
          "AWS Lake Formation for data lake governance",
        ],
        services: ["S3", "Kinesis", "Glue", "Lake Formation"],
      },
      {
        name: "Data Transformation & ETL",
        subtopics: [
          "AWS Glue ETL jobs (PySpark, Python Shell)",
          "Amazon SageMaker Data Wrangler for visual data prep",
          "SageMaker Processing Jobs for custom transformations",
          "Data normalization, encoding, and feature scaling",
          "Handling missing values and outliers",
        ],
        services: ["Glue ETL", "Data Wrangler", "SageMaker Processing"],
      },
      {
        name: "Feature Engineering",
        subtopics: [
          "Amazon SageMaker Feature Store (Online vs Offline)",
          "Feature groups, ingestion, and retrieval",
          "Training-serving consistency",
          "Time-series feature engineering",
          "Text and categorical feature encoding",
        ],
        services: ["SageMaker Feature Store"],
      },
      {
        name: "Data Labeling",
        subtopics: [
          "Amazon SageMaker Ground Truth task types",
          "Active learning and automated labeling",
          "Workforce: public (MT), private, vendor",
          "Labeling job quality control",
        ],
        services: ["SageMaker Ground Truth", "Mechanical Turk"],
      },
      {
        name: "Data Quality & Bias",
        subtopics: [
          "Class imbalance detection and remediation (SMOTE, weighting)",
          "Train/validation/test split strategies",
          "Data leakage identification",
          "Pre-training bias metrics with SageMaker Clarify",
        ],
        services: ["SageMaker Clarify", "Data Wrangler"],
      },
    ],
  },
  {
    domain: "Domain 2",
    title: "ML Model Development",
    weight: "26%",
    color: "#7C3AED",
    icon: "🧠",
    estimatedHours: 18,
    topics: [
      {
        name: "SageMaker Built-in Algorithms",
        subtopics: [
          "Linear Learner, XGBoost (regression/classification)",
          "K-Means, KNN, PCA (clustering/dimensionality reduction)",
          "BlazingText (text classification, Word2Vec)",
          "Factorization Machines (recommendations)",
          "Random Cut Forest (anomaly detection)",
          "Object Detection, Image Classification (CV)",
          "DeepAR (time-series forecasting)",
          "Seq2Seq, LDA, NTM (NLP)",
        ],
        services: ["SageMaker Built-in Algorithms"],
      },
      {
        name: "Model Training",
        subtopics: [
          "Training job configuration (instance types, input modes)",
          "File mode vs Pipe mode vs FastFile mode",
          "Managed Spot Training for cost savings",
          "Checkpointing with Spot instances",
          "SageMaker Experiments for tracking",
          "Overfitting vs underfitting diagnosis",
          "Regularization techniques (L1, L2, dropout)",
        ],
        services: ["SageMaker Training", "SageMaker Experiments"],
      },
      {
        name: "Distributed Training",
        subtopics: [
          "Data parallelism (SageMaker Data Parallel library)",
          "Model parallelism (SageMaker Model Parallel library)",
          "When to use each approach",
          "Horovod on SageMaker",
        ],
        services: ["SageMaker Distributed Training"],
      },
      {
        name: "Hyperparameter Tuning",
        subtopics: [
          "SageMaker Automatic Model Tuning (AMT)",
          "Bayesian optimization vs Random search vs Hyperband",
          "Warm start tuning jobs",
          "Early stopping strategies",
          "Defining objective metrics",
        ],
        services: ["SageMaker AMT"],
      },
      {
        name: "Model Evaluation",
        subtopics: [
          "Metrics: Accuracy, Precision, Recall, F1, AUC-ROC, AUC-PR",
          "Confusion matrix interpretation",
          "Cross-validation strategies",
          "Business metrics alignment",
          "SageMaker Clarify for post-training bias",
        ],
        services: ["SageMaker Clarify", "SageMaker Experiments"],
      },
    ],
  },
  {
    domain: "Domain 3",
    title: "Deployment and Orchestration of ML Workflows",
    weight: "22%",
    color: "#059669",
    icon: "🚀",
    estimatedHours: 16,
    topics: [
      {
        name: "SageMaker Inference Options",
        subtopics: [
          "Real-Time Inference endpoints (low latency, auto-scaling)",
          "Serverless Inference (sporadic traffic, cold starts)",
          "Asynchronous Inference (large payloads, long processing)",
          "Batch Transform (offline batch scoring)",
          "Multi-Model Endpoints (cost optimization, multi-tenant)",
          "Multi-Container Endpoints (inference pipelines)",
        ],
        services: ["SageMaker Endpoints", "Batch Transform"],
      },
      {
        name: "MLOps Pipelines",
        subtopics: [
          "Amazon SageMaker Pipelines (Steps, ConditionStep, parameters)",
          "AWS Step Functions for ML workflows",
          "Amazon EventBridge for event-driven retraining",
          "CI/CD for ML with CodePipeline and CodeBuild",
          "Model registry approval workflows",
        ],
        services: ["SageMaker Pipelines", "Step Functions", "CodePipeline"],
      },
      {
        name: "Model Registry & Versioning",
        subtopics: [
          "SageMaker Model Registry: model groups, versions, approval",
          "Model metadata and lineage tracking",
          "Deployment governance workflows",
          "A/B testing with production variants",
        ],
        services: ["SageMaker Model Registry"],
      },
      {
        name: "Infrastructure & Containers",
        subtopics: [
          "Amazon ECR for custom containers",
          "SageMaker container requirements (ENTRYPOINT, env vars)",
          "Bring Your Own Container (BYOC) patterns",
          "AWS CDK / CloudFormation for ML infrastructure",
        ],
        services: ["ECR", "CloudFormation", "CDK"],
      },
      {
        name: "Auto Scaling & Cost Optimization",
        subtopics: [
          "Application Auto Scaling for SageMaker endpoints",
          "Target tracking vs step scaling vs scheduled scaling",
          "SageMaker Savings Plans",
          "Right-sizing instance selection",
          "Managed Spot Training cost savings",
        ],
        services: ["Application Auto Scaling", "SageMaker Savings Plans"],
      },
    ],
  },
  {
    domain: "Domain 4",
    title: "ML Solution Monitoring, Maintenance, and Security",
    weight: "24%",
    color: "#DC2626",
    icon: "🔒",
    estimatedHours: 17,
    topics: [
      {
        name: "Model Monitoring",
        subtopics: [
          "SageMaker Model Monitor: data quality, model quality",
          "Bias drift and feature attribution drift monitoring",
          "Baseline creation from training data statistics",
          "CloudWatch alerts for constraint violations",
          "Data capture configuration",
        ],
        services: ["SageMaker Model Monitor", "CloudWatch"],
      },
      {
        name: "Drift Detection",
        subtopics: [
          "Data drift (covariate shift) vs concept drift",
          "Statistical tests: KL divergence, chi-squared, KS test",
          "Retraining triggers and pipelines",
          "SageMaker Clarify for bias/explainability drift",
        ],
        services: ["SageMaker Model Monitor", "SageMaker Clarify"],
      },
      {
        name: "Security & Compliance",
        subtopics: [
          "IAM roles and execution roles for SageMaker",
          "VPC configuration for training jobs and endpoints",
          "Network isolation mode",
          "VPC endpoints (PrivateLink) for SageMaker and S3",
          "Encryption: KMS for data at rest, TLS for transit",
          "SageMaker inter-container traffic encryption",
          "AWS PrivateLink vs VPC peering",
        ],
        services: ["IAM", "VPC", "KMS", "PrivateLink"],
      },
      {
        name: "MLOps Best Practices",
        subtopics: [
          "Model lineage and artifact tracking",
          "Reproducibility: data versioning, code versioning",
          "Blue/green deployments and canary releases",
          "Rollback strategies",
          "Model documentation and governance",
        ],
        services: ["SageMaker Lineage", "SageMaker Model Registry"],
      },
      {
        name: "Cost & Performance Optimization",
        subtopics: [
          "Inference optimization: compilation with SageMaker Neo",
          "Model quantization and pruning",
          "Elastic Inference (EI) accelerators",
          "Amazon CloudWatch metrics for cost visibility",
          "SageMaker Profiler for training optimization",
        ],
        services: ["SageMaker Neo", "Elastic Inference", "CloudWatch"],
      },
    ],
  },
];
