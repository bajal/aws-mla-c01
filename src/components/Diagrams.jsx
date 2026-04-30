/* Inline SVG architecture diagrams — one per key concept */

const BOX = ({ x, y, w = 120, h = 40, fill = "#1e2130", stroke = "#4F46E5", rx = 8, label, sub, textColor = "#e8eaf0", subColor = "#7b7f93" }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth="1.5" />
    <text x={x + w / 2} y={sub ? y + h / 2 - 6 : y + h / 2 + 1} textAnchor="middle" dominantBaseline="middle" fill={textColor} fontSize="12" fontWeight="600" fontFamily="system-ui,sans-serif">{label}</text>
    {sub && <text x={x + w / 2} y={y + h / 2 + 10} textAnchor="middle" dominantBaseline="middle" fill={subColor} fontSize="10" fontFamily="system-ui,sans-serif">{sub}</text>}
  </g>
);

const Arrow = ({ x1, y1, x2, y2, color = "#4F46E5", label, bidirectional = false }) => {
  const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g>
      <defs>
        <marker id={`arr-${x1}-${y1}`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill={color} />
        </marker>
        {bidirectional && (
          <marker id={`arr-rev-${x1}-${y1}`} markerWidth="8" markerHeight="8" refX="2" refY="3" orient="auto-start-reverse">
            <path d="M0,0 L0,6 L8,3 z" fill={color} />
          </marker>
        )}
      </defs>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1.5"
        markerEnd={`url(#arr-${x1}-${y1})`}
        markerStart={bidirectional ? `url(#arr-rev-${x1}-${y1})` : undefined}
        strokeDasharray={label ? "5,3" : undefined}
      />
      {label && <text x={mx + 4} y={my - 5} fill={color} fontSize="10" fontFamily="system-ui,sans-serif">{label}</text>}
    </g>
  );
};

const Label = ({ x, y, text, color = "#7b7f93", size = 10, bold = false }) => (
  <text x={x} y={y} fill={color} fontSize={size} fontWeight={bold ? "700" : "400"} fontFamily="system-ui,sans-serif" textAnchor="middle">{text}</text>
);

/* ── Day 1: KDS vs Firehose ── */
export function IngestionDiagram() {
  return (
    <svg viewBox="0 0 620 240" className="diagram-svg" aria-label="Kinesis Streams vs Firehose architecture">
      {/* Title */}
      <Label x={310} y={18} text="Kinesis Data Streams vs Kinesis Data Firehose" color="#e8eaf0" size={12} bold />

      {/* Producers */}
      <BOX x={10} y={50} w={90} h={36} label="Producers" sub="IoT / Apps" stroke="#7b7f93" />
      <BOX x={10} y={150} w={90} h={36} label="Producers" sub="IoT / Apps" stroke="#7b7f93" />

      {/* KDS path */}
      <Arrow x1={102} y1={68} x2={158} y2={68} color="#4F46E5" />
      <BOX x={158} y={46} w={130} h={44} label="Kinesis Data Streams" sub="Manage shards · Multiple consumers" stroke="#4F46E5" fill="#1a1d35" />
      <Arrow x1={290} y1={60} x2={340} y2={60} color="#4F46E5" />
      <BOX x={340} y={46} w={100} h={28} label="Consumer 1" sub="ML Model" stroke="#4F46E5" fill="#1a1d35" />
      <Arrow x1={290} y1={76} x2={340} y2={95} color="#4F46E5" />
      <BOX x={340} y={83} w={100} h={28} label="Consumer 2" sub="Audit Logger" stroke="#4F46E5" fill="#1a1d35" />
      <Label x={223} y={36} text="Multiple independent consumers" color="#4F46E5" size={9} />

      {/* Firehose path */}
      <Arrow x1={102} y1={168} x2={158} y2={168} color="#059669" />
      <BOX x={158} y={148} w={130} h={44} label="Kinesis Firehose" sub="Fully managed · Buffer &amp; deliver" stroke="#059669" fill="#0f2a1f" />
      <Arrow x1={290} y1={170} x2={340} y2={170} color="#059669" />
      <BOX x={340} y={155} w={100} h={30} label="Amazon S3" sub="Data Lake" stroke="#FF9900" fill="#1f1800" />
      <Label x={223} y={140} text="One destination · No shard management" color="#059669" size={9} />

      {/* Optional Lambda transform */}
      <BOX x={460} y={155} w={80} h={30} label="λ Transform" sub="optional" stroke="#7C3AED" fill="#1a1028" />
      <Arrow x1={442} y1={170} x2={458} y2={170} color="#7C3AED" label="" />

      {/* Labels */}
      <Label x={60} y={42} text="Streaming" color="#7b7f93" size={10} />
      <Label x={60} y={143} text="Streaming" color="#7b7f93" size={10} />

      {/* Divider */}
      <line x1={10} y1={125} x2={610} y2={125} stroke="#2a2d3e" strokeWidth="1" strokeDasharray="4,4" />
      <Label x={80} y={120} text="KDS: control &amp; fan-out" color="#4F46E5" size={9} />
      <Label x={80} y={133} text="Firehose: managed delivery" color="#059669" size={9} />
    </svg>
  );
}

