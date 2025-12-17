import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Cloud, Server, Database, Lock, Activity, Boxes, GitBranch, Zap } from 'lucide-react';

export default function DeploymentArchitecture() {
  const cloudComponents = [
    {
      layer: 'Edge Layer',
      icon: Zap,
      color: 'bg-yellow-100 text-yellow-700',
      components: [
        { name: 'CloudFront CDN', desc: 'Static assets, global edge caching' },
        { name: 'WAF', desc: 'DDoS protection, rate limiting' },
        { name: 'API Gateway', desc: 'Request routing, throttling, API versioning' }
      ]
    },
    {
      layer: 'Application Layer',
      icon: Server,
      color: 'bg-blue-100 text-blue-700',
      components: [
        { name: 'ECS Fargate', desc: 'Containerized master agent (auto-scaling)' },
        { name: 'Lambda Functions', desc: 'Specialized agents as serverless functions' },
        { name: 'Load Balancer', desc: 'ALB with health checks and SSL termination' }
      ]
    },
    {
      layer: 'Data Layer',
      icon: Database,
      color: 'bg-green-100 text-green-700',
      components: [
        { name: 'RDS PostgreSQL', desc: 'Multi-AZ deployment with read replicas' },
        { name: 'S3', desc: 'Document storage, model artifacts' },
        { name: 'DynamoDB', desc: 'Session state and real-time data' }
      ]
    },
    {
      layer: 'Security Layer',
      icon: Lock,
      color: 'bg-red-100 text-red-700',
      components: [
        { name: 'AWS Secrets Manager', desc: 'API keys, DB credentials rotation' },
        { name: 'KMS', desc: 'Envelope encryption for sensitive data' },
        { name: 'IAM Roles', desc: 'Fine-grained access control' }
      ]
    },
    {
      layer: 'Observability',
      icon: Activity,
      color: 'bg-purple-100 text-purple-700',
      components: [
        { name: 'CloudWatch', desc: 'Logs, metrics, alarms' },
        { name: 'X-Ray', desc: 'Distributed tracing' },
        { name: 'Prometheus + Grafana', desc: 'Custom metrics and dashboards' }
      ]
    }
  ];

  const scalingStrategies = [
    {
      component: 'Master Agent (ECS)',
      strategy: 'Horizontal Pod Autoscaler',
      trigger: 'CPU > 70% or Request Queue > 100',
      minReplicas: 3,
      maxReplicas: 20
    },
    {
      component: 'Specialized Agents (Lambda)',
      strategy: 'Concurrent Execution',
      trigger: 'On-demand invocation',
      minReplicas: 0,
      maxReplicas: 1000
    },
    {
      component: 'PostgreSQL (RDS)',
      strategy: 'Read Replicas',
      trigger: 'Read IOPS > 80%',
      minReplicas: 2,
      maxReplicas: 5
    }
  ];

  const cicdPipeline = [
    { stage: 'Code Commit', tool: 'GitHub', action: 'Developer pushes code' },
    { stage: 'Build', tool: 'GitHub Actions', action: 'Run tests, build Docker image' },
    { stage: 'Security Scan', tool: 'Snyk / Trivy', action: 'Vulnerability scanning' },
    { stage: 'Staging Deploy', tool: 'AWS CodeDeploy', action: 'Deploy to staging environment' },
    { stage: 'Integration Tests', tool: 'Playwright', action: 'Run E2E tests' },
    { stage: 'Production Deploy', tool: 'Blue/Green', action: 'Zero-downtime rollout' },
    { stage: 'Monitoring', tool: 'Grafana', action: 'Track SLIs and error rates' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-700 to-cyan-700 text-white p-6 rounded-lg">
        <h3 className="text-white mb-2">Cloud-Native Deployment</h3>
        <p className="text-blue-100">
          The platform is designed for AWS with multi-region active-active deployment. 
          Containerized microservices enable horizontal scaling, while serverless functions 
          handle variable workloads cost-effectively. Infrastructure as Code (Terraform) 
          ensures reproducible deployments.
        </p>
      </div>

      {/* Cloud Architecture Layers */}
      {cloudComponents.map((layer, index) => (
        <Card key={index} className="border-slate-200">
          <CardHeader className="bg-slate-50 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${layer.color}`}>
                <layer.icon className="w-5 h-5" />
              </div>
              <CardTitle className="text-slate-900">{layer.layer}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {layer.components.map((comp, compIndex) => (
                <div key={compIndex} className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="text-slate-900 mb-1">{comp.name}</div>
                  <div className="text-sm text-slate-600">{comp.desc}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Scaling Strategy */}
      <Card className="border-slate-200">
        <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Boxes className="w-5 h-5 text-green-700" />
            <CardTitle className="text-slate-900">Auto-Scaling Configuration</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-3 text-slate-900">Component</th>
                  <th className="text-left p-3 text-slate-900">Strategy</th>
                  <th className="text-left p-3 text-slate-900">Trigger</th>
                  <th className="text-left p-3 text-slate-900">Min</th>
                  <th className="text-left p-3 text-slate-900">Max</th>
                </tr>
              </thead>
              <tbody>
                {scalingStrategies.map((strategy, index) => (
                  <tr key={index} className="border-t border-slate-200">
                    <td className="p-3 text-slate-900">{strategy.component}</td>
                    <td className="p-3 text-slate-700">{strategy.strategy}</td>
                    <td className="p-3 text-sm text-slate-600">{strategy.trigger}</td>
                    <td className="p-3">
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        {strategy.minReplicas}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <Badge variant="outline" className="bg-orange-50 text-orange-700">
                        {strategy.maxReplicas}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-sm text-blue-800">
              <strong>Cost Optimization:</strong> Lambda functions scale to zero during idle periods. 
              RDS uses reserved instances for baseline capacity with on-demand for peaks.
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CI/CD Pipeline */}
      <Card className="border-slate-200">
        <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <GitBranch className="w-5 h-5 text-indigo-700" />
            <CardTitle className="text-slate-900">CI/CD Pipeline</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-2">
            {cicdPipeline.map((stage, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex items-center justify-center w-8 h-8 bg-indigo-100 rounded-full text-indigo-700 flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="text-slate-900">{stage.stage}</div>
                  <div className="text-sm text-slate-600">{stage.action}</div>
                </div>
                <Badge variant="outline" className="text-xs">{stage.tool}</Badge>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
            <div className="text-sm text-green-800">
              <strong>Deployment Time:</strong> ~15 minutes from commit to production (with automated rollback on failure)
            </div>
          </div>
        </CardContent>
      </Card>

      {/* High Availability */}
      <Card className="border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="text-slate-900">High Availability & Disaster Recovery</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white rounded-lg border border-green-200">
              <h4 className="text-slate-900 mb-2">Multi-AZ Deployment</h4>
              <p className="text-sm text-slate-600 mb-2">
                Primary region: us-east-1, Secondary: eu-west-1
              </p>
              <div className="text-xs text-slate-500">RTO: 5 minutes | RPO: 1 minute</div>
            </div>
            
            <div className="p-4 bg-white rounded-lg border border-green-200">
              <h4 className="text-slate-900 mb-2">Automated Backups</h4>
              <p className="text-sm text-slate-600 mb-2">
                Daily snapshots with 30-day retention
              </p>
              <div className="text-xs text-slate-500">Point-in-time recovery enabled</div>
            </div>
            
            <div className="p-4 bg-white rounded-lg border border-green-200">
              <h4 className="text-slate-900 mb-2">Health Checks</h4>
              <p className="text-sm text-slate-600 mb-2">
                ALB monitors /health endpoint every 10 seconds
              </p>
              <div className="text-xs text-slate-500">Auto-recovery for unhealthy instances</div>
            </div>
            
            <div className="p-4 bg-white rounded-lg border border-green-200">
              <h4 className="text-slate-900 mb-2">Data Replication</h4>
              <p className="text-sm text-slate-600 mb-2">
                Cross-region replication for critical data
              </p>
              <div className="text-xs text-slate-500">Asynchronous with {'<'} 1s lag</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Infrastructure as Code */}
      <Card className="border-slate-200 bg-slate-50">
        <CardHeader>
          <CardTitle className="text-slate-900">Infrastructure as Code</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg border border-slate-200">
              <div className="text-slate-900 mb-2">Terraform</div>
              <p className="text-sm text-slate-600">
                All AWS resources defined in versioned .tf files
              </p>
            </div>
            <div className="p-4 bg-white rounded-lg border border-slate-200">
              <div className="text-slate-900 mb-2">Docker Compose</div>
              <p className="text-sm text-slate-600">
                Local development environment parity
              </p>
            </div>
            <div className="p-4 bg-white rounded-lg border border-slate-200">
              <div className="text-slate-900 mb-2">Helm Charts</div>
              <p className="text-sm text-slate-600">
                Kubernetes deployment templates (future)
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}