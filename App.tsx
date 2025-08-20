import { useState } from 'react';
import { ProjectForm } from './components/ProjectForm';
import { CostForm } from './components/CostForm';
import { ProjectTable } from './components/ProjectTable';
import { CostTable } from './components/CostTable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { FolderOpen, DollarSign, TrendingUp, Users } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  budget: number;
  client: string;
  status: string;
  team: string[];
  description: string;
}

interface Cost {
  id: string;
  item: string;
  cost: number;
  purpose: string;
  date: string;
  paidBy: string;
  projectId: string;
  projectName: string;
  fileName?: string;
}

export default function App() {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      name: 'Website Redesign',
      startDate: '2024-01-15',
      endDate: '2024-03-15',
      budget: 50000,
      client: 'Tech Corp',
      status: 'in-progress',
      team: ['Alice Johnson', 'Bob Smith', 'Carol White'],
      description: 'Complete redesign of the company website with modern UI/UX'
    },
    {
      id: '2',
      name: 'Mobile App Development',
      startDate: '2024-02-01',
      endDate: '2024-06-01',
      budget: 75000,
      client: 'StartupXYZ',
      status: 'planning',
      team: ['David Brown', 'Eve Davis'],
      description: 'Native mobile app for iOS and Android platforms'
    }
  ]);

  const [costs, setCosts] = useState<Cost[]>([
    {
      id: '1',
      item: 'Design Software License',
      cost: 299.99,
      purpose: 'Annual Adobe Creative Suite subscription for design team',
      date: '2024-01-10',
      paidBy: 'Company Card',
      projectId: '1',
      projectName: 'Website Redesign',
      fileName: 'adobe-receipt.pdf'
    },
    {
      id: '2',
      item: 'Domain Registration',
      cost: 89.99,
      purpose: '3-year domain registration for new website',
      date: '2024-01-12',
      paidBy: 'Alice Johnson',
      projectId: '1',
      projectName: 'Website Redesign'
    }
  ]);

  const handleAddProject = (projectData: Omit<Project, 'id'>) => {
    const newProject: Project = {
      ...projectData,
      id: Date.now().toString()
    };
    setProjects(prev => [newProject, ...prev]);
  };

  const handleAddCost = (costData: Omit<Cost, 'id'>) => {
    const newCost: Cost = {
      ...costData,
      id: Date.now().toString()
    };
    setCosts(prev => [newCost, ...prev]);
  };

  const handleDeleteProject = (id: string) => {
    setProjects(prev => prev.filter(project => project.id !== id));
    // Also remove costs associated with this project
    setCosts(prev => prev.filter(cost => cost.projectId !== id));
  };

  const handleDeleteCost = (id: string) => {
    setCosts(prev => prev.filter(cost => cost.id !== id));
  };

  // Calculate dashboard statistics
  const totalBudget = projects.reduce((sum, project) => sum + project.budget, 0);
  const totalCosts = costs.reduce((sum, cost) => sum + cost.cost, 0);
  const activeProjects = projects.filter(p => p.status === 'in-progress').length;
  const totalTeamMembers = new Set(projects.flatMap(p => p.team)).size;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-brand-blue">Project & Cost Management</h1>
              <p className="text-muted-foreground">Manage your projects and track expenses efficiently</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-brand-blue text-white rounded-full px-4 py-2">
                {projects.length} Projects
              </Badge>
              <Badge className="bg-brand-purple text-white rounded-full px-4 py-2">
                {costs.length} Costs
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-brand">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Total Budget</CardTitle>
              <TrendingUp className="h-4 w-4 text-brand-blue" />
            </CardHeader>
            <CardContent>
              <div className="text-brand-blue">{formatCurrency(totalBudget)}</div>
              <p className="text-xs text-muted-foreground">Across all projects</p>
            </CardContent>
          </Card>

          <Card className="shadow-brand">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Total Costs</CardTitle>
              <DollarSign className="h-4 w-4 text-brand-purple" />
            </CardHeader>
            <CardContent>
              <div className="text-brand-purple">{formatCurrency(totalCosts)}</div>
              <p className="text-xs text-muted-foreground">
                {totalBudget > 0 ? `${((totalCosts / totalBudget) * 100).toFixed(1)}% of budget` : 'No budget set'}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-brand">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Active Projects</CardTitle>
              <FolderOpen className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-green-600">{activeProjects}</div>
              <p className="text-xs text-muted-foreground">Currently in progress</p>
            </CardContent>
          </Card>

          <Card className="shadow-brand">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Team Members</CardTitle>
              <Users className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-orange-600">{totalTeamMembers}</div>
              <p className="text-xs text-muted-foreground">Unique team members</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="projects" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:w-[400px] rounded-lg bg-white shadow-brand">
            <TabsTrigger 
              value="projects" 
              className="rounded-lg data-[state=active]:bg-brand-blue data-[state=active]:text-white"
            >
              Projects
            </TabsTrigger>
            <TabsTrigger 
              value="costs" 
              className="rounded-lg data-[state=active]:bg-brand-purple data-[state=active]:text-white"
            >
              Costs
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-1">
                <ProjectForm onSubmit={handleAddProject} />
              </div>
              <div className="xl:col-span-2">
                <ProjectTable projects={projects} onDelete={handleDeleteProject} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="costs" className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-1">
                <CostForm 
                  onSubmit={handleAddCost} 
                  projects={projects.map(p => ({ id: p.id, name: p.name }))}
                />
              </div>
              <div className="xl:col-span-2">
                <CostTable costs={costs} onDelete={handleDeleteCost} />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}