/* ── Day 4: Feature Store ── */
export function FeatureStoreDiagram() {
  return (
    <svg viewBox="0 0 580 200" className="diagram-svg" aria-label="SageMaker Feature Store architecture">
      <Label x={290} y={16} text="SageMaker Feature Store — Dual Store Architecture" color="#e8eaf0" size={12} bold />

      {/* Feature Pipeline */}
      <BOX x={10} y={80} w={110} h={40} label="Feature Pipeline" sub="ETL / Processing Job" stroke="#7b7f93" />
      <Arrow x1={122} y1={100} x2={165} y2={100} color="#7C3AED" />

      {/* Feature Group */}
      <BOX x={165} y={70} w={120} h={60} label="Feature Group" sub="SageMaker Feature Store" stroke="#7C3AED" fill="#1a1028" />

      {/* Online Store */}
      <Arrow x1={287} y1={83} x2={340} y2={60} color="#059669" />
      <BOX x={340} y={40} w={110} h={38} label="Online Store" sub="DynamoDB · &lt;10ms" stroke="#059669" fill="#0f2a1f" />
      <Arrow x1={452} y1={59} x2={500} y2={59} color="#059669" />
      <BOX x={500} y={42} w={70} h={34} label="Real-Time" sub="Inference" stroke="#059669" fill="#0f2a1f" />

      {/* Offline Store */}
      <Arrow x1={287} y1={117} x2={340} y2={140} color="#4F46E5" />
      <BOX x={340} y={122} w={110} h={38} label="Offline Store" sub="S3 Parquet · Seconds" stroke="#4F46E5" fill="#1a1d35" />
      <Arrow x1={452} y1={141} x2={500} y2={141} color="#4F46E5" />
      <BOX x={500} y={124} w={70} h={34} label="Batch" sub="Training" stroke="#4F46E5" fill="#1a1d35" />

      {/* Key insight */}
      <rect x={10} y={148} width={145} height={42} rx={6} fill="#1a1d27" stroke="#2a2d3e" />
      <text x={83} y={165} textAnchor="middle" fill="#7C3AED" fontSize={10} fontWeight="700" fontFamily="system-ui,sans-serif">Eliminates Training-Serving Skew</text>
      <text x={83} y={180} textAnchor="middle" fill="#7b7f93" fontSize={9} fontFamily="system-ui,sans-serif">Same feature values, both paths</text>
    </svg>
  );
}

