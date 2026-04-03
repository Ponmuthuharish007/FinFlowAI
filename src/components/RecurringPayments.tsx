import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { 
  Calendar, 
  CreditCard, 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Zap,
  TrendingUp,
  Plus,
  Edit,
  Trash2
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface RecurringPayment {
  id: string;
  name: string;
  amount: number;
  frequency: string;
  nextDate: string;
  category: string;
  autoPayEnabled: boolean;
  status: 'active' | 'paused' | 'pending';
}

export function RecurringPayments() {
  const [payments, setPayments] = useState<RecurringPayment[]>([
    {
      id: '1',
      name: 'Office Rent',
      amount: 15000,
      frequency: 'Monthly',
      nextDate: '2025-11-01',
      category: 'Expense',
      autoPayEnabled: true,
      status: 'active',
    },
    {
      id: '2',
      name: 'Software Subscription',
      amount: 2499,
      frequency: 'Monthly',
      nextDate: '2025-10-15',
      category: 'Expense',
      autoPayEnabled: true,
      status: 'active',
    },
    {
      id: '3',
      name: 'Utility Bills',
      amount: 3500,
      frequency: 'Monthly',
      nextDate: '2025-10-20',
      category: 'Expense',
      autoPayEnabled: true,
      status: 'active',
    },
    {
      id: '4',
      name: 'Insurance Premium',
      amount: 8000,
      frequency: 'Quarterly',
      nextDate: '2025-12-01',
      category: 'Expense',
      autoPayEnabled: true,
      status: 'active',
    },
    {
      id: '5',
      name: 'Client Retainer',
      amount: 25000,
      frequency: 'Monthly',
      nextDate: '2025-10-25',
      category: 'Income',
      autoPayEnabled: false,
      status: 'pending',
    },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const toggleAutoPay = (id: string) => {
    setPayments(payments.map(p => 
      p.id === id ? { ...p, autoPayEnabled: !p.autoPayEnabled } : p
    ));
  };

  const totalMonthlyPayments = payments
    .filter(p => p.category === 'Expense' && p.frequency === 'Monthly')
    .reduce((sum, p) => sum + p.amount, 0);

  const autoPayEnabled = payments.filter(p => p.autoPayEnabled).length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Zap className="h-6 w-6 text-primary" />
            Recurring Payments
          </h1>
          <p className="text-muted-foreground">Automate your regular payments and never miss a due date</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Payment
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add Recurring Payment</DialogTitle>
              <DialogDescription>
                Set up a new automated payment schedule
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Payment Name</Label>
                <Input id="name" placeholder="e.g., Office Rent" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="amount">Amount</Label>
                <Input id="amount" type="number" placeholder="0.00" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="frequency">Frequency</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="expense">Expense</SelectItem>
                    <SelectItem value="income">Income</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between pt-2">
                <Label htmlFor="auto-pay">Enable Auto-Pay</Label>
                <Switch id="auto-pay" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={() => setIsDialogOpen(false)}>Create Payment</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border border-border bg-card shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Monthly Payments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight">₹{totalMonthlyPayments.toLocaleString()}</span>
            </div>
            <p className="text-[13px] text-muted-foreground mt-2">Automated expenses</p>
          </CardContent>
        </Card>

        <Card className="border border-border bg-card shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Zap className="h-4 w-4 text-muted-foreground" />
              Auto-Pay Active
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight">{autoPayEnabled}</span>
              <span className="text-muted-foreground font-medium">/ {payments.length}</span>
            </div>
            <p className="text-[13px] text-muted-foreground mt-2">Payments automated</p>
          </CardContent>
        </Card>

        <Card className="border border-border bg-card shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Next Payment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">Oct 15</div>
            <p className="text-[13px] text-muted-foreground mt-2">Software Subscription</p>
          </CardContent>
        </Card>
      </div>

      {/* AI-Driven Insights */}
      <Card className="border border-border bg-card shadow-sm overflow-hidden relative">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg tracking-tight">
            <TrendingUp className="h-5 w-5 text-muted-foreground" />
            AI-Driven Insights
          </CardTitle>
          <CardDescription>Personalized recommendations based on your payment patterns</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/40 border border-border/50">
            <CheckCircle2 className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-[13px] leading-relaxed text-foreground">You're saving ₹2,500/month by automating payments and avoiding late fees</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/40 border border-border/50">
            <AlertCircle className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-[13px] leading-relaxed text-foreground">Consider negotiating your office rent - market rates in your area have decreased by 8%</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/40 border border-border/50">
            <TrendingUp className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-[13px] leading-relaxed text-foreground">Your payment consistency has improved your credit score by 15 points this quarter</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payments List */}
      <Card className="border border-border bg-card shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg tracking-tight">Payment Schedule</CardTitle>
          <CardDescription>Manage all your recurring payments in one place</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {payments.map((payment) => (
              <div
                key={payment.id}
                className="flex items-center justify-between p-4 rounded-xl border border-border/50 hover:bg-muted/40 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className={`p-2 rounded-lg ${
                    payment.category === 'Expense' 
                      ? 'bg-destructive/10 text-destructive' 
                      : 'bg-chart-4/10 text-chart-4'
                  }`}>
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{payment.name}</h4>
                      <Badge variant={payment.status === 'active' ? 'default' : 'secondary'}>
                        {payment.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {payment.frequency}
                      </span>
                      <span>Next: {new Date(payment.nextDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="font-medium">
                      {payment.category === 'Expense' ? '-' : '+'}₹{payment.amount.toLocaleString()}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-background/50 border border-border/50">
                      <Zap className={`h-3 w-3 ${payment.autoPayEnabled ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className="text-xs">Auto-Pay</span>
                      <Switch
                        checked={payment.autoPayEnabled}
                        onCheckedChange={() => toggleAutoPay(payment.id)}
                      />
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Automated Allocation Preview */}
      <Card className="gradient-border overflow-hidden">
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-chart-3/5 rounded-full blur-3xl -z-10" />
        <CardHeader>
          <CardTitle>Automated Allocation</CardTitle>
          <CardDescription>AI automatically divides your income based on your financial goals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
              <div className="text-2xl font-medium">40%</div>
              <div className="text-sm text-muted-foreground mt-1">Investments</div>
              <div className="text-xs text-muted-foreground mt-1">₹40,000/mo</div>
            </div>
            <div className="p-4 rounded-lg bg-chart-2/10 border border-chart-2/20">
              <div className="text-2xl font-medium">30%</div>
              <div className="text-sm text-muted-foreground mt-1">Liabilities & EMIs</div>
              <div className="text-xs text-muted-foreground mt-1">₹30,000/mo</div>
            </div>
            <div className="p-4 rounded-lg bg-chart-4/10 border border-chart-4/20">
              <div className="text-2xl font-medium">20%</div>
              <div className="text-sm text-muted-foreground mt-1">Savings</div>
              <div className="text-xs text-muted-foreground mt-1">₹20,000/mo</div>
            </div>
            <div className="p-4 rounded-lg bg-chart-5/10 border border-chart-5/20">
              <div className="text-2xl font-medium">10%</div>
              <div className="text-sm text-muted-foreground mt-1">Emergency Fund</div>
              <div className="text-xs text-muted-foreground mt-1">₹10,000/mo</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
