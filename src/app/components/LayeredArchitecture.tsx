import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Monitor, 
  Brain, 
  Users, 
  Database, 
  Shield, 
  Activity,
  MessageSquare,
  Bot,
  FileCheck,
  BadgeDollarSign,
  FileText,
  TrendingUp,
  Lock,
  Eye
} from 'lucide-react';

export default function LayeredArchitecture() {
  const layers = [
    {
      name: 'Presentation Layer',
      color: 'from-blue-500 to-blue-600',
      icon: Monitor,
      components: [
        { name: 'Web / Chat Interface', tech: 'React / Streamlit', icon: MessageSquare, desc: 'Responsive conversational UI with real-time updates' },
        { name: 'Mobile Interface', tech: 'Progressive Web App', icon: Monitor, desc: 'Mobile-first design for customer accessibility' }
      ]
    },
    {
      name: 'Orchestration Layer',
      color: 'from-purple-500 to-purple-600',
      icon: Brain,
      components: [
        { name: 'Cognitive Master Agent', tech: 'LangGraph', icon: Brain, desc: 'Intelligent routing and workflow orchestration' },
        { name: 'State Management', tech: 'LangGraph State', icon: Activity, desc: 'Distributed session and conversation state' }
      ]
    },
    {
      name: 'Specialized Agent Layer',
      color: 'from-indigo-500 to-indigo-600',
      icon: Users,
      components: [
        { name: 'Sales & Persuasion Agent', tech: 'NLP + Sentiment Analysis', icon: TrendingUp, desc: 'Intent detection, sentiment analysis, personalized persuasion' },
        { name: 'Verification Agent', tech: 'CRM Integration + ML', icon: FileCheck, desc: 'KYC verification with confidence scoring' },
        { name: 'Underwriting Agent', tech: 'ML + Rule Engine', icon: BadgeDollarSign, desc: 'Risk assessment with explainable ML models' },
        { name: 'Offer Generation Agent', tech: 'Dynamic Pricing Models', icon: BadgeDollarSign, desc: 'Personalized loan offers based on risk profile' },
        { name: 'Sanction Letter Agent', tech: 'PDF Gen + E-Signature', icon: FileText, desc: 'Automated document generation and e-signature' },
        { name: 'Feedback & Learning Agent', tech: 'ML Optimization', icon: TrendingUp, desc: 'Continuous improvement from customer interactions' }
      ]
    },
    {
      name: 'Data & Intelligence Layer',
      color: 'from-green-500 to-green-600',
      icon: Database,
      components: [
        { name: 'Vector Database', tech: 'Pinecone / Chroma', icon: Database, desc: 'Semantic search for documents and customer history' },
        { name: 'Relational Database', tech: 'PostgreSQL', icon: Database, desc: 'Transactional data and loan records' },
        { name: 'ML Model Registry', tech: 'MLflow', icon: Bot, desc: 'Versioned models with A/B testing capability' },
        { name: 'Feature Store', tech: 'Feast', icon: Database, desc: 'Real-time and batch feature serving' }
      ]
    },
    {
      name: 'Security & Compliance Layer',
      color: 'from-red-500 to-red-600',
      icon: Shield,
      components: [
        { name: 'AI Guardrails', tech: 'Ethical AI Framework', icon: Shield, desc: 'Bias detection, fairness monitoring, compliance checks' },
        { name: 'Data Sandbox', tech: 'Zero Data Leakage', icon: Lock, desc: 'Isolated execution environment for AI agents' },
        { name: 'Audit Logger', tech: 'Immutable Logs', icon: FileText, desc: 'Complete audit trail for regulatory compliance' }
      ]
    },
    {
      name: 'Monitoring & Observability',
      color: 'from-orange-500 to-orange-600',
      icon: Activity,
      components: [
        { name: 'Metrics Collection', tech: 'Prometheus', icon: Activity, desc: 'Real-time performance and business metrics' },
        { name: 'Visualization', tech: 'Grafana', icon: Eye, desc: 'Dashboards for agents, latency, and throughput' },
        { name: 'Distributed Tracing', tech: 'Jaeger', icon: Activity, desc: 'End-to-end request tracing across agents' },
        { name: 'Log Aggregation', tech: 'ELK Stack', icon: FileText, desc: 'Centralized logging and search' }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-700 to-slate-800 text-white p-6 rounded-lg">
        <h3 className="text-white mb-2">Layered Architecture Pattern</h3>
        <p className="text-slate-300">
          The system follows a clean layered architecture with clear separation of concerns. 
          Each layer has specific responsibilities and communicates through well-defined interfaces, 
          ensuring modularity, testability, and independent scalability.
        </p>
      </div>

      {layers.map((layer, index) => (
        <Card key={index} className="border-slate-200 overflow-hidden">
          <CardHeader className={`bg-gradient-to-r ${layer.color} text-white`}>
            <div className="flex items-center gap-3">
              <layer.icon className="w-6 h-6" />
              <CardTitle className="text-white">
                Layer {index + 1}: {layer.name}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {layer.components.map((component, compIndex) => (
                <div 
                  key={compIndex} 
                  className="p-4 bg-slate-50 rounded-lg border border-slate-200 hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-white rounded-lg border border-slate-200">
                      <component.icon className="w-5 h-5 text-slate-700" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-slate-900">{component.name}</h4>
                      </div>
                      <Badge variant="outline" className="text-xs mb-2">
                        {component.tech}
                      </Badge>
                      <p className="text-sm text-slate-600">{component.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-slate-900">Inter-Layer Communication</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-slate-700">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span><strong>Presentation → Orchestration:</strong> REST APIs / WebSocket for real-time updates</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
              <span><strong>Orchestration → Agents:</strong> Event-driven messaging (RabbitMQ / Kafka)</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <div className="w-2 h-2 bg-green-600 rounded-full"></div>
              <span><strong>Agents → Data Layer:</strong> Connection pooling with read replicas</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <div className="w-2 h-2 bg-red-600 rounded-full"></div>
              <span><strong>Security Layer:</strong> Cross-cutting concerns via middleware and interceptors</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}