import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import {
  TrendingUp,
  TrendingDown,
  IndianRupee,
  Users,
  Package,
  FileText,
  Receipt,
  AlertCircle,
  CheckCircle,
  Clock,
  Zap,
  Calculator,
  Repeat,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Badge } from './ui/badge';

interface DashboardProps {
  onQuickInvoice?: () => void;
  onQuickBilling?: () => void;
  onCalculator?: (tab?: 'gst' | 'tax' | 'salary') => void;
  onModuleChange?: (module: string) => void;
}

export function Dashboard({ onQuickInvoice, onQuickBilling, onCalculator, onModuleChange }: DashboardProps) {
  const stats = [
    {
      title: 'Total Revenue',
      value: '₹12,34,567',
      change: '+12.5%',
      trend: 'up',
      icon: IndianRupee,
    },
    {
      title: 'Active Customers',
      value: '1,234',
      change: '+8.2%',
      trend: 'up',
      icon: Users,
    },
    {
      title: 'Inventory Items',
      value: '5,678',
      change: '-2.1%',
      trend: 'down',
      icon: Package,
    },
    {
      title: 'Pending Invoices',
      value: '23',
      change: '+15.3%',
      trend: 'up',
      icon: FileText,
    },
  ];

  const recentActivities = [
    { id: 1, type: 'invoice', message: 'Invoice #INV-001 created for ABC Corp', time: '2 mins ago', status: 'success' },
    { id: 2, type: 'payment', message: 'Payment received from XYZ Ltd - ₹50,000', time: '15 mins ago', status: 'success' },
    { id: 3, type: 'inventory', message: 'Low stock alert: Product A (10 units left)', time: '1 hour ago', status: 'warning' },
    { id: 4, type: 'tax', message: 'GST return filed successfully', time: '2 hours ago', status: 'success' },
    { id: 5, type: 'payroll', message: 'Salary processed for 25 employees', time: '1 day ago', status: 'success' },
  ];

  const quickActions = [
    {
      title: 'Create Invoice',
      description: 'Generate a new invoice quickly',
      icon: FileText,
      action: onQuickInvoice,
    },
    {
      title: 'Quick Bill',
      description: 'Create and send bills instantly',
      icon: Receipt,
      action: onQuickBilling,
    },
    {
      title: 'Calculator',
      description: 'GST, Tax & Salary calculator',
      icon: Calculator,
      action: () => onCalculator?.('gst'),
    },
    {
      title: 'Quick Payment',
      description: 'Record payment received',
      icon: IndianRupee,
      action: () => onModuleChange?.('recurring-payments'),
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-amber-500" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-blue-500" />;
      default:
        return <CheckCircle className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">Welcome back! Here's what's happening with your business.</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={onQuickInvoice} className="gap-2">
            <Zap className="w-4 h-4" />
            Quick Invoice
          </Button>
          <Button onClick={onQuickBilling} variant="outline" className="gap-2">
            <Receipt className="w-4 h-4" />
            Quick Bill
          </Button>
        </div>
      </div>

      {/* Automated Recurring Payments Feature Card */}
      <Card className="overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <div className="p-1.5 rounded-lg bg-primary/10">
                  <Repeat className="h-4 w-4 text-primary" />
                </div>
                Automated Recurring Payments
                <Badge variant="secondary" className="gap-1 text-[10px] font-medium uppercase tracking-wider">
                  <Sparkles className="h-3 w-3" />
                  AI-Powered
                </Badge>
              </CardTitle>
              <CardDescription className="mt-2">
                Never miss a payment again. AI automatically handles your recurring bills and income allocation.
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" className="gap-2 h-8">
              View All
              <ArrowRight className="h-3 w-3" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-muted/50 border border-border">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
                <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">This Month</span>
              </div>
              <div className="text-3xl font-bold tracking-tight">₹21,000</div>
              <p className="text-sm text-muted-foreground mt-1.5">Auto-paid successfully</p>
            </div>
            <div className="p-5 rounded-xl bg-muted/50 border border-border">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">Upcoming</span>
              </div>
              <div className="text-3xl font-bold tracking-tight">5</div>
              <p className="text-sm text-muted-foreground mt-1.5">Payments scheduled</p>
            </div>
            <div className="p-5 rounded-xl bg-muted/50 border border-border">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">Saved</span>
              </div>
              <div className="text-3xl font-bold tracking-tight">₹2,500</div>
              <p className="text-sm text-muted-foreground mt-1.5">In late fees avoided</p>
            </div>
          </div>
          <div className="mt-4 p-4 rounded-xl bg-muted/30 border border-border">
            <div className="flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">AI Recommendation</p>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                  Based on your cash flow patterns, consider enabling auto-pay for 3 more recurring expenses to save an additional ₹1,200/month in late fees.
                </p>
              </div>
              <Button size="sm" variant="secondary" className="gap-1 h-8 shrink-0">
                Enable
                <ArrowRight className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card 
            key={index} 
            className="group cursor-pointer hover:translate-y-[-2px]"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">{stat.title}</CardTitle>
              <div className="p-2 rounded-lg bg-muted/50 group-hover:bg-muted transition-colors duration-200">
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold tracking-tight text-foreground">{stat.value}</div>
              <p className="text-[13px] text-muted-foreground flex items-center gap-1.5 mt-2">
                {stat.trend === 'up' ? (
                  <span className="flex items-center text-emerald-600 dark:text-emerald-400 font-medium">
                    <TrendingUp className="h-3.5 w-3.5 mr-1" />
                    {stat.change}
                  </span>
                ) : (
                  <span className="flex items-center text-rose-600 dark:text-rose-400 font-medium">
                    <TrendingDown className="h-3.5 w-3.5 mr-1" />
                    {stat.change}
                  </span>
                )}
                <span>vs last month</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader className="border-b border-border pb-4 mb-0">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Zap className="w-4 h-4 text-muted-foreground" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className="group flex flex-col p-5 rounded-xl border border-border text-left transition-all duration-200 hover:bg-muted/40 hover:translate-y-[-1px] hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="p-2.5 bg-muted/50 rounded-lg w-fit mb-3 group-hover:bg-muted transition-colors duration-200">
                  <action.icon className="w-5 h-5 text-foreground/70" />
                </div>
                <h3 className="font-semibold text-sm text-foreground mb-1">{action.title}</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed">{action.description}</p>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader className="border-b border-border pb-4 mb-0">
          <CardTitle className="text-lg">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="space-y-1">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3.5 p-3 rounded-lg hover:bg-muted/30 transition-colors duration-150">
                <div className="mt-0.5 p-1.5 rounded-full bg-muted/50">
                  {getStatusIcon(activity.status)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{activity.message}</p>
                  <p className="text-[13px] text-muted-foreground mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