/* ── Day 9: Training Job Lifecycle ── */
export function TrainingJobDiagram() {
  return (
    <svg viewBox="0 0 620 180" className="diagram-svg" aria-label="SageMaker Training Job lifecycle">
      <Label x={310} y={16} text="SageMaker Training Job Lifecycle" color="#e8eaf0" size={12} bold />

      {/* Steps */}
      {[
        { x: 10,  label: "S3 Input",    sub: "Training Data",  stroke: "#FF9900" },
        { x: 120, label: "Provision",   sub: "Instance + EBS", stroke: "#4F46E5" },
        { x: 230, label: "Pull Image",  sub: "ECR Container",  stroke: "#4F46E5" },
        { x: 340, label: "Train",       sub: "Your Script",    stroke: "#7C3AED" },
        { x: 450, label: "S3 Output",   sub: "Model Artifact", stroke: "#059669" },
        { x: 545, label: "Terminate",   sub: "Instance gone",  stroke: "#DC2626" },
      ].map((s, i, arr) => (
        <g key={i}>
          <BOX x={s.x} y={60} w={100} h={44} label={s.label} sub={s.sub} stroke={s.stroke} />
          {i < arr.length - 1 && <Arrow x1={s.x + 102} y1={82} x2={arr[i+1].x - 2} y2={82} color="#2a2d3e" />}
        </g>
      ))}

      {/* File vs FastFile note */}
      <rect x={230} y={115} width={210} height={50} rx={6} fill="#1a1d27" stroke="#4F46E5" strokeWidth="1" />
      <text x={335} y={130} textAnchor="middle" fill="#4F46E5" fontSize={10} fontWeight="700" fontFamily="system-ui,sans-serif">Input Mode (affects step 1→2)</text>
      <text x={335} y={144} textAnchor="middle" fill="#7b7f93" fontSize={9} fontFamily="system-ui,sans-serif">File: download all → then train (slow start)</text>
      <text x={335} y={158} textAnchor="middle" fill="#7b7f93" fontSize={9} fontFamily="system-ui,sans-serif">FastFile: mount S3 → train immediately ✓</text>

      {/* Spot note */}
      <rect x={10} y={115} width={210} height={50} rx={6} fill="#1a1d27" stroke="#7C3AED" strokeWidth="1" />
      <text x={115} y={130} textAnchor="middle" fill="#7C3AED" fontSize={10} fontWeight="700" fontFamily="system-ui,sans-serif">Managed Spot Training</text>
      <text x={115} y={144} textAnchor="middle" fill="#7b7f93" fontSize={9} fontFamily="system-ui,sans-serif">Interrupted? → Wait → Resume</text>
      <text x={115} y={158} textAnchor="middle" fill="#7b7f93" fontSize={9} fontFamily="system-ui,sans-serif">from last checkpoint (up to 90% savings)</text>
    </svg>
  );
}

