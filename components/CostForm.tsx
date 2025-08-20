import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Receipt, Upload } from 'lucide-react';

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

interface CostFormProps {
  onSubmit: (cost: Omit<Cost, 'id'>) => void;
  projects: Array<{ id: string; name: string; }>;
}

export function CostForm({ onSubmit, projects }: CostFormProps) {
  const [formData, setFormData] = useState({
    item: '',
    cost: '',
    purpose: '',
    date: '',
    paidBy: '',
    projectId: '',
    fileName: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedProject = projects.find(p => p.id === formData.projectId);
    
    onSubmit({
      item: formData.item,
      cost: parseFloat(formData.cost) || 0,
      purpose: formData.purpose,
      date: formData.date,
      paidBy: formData.paidBy,
      projectId: formData.projectId,
      projectName: selectedProject?.name || '',
      fileName: formData.fileName || undefined
    });

    // Reset form
    setFormData({
      item: '',
      cost: '',
      purpose: '',
      date: '',
      paidBy: '',
      projectId: '',
      fileName: ''
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, fileName: file.name }));
    }
  };

  return (
    <Card className="shadow-brand">
      <CardHeader className="bg-brand-purple text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2">
          <Receipt className="w-5 h-5" />
          Add New Cost
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="cost-item">Item/Service</Label>
              <Input
                id="cost-item"
                value={formData.item}
                onChange={(e) => handleInputChange('item', e.target.value)}
                placeholder="Enter item or service name"
                required
                className="rounded-lg"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="cost-amount">Cost ($)</Label>
              <Input
                id="cost-amount"
                type="number"
                value={formData.cost}
                onChange={(e) => handleInputChange('cost', e.target.value)}
                placeholder="0.00"
                step="0.01"
                min="0"
                required
                className="rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cost-date">Date</Label>
              <Input
                id="cost-date"
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                required
                className="rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="paid-by">Paid By</Label>
              <Input
                id="paid-by"
                value={formData.paidBy}
                onChange={(e) => handleInputChange('paidBy', e.target.value)}
                placeholder="Enter person or department"
                required
                className="rounded-lg"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="project">Project</Label>
              <Select value={formData.projectId} onValueChange={(value) => handleInputChange('projectId', value)}>
                <SelectTrigger className="rounded-lg">
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>
                <SelectContent>
                  {projects.map((project) => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="purpose">Purpose</Label>
              <Textarea
                id="purpose"
                value={formData.purpose}
                onChange={(e) => handleInputChange('purpose', e.target.value)}
                placeholder="Enter purpose or description"
                required
                className="rounded-lg min-h-[80px]"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="file-upload">Receipt/Invoice Upload</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="file-upload"
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  className="rounded-lg"
                />
                <Upload className="w-5 h-5 text-brand-purple" />
              </div>
              {formData.fileName && (
                <p className="text-sm text-muted-foreground">File: {formData.fileName}</p>
              )}
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-brand-purple hover:bg-brand-purple-light text-white rounded-lg shadow-brand"
          >
            Add Cost
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}