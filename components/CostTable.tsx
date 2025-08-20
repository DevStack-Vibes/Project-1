import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Eye, Edit, Trash2, DollarSign, FileText } from 'lucide-react';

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

interface CostTableProps {
  costs: Cost[];
  onDelete: (id: string) => void;
}

export function CostTable({ costs, onDelete }: CostTableProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const totalCosts = costs.reduce((sum, cost) => sum + cost.cost, 0);

  return (
    <Card className="shadow-brand">
      <CardHeader className="bg-brand-purple text-white rounded-t-lg">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Costs ({costs.length})
          </div>
          <div className="text-sm opacity-90">
            Total: {formatCurrency(totalCosts)}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead>Item/Service</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Cost</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Paid By</TableHead>
                <TableHead>Purpose</TableHead>
                <TableHead>File</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {costs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                    No costs found. Add your first cost above.
                  </TableCell>
                </TableRow>
              ) : (
                costs.map((cost) => (
                  <TableRow key={cost.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="font-medium">{cost.item}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-brand-blue border-brand-blue rounded-full">
                        {cost.projectName}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium text-brand-purple">
                        {formatCurrency(cost.cost)}
                      </span>
                    </TableCell>
                    <TableCell>{formatDate(cost.date)}</TableCell>
                    <TableCell>{cost.paidBy}</TableCell>
                    <TableCell>
                      <div className="max-w-[200px] truncate" title={cost.purpose}>
                        {cost.purpose}
                      </div>
                    </TableCell>
                    <TableCell>
                      {cost.fileName ? (
                        <div className="flex items-center gap-1 text-sm text-brand-purple">
                          <FileText className="w-4 h-4" />
                          <span className="truncate max-w-[100px]" title={cost.fileName}>
                            {cost.fileName}
                          </span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-sm">No file</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 hover:bg-brand-blue hover:text-white rounded-full"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 hover:bg-brand-purple hover:text-white rounded-full"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onDelete(cost.id)}
                          className="h-8 w-8 p-0 hover:bg-red-500 hover:text-white rounded-full"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}