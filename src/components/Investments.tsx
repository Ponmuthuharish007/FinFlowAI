import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Coins,
  BarChart3,
  PieChart,
  Sparkles,
  ExternalLink,
  ArrowRight,
  Shield,
  Target,
  Clock,
  Award,
  Zap,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface Investment {
  id: string;
  name: string;
  type: string;
  currentValue: number;
  invested: number;
  returns: number;
  returnsPercent: number;
  trend: 'up' | 'down';
  platform: string;
}

export function Investments() {
  const [investments] = useState<Investment[]>([
    {
      id: '1',
      name: 'Gold Digital',
      type: 'Precious Metals',
      currentValue: 125000,
      invested: 100000,
      returns: 25000,
      returnsPercent: 25,
      trend: 'up',
      platform: 'Aura Gold',
    },
    {
      id: '2',
      name: 'Tech Stocks',
      type: 'Equity',
      currentValue: 85000,
      invested: 75000,
      returns: 10000,
      returnsPercent: 13.33,
      trend: 'up',
      platform: 'Groww',
    },
    {
      id: '3',
      name: 'Monthly SIP',
      type: 'Mutual Funds',
      currentValue: 156000,
      invested: 120000,
      returns: 36000,
      returnsPercent: 30,
      trend: 'up',
      platform: 'Groww',
    },
  ]);

  const [selectedInvestment, setSelectedInvestment] = useState<string>('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const totalInvested = investments.reduce((sum, inv) => sum + inv.invested, 0);
  const totalCurrent = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalReturns = totalCurrent - totalInvested;
  const totalReturnsPercent = ((totalReturns / totalInvested) * 100).toFixed(2);

  const investmentOptions = [
    {
      id: 'gold',
      name: 'Gold',
      icon: Coins,
      description: 'Invest in 24K digital gold',
      platform: 'Aura Gold',
      platformUrl: 'https://www.augmont.com/',
      color: 'from-yellow-500/20 to-orange-500/20',
      iconColor: 'text-yellow-500',
      features: ['24K Pure Gold', 'No Making Charges', 'Instant Delivery', 'Secure Storage'],
    },
    {
      id: 'silver',
      name: 'Silver',
      icon: Coins,
      description: 'Invest in pure silver',
      platform: 'Aura Gold',
      platformUrl: 'https://www.augmont.com/',
      color: 'from-gray-300/20 to-gray-500/20',
      iconColor: 'text-gray-400',
      features: ['Pure Silver', 'Low Investment', 'High Liquidity', 'GST Benefits'],
    },
    {
      id: 'stocks',
      name: 'Stocks',
      icon: TrendingUp,
      description: 'Direct equity investments',
      platform: 'Groww',
      platformUrl: 'https://groww.in/stocks',
      color: 'from-green-500/20 to-emerald-500/20',
      iconColor: 'text-green-500',
      features: ['Zero Commission', '5000+ Stocks', 'Real-time Trading', 'Research Reports'],
    },
    {
      id: 'mutual-funds',
      name: 'Mutual Funds',
      icon: PieChart,
      description: 'Diversified fund investments',
      platform: 'Groww',
      platformUrl: 'https://groww.in/mutual-funds',
      color: 'from-blue-500/20 to-cyan-500/20',
      iconColor: 'text-blue-500',
      features: ['Zero Commission', '5000+ Funds', 'SIP Available', 'Expert Guidance'],
    },
    {
      id: 'sip',
      name: 'SIP',
      icon: BarChart3,
      description: 'Systematic Investment Plan',
      platform: 'Groww',
      platformUrl: 'https://groww.in/mutual-funds',
      color: 'from-purple-500/20 to-pink-500/20',
      iconColor: 'text-purple-500',
      features: ['Start from ₹100', 'Auto Invest', 'Flexible Plans', 'High Returns'],
    },
    {
      id: 'etf',
      name: 'ETF',
      icon: Target,
      description: 'Exchange Traded Funds',
      platform: 'Groww',
      platformUrl: 'https://groww.in/stocks',
      color: 'from-indigo-500/20 to-blue-500/20',
      iconColor: 'text-indigo-500',
      features: ['Low Cost', 'Diversified', 'Liquid', 'Tax Efficient'],
    },
  ];

  const handleInvest = (option: typeof investmentOptions[0]) => {
    window.open(option.platformUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Investment Portfolio</h1>
          <p className="text-muted-foreground text-sm mt-1">Track and manage your business investments</p>
        </div>
        <Badge variant="secondary" className="gap-1">
          <Sparkles className="h-3 w-3" />
          AI-Powered Insights
        </Badge>
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border border-border bg-card shadow-sm transition-colors cursor-pointer hover:translate-y-[-1px]">
          <CardHeader className="pb-3">
            <CardTitle className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Total Invested
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">₹{totalInvested.toLocaleString()}</div>
            <p className="text-[13px] text-muted-foreground mt-2">Principal amount</p>
          </CardContent>
        </Card>

        <Card className="border border-border bg-card shadow-sm transition-colors cursor-pointer hover:translate-y-[-1px]">
          <CardHeader className="pb-3">
            <CardTitle className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-500" />
              Current Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">₹{totalCurrent.toLocaleString()}</div>
            <p className="text-[13px] text-muted-foreground mt-2">Portfolio value</p>
          </CardContent>
        </Card>

        <Card className="border border-border bg-card shadow-sm transition-colors cursor-pointer hover:translate-y-[-1px]">
          <CardHeader className="pb-3">
            <CardTitle className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-500" />
              Total Returns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight text-emerald-600 dark:text-emerald-500">₹{totalReturns.toLocaleString()}</div>
            <p className="text-[13px] text-muted-foreground mt-2">Profit earned</p>
          </CardContent>
        </Card>

        <Card className="border border-border bg-card shadow-sm transition-colors cursor-pointer hover:translate-y-[-1px]">
          <CardHeader className="pb-3">
            <CardTitle className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              Returns %
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight text-primary">{totalReturnsPercent}%</div>
            <p className="text-[13px] text-muted-foreground mt-2">Overall returns</p>
          </CardContent>
        </Card>
      </div>

      {/* Investment Options */}
      <Card className="border border-border bg-card shadow-sm overflow-hidden relative">
        <CardHeader>
          <CardTitle className="text-lg tracking-tight">Investment Options</CardTitle>
          <CardDescription>Choose from various investment instruments powered by trusted platforms</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {investmentOptions.map((option) => (
              <Card
                key={option.id}
                className="border border-border bg-card shadow-sm hover:border-border transition-colors overflow-hidden group cursor-pointer"
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className={`p-2.5 rounded-lg bg-muted/50 border border-border/50`}>
                      <option.icon className={`h-5 w-5 text-muted-foreground`} />
                    </div>
                    <Badge variant="outline" className="gap-1 text-[10px] uppercase tracking-wider">
                      <ExternalLink className="h-3 w-3" />
                      {option.platform}
                    </Badge>
                  </div>
                  <CardTitle className="mt-4 text-base font-semibold">{option.name}</CardTitle>
                  <CardDescription className="text-[13px] leading-relaxed">{option.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    {option.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[13px]">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary/60" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    className="w-full gap-2 transition-colors hover:bg-primary/90 shadow-sm"
                    onClick={() => handleInvest(option)}
                  >
                    Invest Now
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Current Investments */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle>Your Investments</CardTitle>
          <CardDescription>Track and manage your investment portfolio</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {investments.map((investment) => (
              <div
                key={investment.id}
                className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-all bg-card/50 group cursor-pointer"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    {investment.type === 'Precious Metals' ? (
                      <Coins className="h-5 w-5 text-yellow-500" />
                    ) : investment.type === 'Equity' ? (
                      <TrendingUp className="h-5 w-5 text-green-500" />
                    ) : (
                      <PieChart className="h-5 w-5 text-blue-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{investment.name}</h4>
                      <Badge variant="outline">{investment.type}</Badge>
                      <Badge variant="secondary" className="gap-1">
                        <ExternalLink className="h-3 w-3" />
                        {investment.platform}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span>Invested: ₹{investment.invested.toLocaleString()}</span>
                      <span>•</span>
                      <span>Current: ₹{investment.currentValue.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className={`font-medium ${investment.trend === 'up' ? 'text-chart-4' : 'text-destructive'}`}>
                      +₹{investment.returns.toLocaleString()}
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      {investment.trend === 'up' ? (
                        <TrendingUp className="h-3 w-3 text-chart-4" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-destructive" />
                      )}
                      <span className={investment.trend === 'up' ? 'text-chart-4' : 'text-destructive'}>
                        {investment.returnsPercent.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="gap-2">
                    Manage
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Insights */}
      <Card className="gradient-border overflow-hidden">
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-chart-3/5 rounded-full blur-3xl -z-10" />
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Investment Insights
          </CardTitle>
          <CardDescription>Personalized recommendations based on your portfolio</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3 p-4 rounded-lg bg-chart-4/5 border border-chart-4/20">
            <TrendingUp className="h-5 w-5 text-chart-4 mt-0.5" />
            <div>
              <p className="text-sm font-medium">Strong Portfolio Performance</p>
              <p className="text-xs text-muted-foreground mt-1">
                Your portfolio is outperforming the market by 12%. Continue with your current strategy.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
            <Shield className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <p className="text-sm font-medium">Diversification Opportunity</p>
              <p className="text-xs text-muted-foreground mt-1">
                Consider adding debt funds to balance risk. Recommended allocation: 20% in short-term debt funds.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-lg bg-chart-5/5 border border-chart-5/20">
            <Clock className="h-5 w-5 text-chart-5 mt-0.5" />
            <div>
              <p className="text-sm font-medium">SIP Opportunity</p>
              <p className="text-xs text-muted-foreground mt-1">
                Market is showing correction. Good time to increase your SIP amount by ₹5,000/month.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