/* ── Day 12: Inference Options ── */
export function InferenceOptionsDiagram() {
  const options = [
    { label: "Real-Time", sub: "Always-on endpoint", latency: "<100ms", use: "Customer-facing API", stroke: "#4F46E5", x: 10 },
    { label: "Serverless", sub: "Pay-per-invocation", latency: "Cold start risk", use: "Sporadic traffic", stroke: "#059669", x: 160 },
    { label: "Async", sub: "Queue-based", latency: "Minutes", use: "Large payloads", stroke: "#7C3AED", x: 310 },
    { label: "Batch Transform", sub: "S3→process→S3", latency: "Hours", use: "Offline scoring", stroke: "#FF9900", x: 460 },
  ];
  return (
    <svg viewBox="0 0 610 230" className="diagram-svg" aria-label="SageMaker inference options comparison">
      <Label x={305} y={16} text="SageMaker Inference Options — Decision Guide" color="#e8eaf0" size={12} bold />
      {options.map((o) => (
        <g key={o.label}>
          <rect x={o.x} y={28} width={140} height={190} rx={8} fill="#1a1d27" stroke={o.stroke} strokeWidth="1.5" />
          <text x={o.x + 70} y={50} textAnchor="middle" fill={o.stroke} fontSize={12} fontWeight="700" fontFamily="system-ui,sans-serif">{o.label}</text>
          <text x={o.x + 70} y={66} textAnchor="middle" fill="#7b7f93" fontSize={9} fontFamily="system-ui,sans-serif">{o.sub}</text>
          <line x1={o.x + 10} y1={76} x2={o.x + 130} y2={76} stroke="#2a2d3e" strokeWidth="1" />
          <text x={o.x + 70} y={95} textAnchor="middle" fill="#e8eaf0" fontSize={10} fontWeight="600" fontFamily="system-ui,sans-serif">Latency</text>
          <text x={o.x + 70} y={110} textAnchor="middle" fill={o.stroke} fontSize={11} fontFamily="system-ui,sans-serif">{o.latency}</text>
          <line x1={o.x + 10} y1={122} x2={o.x + 130} y2={122} stroke="#2a2d3e" strokeWidth="1" />
          <text x={o.x + 70} y={140} textAnchor="middle" fill="#e8eaf0" fontSize={10} fontWeight="600" fontFamily="system-ui,sans-serif">Best For</text>
          <text x={o.x + 70} y={157} textAnchor="middle" fill="#c8ccd8" fontSize={10} fontFamily="system-ui,sans-serif">{o.use}</text>
          <line x1={o.x + 10} y1={168} x2={o.x + 130} y2={168} stroke="#2a2d3e" strokeWidth="1" />
          <text x={o.x + 70} y={186} textAnchor="middle" fill="#7b7f93" fontSize={9} fontFamily="system-ui,sans-serif">
            {o.label === "Real-Time" ? "Auto-scaling · Data Capture" :
             o.label === "Serverless" ? "Max 6GB · No instances" :
             o.label === "Async" ? "Up to 1GB · SNS notify" :
             "Spin up → score → terminate"}
          </text>
          <text x={o.x + 70} y={204} textAnchor="middle" fill="#7b7f93" fontSize={9} fontFamily="system-ui,sans-serif">
            {o.label === "Real-Time" ? "Idle cost = instance cost" :
             o.label === "Serverless" ? "Cold start on first call" :
             o.label === "Async" ? ">60s processing OK" :
             "No idle cost ✓"}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ── Day 14: SageMaker Pipelines ── */
export function PipelinesDiagram() {
  const steps = [
    { label: "Processing", sub: "Data Prep", stroke: "#4F46E5", x: 10 },
    { label: "Training",   sub: "Model Fit", stroke: "#7C3AED", x: 135 },
    { label: "Evaluation", sub: "Metrics",   stroke: "#059669", x: 260 },
    { label: "Condition",  sub: "AUC > 0.85",stroke: "#FF9900", x: 385 },
  ];
  return (
    <svg viewBox="0 0 600 220" className="diagram-svg" aria-label="SageMaker Pipelines step flow">
      <Label x={300} y={16} text="SageMaker Pipelines — Typical ML Workflow" color="#e8eaf0" size={12} bold />

      {/* EventBridge trigger */}
      <BOX x={10} y={35} w={100} h={34} label="EventBridge" sub="New S3 data" stroke="#FF9900" fill="#1f1800" />
      <Arrow x1={112} y1={52} x2={135} y2={52} color="#FF9900" label="trigger" />

      {/* Pipeline steps */}
      {steps.map((s, i) => (
        <g key={s.label}>
          <BOX x={s.x + 125} y={35} w={110} h={34} label={s.label} sub={s.sub} stroke={s.stroke} />
          {i < steps.length - 1 && <Arrow x1={s.x + 237} y1={52} x2={steps[i+1].x + 127} y2={52} color="#2a2d3e" />}
        </g>
      ))}

      {/* Condition branches */}
      <Arrow x1={512} y1={58} x2={540} y2={90} color="#059669" />
      <BOX x={490} y={90} w={100} h={30} label="Register" sub="Model Registry" stroke="#059669" fill="#0f2a1f" />

      <Arrow x1={512} y1={62} x2={540} y2={28} color="#DC2626" />
      <BOX x={490} y={15} w={100} h={28} label="Fail / Alert" sub="Skip deploy" stroke="#DC2626" fill="#1f0a0a" />

      <Label x={545} y={88} text="PASS" color="#059669" size={10} bold />
      <Label x={545} y={26} text="FAIL" color="#DC2626" size={10} bold />

      {/* Property file note */}
      <rect x={255} y={85} width={135} height={32} rx={5} fill="#1a1d27" stroke="#059669" strokeWidth="1" />
      <text x={323} y={98} textAnchor="middle" fill="#059669" fontSize={9} fontWeight="700" fontFamily="system-ui,sans-serif">PropertyFile: metrics.json</text>
      <text x={323} y={110} textAnchor="middle" fill="#7b7f93" fontSize={9} fontFamily="system-ui,sans-serif">{"{'validation_auc': 0.87}"}</text>
      <Arrow x1={323} y1={85} x2={415} y2={70} color="#059669" />

      {/* Lineage note */}
      <rect x={10} y={145} width={470} height={32} rx={5} fill="#1a1d27" stroke="#2a2d3e" />
      <text x={245} y={158} textAnchor="middle" fill="#7b7f93" fontSize={10} fontFamily="system-ui,sans-serif">Each execution auto-creates a SageMaker Experiments Trial for lineage tracking</text>
      <text x={245} y={170} textAnchor="middle" fill="#7b7f93" fontSize={10} fontFamily="system-ui,sans-serif">Pipeline Parameters make this reusable across dev / staging / prod environments</text>
    </svg>
  );
}

/* ── Day 16: Model Monitor ── */
export function ModelMonitorDiagram() {
  return (
    <svg viewBox="0 0 600 210" className="diagram-svg" aria-label="SageMaker Model Monitor setup flow">
      <Label x={300} y={16} text="SageMaker Model Monitor — Setup &amp; Automated Response" color="#e8eaf0" size={12} bold />

      {/* Step 1: Data Capture */}
      <BOX x={10} y={40} w={120} h={40} label="① Data Capture" sub="10–100% sampling" stroke="#4F46E5" />
      <Arrow x1={132} y1={60} x2={165} y2={60} color="#4F46E5" />
      <BOX x={165} y={40} w={80} h={40} label="S3 Capture" sub="requests + responses" stroke="#FF9900" fill="#1f1800" />

      {/* Step 2: Baseline */}
      <BOX x={10} y={110} w={120} h={40} label="② Baseline Job" sub="on training data" stroke="#7C3AED" />
      <Arrow x1={132} y1={130} x2={165} y2={130} color="#7C3AED" />
      <BOX x={165} y={110} w={80} h={40} label="Constraints" sub="statistics.json" stroke="#7C3AED" fill="#1a1028" />

      {/* Step 3: Monitor Schedule */}
      <Arrow x1={247} y1={60} x2={290} y2={60} color="#059669" />
      <Arrow x1={247} y1={130} x2={290} y2={100} color="#7C3AED" />
      <BOX x={290} y={45} w={110} h={60} label="③ Monitor Schedule" sub="hourly / daily" stroke="#059669" fill="#0f2a1f" />

      {/* Violations */}
      <Arrow x1={402} y1={75} x2={435} y2={75} color="#DC2626" />
      <BOX x={435} y={55} w={90} h={40} label="CloudWatch" sub="Constraint violation" stroke="#DC2626" fill="#1f0a0a" />

      {/* Alarm → EventBridge → Pipeline */}
      <Arrow x1={527} y1={75} x2={570} y2={75} color="#DC2626" />
      <BOX x={545} y={55} w={50} h={40} label="Alarm" sub="fires" stroke="#DC2626" fill="#1f0a0a" />

      <Arrow x1={570} y1={95} x2={570} y2={120} color="#FF9900" />
      <BOX x={520} y={120} w={100} h={36} label="EventBridge" sub="→ Pipeline retrain" stroke="#FF9900" fill="#1f1800" />

      {/* Monitor types legend */}
      <rect x={10} y={165} width={500} height={36} rx={6} fill="#1a1d27" stroke="#2a2d3e" />
      <text x={260} y={178} textAnchor="middle" fill="#e8eaf0" fontSize={10} fontWeight="700" fontFamily="system-ui,sans-serif">4 Monitor Types</text>
      <text x={260} y={193} textAnchor="middle" fill="#7b7f93" fontSize={9} fontFamily="system-ui,sans-serif">Data Quality · Model Quality (needs GT labels) · Bias Drift · Feature Attribution Drift</text>
    </svg>
  );
}

/* ── Day 17: Security Layers ── */
export function SecurityLayersDiagram() {
  const layers = [
    { label: "IAM Execution Role",        sub: "No access keys — temporary credentials via IMDS", stroke: "#4F46E5", y: 35 },
    { label: "VPC + Private Subnets",     sub: "No internet gateway · No NAT",                    stroke: "#7C3AED", y: 80 },
    { label: "VPC Endpoints (PrivateLink)",sub: "SageMaker API · S3 Gateway · ECR",               stroke: "#059669", y: 125 },
    { label: "Network Isolation Mode",    sub: "Containers cannot make outbound calls",            stroke: "#DC2626", y: 170 },
    { label: "KMS Customer Managed Key",  sub: "Training volume · Model artifacts · Inter-container", stroke: "#FF9900", y: 215 },
  ];
  return (
    <svg viewBox="0 0 600 265" className="diagram-svg" aria-label="SageMaker security layers">
      <Label x={300} y={18} text="SageMaker Security Architecture — Defense in Depth" color="#e8eaf0" size={12} bold />
      {layers.map((l, i) => (
        <g key={l.label}>
          <rect x={10 + i * 3} y={l.y} width={580 - i * 6} height={38} rx={6} fill="#1a1d27" stroke={l.stroke} strokeWidth="1.5" />
          <text x={300} y={l.y + 14} textAnchor="middle" fill={l.stroke} fontSize={11} fontWeight="700" fontFamily="system-ui,sans-serif">{l.label}</text>
          <text x={300} y={l.y + 28} textAnchor="middle" fill="#7b7f93" fontSize={9} fontFamily="system-ui,sans-serif">{l.sub}</text>
        </g>
      ))}
    </svg>
  );
}

/* Map from day number to diagram component */
export const diagramByDay = {
  1: IngestionDiagram,
  4: FeatureStoreDiagram,
  9: TrainingJobDiagram,
  12: InferenceOptionsDiagram,
  14: PipelinesDiagram,
  16: ModelMonitorDiagram,
  17: SecurityLayersDiagram,
};
