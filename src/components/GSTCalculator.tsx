import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Calculator,
  TrendingUp,
  Info,
  ArrowRight,
  Sparkles,
  DollarSign,
  Percent,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

// Predefined GST rates and categories
const gstCategories = [
  { id: 'electronics', name: 'Electronics & Appliances', rate: 18, examples: 'Laptops, Phones, TVs' },
  { id: 'textiles', name: 'Textiles & Clothing', rate: 5, examples: 'Cotton fabrics, Readymade garments' },
  { id: 'food-processed', name: 'Processed Food Items', rate: 12, examples: 'Packaged foods, Sweets, Namkeen' },
  { id: 'food-restaurant', name: 'Restaurant Services', rate: 5, examples: 'Non-AC restaurants' },
  { id: 'food-restaurant-ac', name: 'AC Restaurant Services', rate: 18, examples: 'AC restaurants, Hotels' },
  { id: 'luxury', name: 'Luxury Items', rate: 28, examples: 'Cars, Motorcycles, Tobacco' },
  { id: 'medicines', name: 'Medicines', rate: 12, examples: 'Most medicines' },
  { id: 'books', name: 'Books & Newspapers', rate: 0, examples: 'Educational books, Newspapers' },
  { id: 'services-professional', name: 'Professional Services', rate: 18, examples: 'Consulting, IT services' },
  { id: 'construction', name: 'Construction Services', rate: 18, examples: 'Building construction' },
  { id: 'transport', name: 'Transport Services', rate: 5, examples: 'Goods transport by road' },
  { id: 'gold', name: 'Gold & Precious Metals', rate: 3, examples: 'Gold jewelry, Silver items' },
  { id: 'custom', name: 'Custom Rate', rate: 0, examples: 'Enter your own rate' },
];

