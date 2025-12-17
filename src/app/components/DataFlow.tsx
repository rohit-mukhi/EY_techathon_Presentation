import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowDown, Database, Lock, Activity, RefreshCw } from 'lucide-react';

export default function DataFlow() {
  const dataFlowStages = [
    {
      stage: 'Input Validation',
      description: 'Request sanitization and schema validation',
      security: 'SQL injection prevention, XSS filtering'
    },
    {
      stage: 'Authentication',
      description: 'JWT token verification and session validation',
      security: 'OAuth 2.0 / SAML integration'
    },
    {
      stage: 'Master Agent Routing',
      description: 'LangGraph determines workflow path',
      security: 'Role-based agent access control'
    },
    {
      stage: 'Agent Execution',
      description: 'Specialized agents process in parallel',
      security: 'Sandboxed execution environment'
    },
    {
      stage: 'Data Persistence',
      description: 'Write to PostgreSQL + Vector DB',
      security: 'Encryption at rest (AES-256)'
    },
    {
      stage: 'Response Assembly',
      description: 'Aggregate results and format response',
      security: 'PII masking and data minimization'
    }
  ];

  const dataSources = [
    {
      name: 'Customer Data',
      type: 'PostgreSQL',
      access: 'Read/Write',
      retention: '7 years',
      encryption: 'AES-256',
      backup: 'Daily incremental'
    },
    {
      name: 'Vector Embeddings',
      type: 'Pinecone/Chroma',
      access: 'Read-heavy',
      retention: 'Rolling 90 days',
      encryption: 'TLS in transit',
      backup: 'Snapshot weekly'
    },
    {
      name: 'ML Models',
      type: 'MLflow Registry',
      access: 'Read-only (agents)',
      retention: 'Last 5 versions',
      encryption: 'Model signing',
      backup: 'Version controlled'
    },
    {
      name: 'Audit Logs',
      type: 'Immutable Store',
      access: 'Append-only',
      retention: 'Indefinite',
      encryption: 'Cryptographic hash',
      backup: 'Real-time replication'
    }
  ];

  const feedbackLoop = [
    { step: 'User Interaction', desc: 'Customer completes loan application' },
    { step: 'Outcome Capture', desc: 'Approval/rejection + customer satisfaction score' },
    { step: 'Feature Engineering', desc: 'Extract signals (e.g., response time, objection types)' },
    { step: 'Model Retraining', desc: 'Periodic batch training on aggregated data' },
    { step: 'A/B Testing', desc: 'Gradual rollout of new model versions' },
    { step: 'Performance Monitoring', desc: 'Track accuracy, bias, and fairness metrics' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-700 to-teal-700 text-white p-6 rounded-lg">
        <h3 className="text-white mb-2">End-to-End Data Flow</h3>
        <p className="text-green-100">
          Data flows through multiple layers with strict security controls at each stage. 
          Real-time processing for customer-facing operations, asynchronous batch processing 
          for analytics and model training. All data access is logged for compliance auditing.
        </p>
      </div>

      {/* Request Processing Pipeline */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-slate-900">Request Processing Pipeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {dataFlowStages.map((stage, index) => (
              <div key={index}>
                <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline">{index + 1}</Badge>
                    <span className="text-slate-900">{stage.stage}</span>
                  </div>
                  <div className="text-sm text-slate-700 mb-1">{stage.description}</div>
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Lock className="w-3 h-3" />
                    {stage.security}
                  </div>
                </div>
                {index < dataFlowStages.length - 1 && (
                  <div className="flex justify-center my-2">
                    <ArrowDown className="w-4 h-4 text-slate-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
            <div className="text-sm text-green-800">
              <strong>Total End-to-End Latency:</strong> ~300-700ms (well within target)
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Sources & Storage */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-slate-900">Data Sources & Storage Strategy</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dataSources.map((source, index) => (
              <div key={index} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex items-center gap-2 mb-3">
                  <Database className="w-5 h-5 text-slate-700" />
                  <h4 className="text-slate-900">{source.name}</h4>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Type:</span>
                    <Badge variant="outline">{source.type}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Access:</span>
                    <span className="text-slate-700">{source.access}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Retention:</span>
                    <span className="text-slate-700">{source.retention}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Encryption:</span>
                    <span className="text-slate-700">{source.encryption}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Backup:</span>
                    <span className="text-slate-700">{source.backup}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Data Access Patterns */}
      <Card className="border-slate-200 bg-slate-50">
        <CardHeader>
          <CardTitle className="text-slate-900">Data Access Patterns</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg border border-slate-200">
              <h4 className="text-slate-900 mb-2">Real-Time Queries</h4>
              <p className="text-sm text-slate-600 mb-2">
                Customer interactions, KYC verification, risk scoring
              </p>
              <div className="text-xs text-slate-500">Pattern: Read-heavy, low latency</div>
            </div>
            
            <div className="p-4 bg-white rounded-lg border border-slate-200">
              <h4 className="text-slate-900 mb-2">Batch Processing</h4>
              <p className="text-sm text-slate-600 mb-2">
                Model retraining, analytics, compliance reporting
              </p>
              <div className="text-xs text-slate-500">Pattern: Scheduled ETL jobs</div>
            </div>
            
            <div className="p-4 bg-white rounded-lg border border-slate-200">
              <h4 className="text-slate-900 mb-2">Stream Processing</h4>
              <p className="text-sm text-slate-600 mb-2">
                Fraud detection, anomaly detection, real-time dashboards
              </p>
              <div className="text-xs text-slate-500">Pattern: Apache Kafka + Flink</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Continuous Learning Feedback Loop */}
      <Card className="border-blue-200">
        <CardHeader className="bg-blue-50 border-b border-blue-200">
          <div className="flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-blue-700" />
            <CardTitle className="text-slate-900">Continuous Learning Feedback Loop</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-3">
            {feedbackLoop.map((item, index) => (
              <div key={index}>
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full text-blue-700 flex-shrink-0">
                    {index + 1}
                  </div>
                  <div>
                    <div className="text-slate-900 mb-1">{item.step}</div>
                    <div className="text-sm text-slate-600">{item.desc}</div>
                  </div>
                </div>
                {index < feedbackLoop.length - 1 && (
                  <div className="flex justify-center my-2">
                    <ArrowDown className="w-4 h-4 text-blue-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-sm text-blue-800">
              <strong>Learning Cycle:</strong> Models retrained weekly with incremental updates. 
              A/B testing ensures new versions don't degrade performance before full deployment.
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Security & Privacy */}
      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="text-slate-900">Data Security & Privacy Controls</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { title: 'Encryption', desc: 'TLS 1.3 in transit, AES-256 at rest' },
              { title: 'Access Control', desc: 'RBAC with least privilege principle' },
              { title: 'Data Masking', desc: 'PII tokenization for non-production' },
              { title: 'Audit Logging', desc: 'All data access logged immutably' },
              { title: 'GDPR Compliance', desc: 'Right to erasure, data portability' },
              { title: 'Zero Trust', desc: 'Every request authenticated & authorized' }
            ].map((item, index) => (
              <div key={index} className="p-3 bg-white rounded-lg border border-red-200">
                <div className="flex items-center gap-2 mb-1">
                  <Lock className="w-4 h-4 text-red-700" />
                  <div className="text-slate-900">{item.title}</div>
                </div>
                <div className="text-sm text-slate-600">{item.desc}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}