import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import SystemOverview from './components/SystemOverview';
import LayeredArchitecture from './components/LayeredArchitecture';
import DataFlow from './components/DataFlow';
import AgentOrchestration from './components/AgentOrchestration';
import DeploymentArchitecture from './components/DeploymentArchitecture';
import DesignJustification from './components/DesignJustification';
import { Brain, Shield } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg shadow-md">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-slate-900">Cognitive Agentic AI Loan Platform</h1>
                <p className="text-slate-600 text-sm">Enterprise-Grade System Architecture</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <Card className="shadow-lg border-slate-200">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-200">
            <CardTitle className="text-slate-900">System Architecture Design</CardTitle>
            <CardDescription>
              Multi-agent orchestration platform for intelligent, secure, and explainable loan processing
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-6 mb-6">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="architecture">Layers</TabsTrigger>
                <TabsTrigger value="orchestration">Agents</TabsTrigger>
                <TabsTrigger value="dataflow">Data Flow</TabsTrigger>
                <TabsTrigger value="deployment">Deployment</TabsTrigger>
                <TabsTrigger value="justification">Design</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-0">
                <SystemOverview />
              </TabsContent>

              <TabsContent value="architecture" className="mt-0">
                <LayeredArchitecture />
              </TabsContent>

              <TabsContent value="orchestration" className="mt-0">
                <AgentOrchestration />
              </TabsContent>

              <TabsContent value="dataflow" className="mt-0">
                <DataFlow />
              </TabsContent>

              <TabsContent value="deployment" className="mt-0">
                <DeploymentArchitecture />
              </TabsContent>

              <TabsContent value="justification" className="mt-0">
                <DesignJustification />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-6 mt-8">
        <div className="text-center text-slate-600 text-sm">
          <p>Designed for Enterprise Scalability, Security & Explainability</p>
          <p className="text-slate-500 mt-1">Principal System Architecture | Hackathon 2025</p>
        </div>
      </footer>
    </div>
  );
}