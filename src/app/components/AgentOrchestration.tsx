import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  ArrowDown, 
  Brain, 
  MessageSquare, 
  Shield, 
  CheckCircle, 
  DollarSign,
  FileText,
  TrendingUp,
  AlertCircle,
  Users
} from 'lucide-react';

export default function AgentOrchestration() {
  const workflow = [
    {
      step: 1,
      agent: 'User',
      action: 'Loan Inquiry',
      description: 'Customer initiates loan request via chat',
      icon: Users,
      color: 'bg-slate-100 text-slate-700'
    },
    {
      step: 2,
      agent: 'Master Orchestrator',
      action: 'Intent Classification',
      description: 'Routes to Sales & Persuasion Agent',
      icon: Brain,
      color: 'bg-purple-100 text-purple-700'
    },
    {
      step: 3,
      agent: 'Sales Agent',
      action: 'Sentiment Analysis',
      description: 'Analyzes intent, builds rapport, gathers requirements',
      icon: MessageSquare,
      color: 'bg-blue-100 text-blue-700'
    },
    {
      step: 4,
      agent: 'Verification Agent',
      action: 'KYC Check',
      description: 'Validates identity with 95%+ confidence score',
      icon: Shield,
      color: 'bg-green-100 text-green-700'
    },
    {
      step: 5,
      agent: 'Underwriting Agent',
      action: 'Risk Scoring',
      description: 'ML-based credit assessment with explainability',
      icon: CheckCircle,
      color: 'bg-indigo-100 text-indigo-700'
    },
    {
      step: 6,
      agent: 'Offer Agent',
      action: 'Dynamic Pricing',
      description: 'Generates personalized loan offer',
      icon: DollarSign,
      color: 'bg-orange-100 text-orange-700'
    },
    {
      step: 7,
      agent: 'Sanction Agent',
      action: 'Document Generation',
      description: 'Creates sanction letter with e-signature',
      icon: FileText,
      color: 'bg-teal-100 text-teal-700'
    },
    {
      step: 8,
      agent: 'Learning Agent',
      action: 'Feedback Collection',
      description: 'Captures user feedback for continuous improvement',
      icon: TrendingUp,
      color: 'bg-pink-100 text-pink-700'
    }
  ];

  const orchestrationFeatures = [
    {
      title: 'Intelligent Routing',
      description: 'Master agent uses LangGraph state machines to route requests based on context, priority, and agent availability',
      icon: Brain
    },
    {
      title: 'Parallel Processing',
      description: 'Independent agents (e.g., KYC + Credit Bureau) execute in parallel to minimize latency',
      icon: AlertCircle
    },
    {
      title: 'Fallback Mechanisms',
      description: 'Human-in-the-loop escalation when confidence score < 80% or anomalies detected',
      icon: Users
    },
    {
      title: 'State Persistence',
      description: 'Conversation state managed by LangGraph for resumable workflows across sessions',
      icon: Shield
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white p-6 rounded-lg">
        <h3 className="text-white mb-2">Multi-Agent Orchestration</h3>
        <p className="text-purple-100">
          The Cognitive Master Agent acts as the central orchestrator, using LangGraph to manage 
          workflow execution, agent communication, and decision routing. Each specialized agent operates 
          independently with well-defined inputs/outputs, enabling horizontal scaling and fault isolation.
        </p>
      </div>

      {/* Workflow Diagram */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-slate-900">Request Flow & Agent Interaction</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {workflow.map((item, index) => (
              <div key={index}>
                <div className="flex items-center gap-4">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${item.color}`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-xs">Step {item.step}</Badge>
                      <span className="text-slate-900">{item.agent}</span>
                    </div>
                    <div className="text-slate-700">{item.action}</div>
                    <div className="text-sm text-slate-600 mt-1">{item.description}</div>
                  </div>
                </div>
                {index < workflow.length - 1 && (
                  <div className="flex justify-center my-2">
                    <ArrowDown className="w-5 h-5 text-slate-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Orchestration Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {orchestrationFeatures.map((feature, index) => (
          <Card key={index} className="border-slate-200">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <feature.icon className="w-5 h-5 text-purple-700" />
                </div>
                <div>
                  <h4 className="text-slate-900 mb-1">{feature.title}</h4>
                  <p className="text-sm text-slate-600">{feature.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Agent Communication Protocol */}
      <Card className="border-slate-200 bg-slate-50">
        <CardHeader>
          <CardTitle className="text-slate-900">Agent-to-Agent Communication</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-white rounded-lg border border-slate-200">
              <h4 className="text-slate-900 mb-2">Synchronous (REST/gRPC)</h4>
              <p className="text-sm text-slate-600">
                Used for critical path operations requiring immediate response (e.g., KYC validation, risk scoring)
              </p>
              <div className="mt-2 text-xs text-slate-500">Latency Target: {'<'} 200ms</div>
            </div>
            
            <div className="p-4 bg-white rounded-lg border border-slate-200">
              <h4 className="text-slate-900 mb-2">Asynchronous (Event-Driven)</h4>
              <p className="text-sm text-slate-600">
                Used for non-blocking tasks (e.g., feedback processing, document generation, model retraining)
              </p>
              <div className="mt-2 text-xs text-slate-500">Message Broker: RabbitMQ / Apache Kafka</div>
            </div>

            <div className="p-4 bg-white rounded-lg border border-slate-200">
              <h4 className="text-slate-900 mb-2">State Sharing</h4>
              <p className="text-sm text-slate-600">
                Agents access shared conversation context via LangGraph state management with session persistence
              </p>
              <div className="mt-2 text-xs text-slate-500">State Synchronization: Real-time across agents</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Error Handling */}
      <Card className="border-orange-200 bg-orange-50">
        <CardHeader>
          <CardTitle className="text-slate-900">Fault Tolerance & Resilience</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 bg-white rounded-lg border border-orange-200">
              <div className="text-slate-900 mb-1">Circuit Breaker</div>
              <div className="text-sm text-slate-600">Auto-retry with exponential backoff</div>
            </div>
            <div className="p-3 bg-white rounded-lg border border-orange-200">
              <div className="text-slate-900 mb-1">Graceful Degradation</div>
              <div className="text-sm text-slate-600">Fallback to rule-based systems</div>
            </div>
            <div className="p-3 bg-white rounded-lg border border-orange-200">
              <div className="text-slate-900 mb-1">Human Escalation</div>
              <div className="text-sm text-slate-600">Queue for manual review</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}