export function GSTCalculator() {
  const [selectedCategory, setSelectedCategory] = useState('electronics');
  const [calculationType, setCalculationType] = useState<'exclusive' | 'inclusive'>('exclusive');
  const [amount, setAmount] = useState('');
  const [customRate, setCustomRate] = useState('18');
  
  const getCurrentRate = () => {
    if (selectedCategory === 'custom') {
      return parseFloat(customRate) || 0;
    }
    return gstCategories.find(c => c.id === selectedCategory)?.rate || 0;
  };

  const calculateGST = () => {
    const baseAmount = parseFloat(amount) || 0;
    const rate = getCurrentRate();
    
    if (calculationType === 'exclusive') {
      // Amount + GST = Final
      const gstAmount = (baseAmount * rate) / 100;
      const totalAmount = baseAmount + gstAmount;
      return {
        baseAmount,
        gstAmount,
        totalAmount,
        cgst: gstAmount / 2,
        sgst: gstAmount / 2,
      };
    } else {
      // Amount includes GST
      const baseAmount = (parseFloat(amount) * 100) / (100 + rate);
      const gstAmount = parseFloat(amount) - baseAmount;
      return {
        baseAmount,
        gstAmount,
        totalAmount: parseFloat(amount) || 0,
        cgst: gstAmount / 2,
        sgst: gstAmount / 2,
      };
    }
  };

  const result = calculateGST();
  const currentCategory = gstCategories.find(c => c.id === selectedCategory);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Calculator className="h-6 w-6 text-primary" />
            GST Calculator
          </h1>
          <p className="text-muted-foreground">Calculate GST for various products and services with predefined rates</p>
        </div>
        <Badge variant="secondary" className="gap-1">
          <Sparkles className="h-3 w-3" />
          Updated Rates 2025
        </Badge>
      </div>

      {/* Main Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left - Input Section */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle>Calculate GST</CardTitle>
              <CardDescription>Select category and enter amount to calculate GST</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Calculation Type Toggle */}
              <Tabs value={calculationType} onValueChange={(v) => setCalculationType(v as any)}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="exclusive">GST Exclusive</TabsTrigger>
                  <TabsTrigger value="inclusive">GST Inclusive</TabsTrigger>
                </TabsList>
              </Tabs>

              {/* Category Selection */}
              <div className="space-y-2">
                <Label>Select Category</Label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {gstCategories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        <div className="flex items-center justify-between w-full">
                          <span>{category.name}</span>
                          <Badge variant="outline" className="ml-2">
                            {category.rate}%
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {currentCategory && (
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Info className="h-3 w-3" />
                    Examples: {currentCategory.examples}
                  </p>
                )}
              </div>

              {/* Custom Rate Input */}
              {selectedCategory === 'custom' && (
                <div className="space-y-2">
                  <Label>Custom GST Rate (%)</Label>
                  <Input
                    type="number"
                    placeholder="Enter GST rate"
                    value={customRate}
                    onChange={(e) => setCustomRate(e.target.value)}
                    className="bg-input-background"
                  />
                </div>
              )}

              {/* Amount Input */}
              <div className="space-y-2">
                <Label>
                  {calculationType === 'exclusive' ? 'Base Amount (₹)' : 'Total Amount (₹)'}
                </Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pl-10 bg-input-background"
                  />
                </div>
              </div>

              {/* Info Card */}
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Calculation Method</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {calculationType === 'exclusive'
                        ? 'GST Exclusive: GST will be added to your base amount'
                        : 'GST Inclusive: Your amount already includes GST, we\'ll extract it'}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Rate Reference */}
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Percent className="h-5 w-5 text-primary" />
                GST Rate Reference
              </CardTitle>
              <CardDescription>Common GST rates for quick reference</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg bg-card/50 border border-border/50 text-center">
                  <div className="text-2xl text-primary">0%</div>
                  <p className="text-xs text-muted-foreground mt-1">Essential items</p>
                </div>
                <div className="p-4 rounded-lg bg-card/50 border border-border/50 text-center">
                  <div className="text-2xl text-chart-4">5%</div>
                  <p className="text-xs text-muted-foreground mt-1">Basic necessities</p>
                </div>
                <div className="p-4 rounded-lg bg-card/50 border border-border/50 text-center">
                  <div className="text-2xl text-chart-5">12%</div>
                  <p className="text-xs text-muted-foreground mt-1">Standard items</p>
                </div>
                <div className="p-4 rounded-lg bg-card/50 border border-border/50 text-center">
                  <div className="text-2xl text-chart-2">18%</div>
                  <p className="text-xs text-muted-foreground mt-1">Most services</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right - Results Section */}
        <div className="space-y-6">
          <Card className="gradient-border overflow-hidden sticky top-6">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10" />
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Calculation Results
              </CardTitle>
              <CardDescription>
                GST @ {getCurrentRate()}%
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Base Amount */}
              <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                <div className="text-sm text-muted-foreground mb-1">Base Amount</div>
                <div className="text-2xl">₹{result.baseAmount.toFixed(2)}</div>
              </div>

              {/* GST Breakdown */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20">
                  <span className="text-sm">CGST ({getCurrentRate() / 2}%)</span>
                  <span className="font-medium">₹{result.cgst.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20">
                  <span className="text-sm">SGST ({getCurrentRate() / 2}%)</span>
                  <span className="font-medium">₹{result.sgst.toFixed(2)}</span>
                </div>
              </div>

              {/* Total GST */}
              <div className="p-4 rounded-lg bg-chart-2/10 border border-chart-2/20">
                <div className="text-sm text-muted-foreground mb-1">Total GST Amount</div>
                <div className="text-2xl text-chart-2">₹{result.gstAmount.toFixed(2)}</div>
              </div>

              {/* Final Amount */}
              <div className="p-4 rounded-xl bg-muted/40 border border-border/50">
                <div className="text-sm text-muted-foreground mb-1">Final Amount</div>
                <div className="text-3xl">₹{result.totalAmount.toFixed(2)}</div>
              </div>

              <Button className="w-full gap-2">
                <ArrowRight className="h-4 w-4" />
                Generate Invoice
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
