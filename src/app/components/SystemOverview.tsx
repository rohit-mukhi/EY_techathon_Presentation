import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle2, Target, Zap, Shield, TrendingUp, Users } from 'lucide-react';

export default function SystemOverview() {
  const objectives = [
    {
      icon: Users,
      title: 'Customer Interaction',
      description: 'Conversational AI interface for loan inquiries with natural language understanding',
      color: 'bg-blue-100 text-blue-700'
    },
    {
      icon: Zap,
      title: 'Multi-Agent Orchestration',
      description: 'Cognitive master agent coordinating specialized AI agents via LangGraph',
      color: 'bg-purple-100 text-purple-700'
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      description: 'Anomaly detection, ethical AI guardrails, and zero data leakage',
      color: 'bg-green-100 text-green-700'
    },
    {
      icon: TrendingUp,
      title: 'Continuous Learning',
      description: 'Feedback loops to improve persuasion, decisions, and customer experience',
      color: 'bg-orange-100 text-orange-700'
    }
  ];

  const capabilities = [
    'End-to-end loan lifecycle automation',
    'KYC verification with confidence scoring',
    'AI-driven underwriting with explainability',
    'Dynamic offer generation & pricing',
    'Digital sanction letter with e-signature',
    'Real-time risk scoring with ML models',
    'Sentiment analysis & persuasion optimization',
    'Horizontal scalability & fault tolerance'
  ];

  const techStack = [
    { category: 'Orchestration', tech: 'LangGraph', color: 'purple' },
    { category: 'ML Models', tech: 'NLP + Tree-based Models', color: 'blue' },
    { category: 'Vector DB', tech: 'Pinecone / Chroma', color: 'green' },
    { category: 'Database', tech: 'PostgreSQL', color: 'indigo' },
    { category: 'Monitoring', tech: 'Prometheus + Grafana', color: 'orange' },
    { category: 'Security', tech: 'AI Guardrails', color: 'red' }
  ];

  return (
    <div className="space-y-6">
      {/* Challenge Context */}
      <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Target className="w-6 h-6" />
            <CardTitle className="text-white">Challenge II: Banking, Financial Services, and Insurance (BFSI)</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="text-white mb-2">About the Business</h4>
            <p className="text-indigo-50">
              A large-scale Non-Banking Financial Company (NBFC) with pan-India presence offers personal loans, 
              home loans, auto loans, and more. To drive revenue growth from existing customers and prospects, 
              the NBFC aims to deploy an intelligent web-based chatbot that serves as a digital sales assistant 
              for personal loan distribution.
            </p>
          </div>
          <div className="pt-3 border-t border-indigo-400">
            <h4 className="text-white mb-2">Problem Statement</h4>
            <p className="text-indigo-50">
              The NBFC seeks to <strong>improve sales success rates</strong> for personal loans through an AI-driven 
              conversational approach that simulates a human-like sales process. The solution must feature a 
              <strong> Master Agent (Agentic AI Controller)</strong> that coordinates multiple Worker AI agents 
              to handle the end-to-end loan sales journey — from personalized customer engagement and KYC verification 
              to credit evaluation, approval, and sanction letter generation.
            </p>
          </div>
          <div className="pt-3 border-t border-indigo-400">
            <h4 className="text-white mb-2">Our Solution</h4>
            <p className="text-indigo-50">
              An enterprise-grade, multi-agent AI platform orchestrated by LangGraph that delivers a 
              <strong> scalable, secure, and explainable</strong> loan processing experience. The Master Agent 
              intelligently routes conversations and tasks to specialized Worker Agents, ensuring compliance, 
              ethical AI behavior, and continuous learning from customer feedback.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Core Objectives */}
      <div>
        <h3 className="mb-4 text-slate-900">Core Objectives</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {objectives.map((obj, index) => (
            <Card key={index} className="border-slate-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${obj.color}`}>
                    <obj.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-slate-900 mb-1">{obj.title}</h4>
                    <p className="text-sm text-slate-600">{obj.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Key Capabilities */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-slate-900">Key Capabilities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {capabilities.map((capability, index) => (
              <div key={index} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">{capability}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Technology Stack */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-slate-900">Technology Stack</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {techStack.map((item, index) => (
              <div key={index} className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg border border-slate-200">
                <span className="text-slate-600">{item.category}:</span>
                <Badge variant="outline" className={`bg-${item.color}-50 text-${item.color}-700 border-${item.color}-200`}>
                  {item.tech}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Non-Functional Requirements */}
      <Card className="border-slate-200 bg-slate-50">
        <CardHeader>
          <CardTitle className="text-slate-900">Non-Functional Requirements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Availability', value: '99.9% uptime' },
              { label: 'Latency', value: '< 200ms' },
              { label: 'Scalability', value: 'Horizontal' },
              { label: 'Explainability', value: 'Full audit trail' }
            ].map((req, index) => (
              <div key={index} className="text-center p-3 bg-white rounded-lg border border-slate-200">
                <div className="text-slate-900">{req.label}</div>
                <div className="text-sm text-slate-600 mt-1">{req.value}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}