import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Calculator as CalculatorIcon,
  TrendingUp,
  Info,
  ArrowRight,
  Sparkles,
  IndianRupee,
  Percent,
  FileText,
  Users,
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

interface CalculatorProps {
  defaultTab?: 'gst' | 'tax' | 'salary';
}

export function Calculator({ defaultTab = 'gst' }: CalculatorProps) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  
  // GST Calculator State
  const [selectedCategory, setSelectedCategory] = useState('electronics');
  const [calculationType, setCalculationType] = useState<'exclusive' | 'inclusive'>('exclusive');
  const [gstAmount, setGstAmount] = useState('');
  const [customRate, setCustomRate] = useState('18');

  // Tax Calculator State
  const [taxIncome, setTaxIncome] = useState('');
  const [taxRegime, setTaxRegime] = useState<'old' | 'new'>('new');
  const [deductions, setDeductions] = useState('');

  // Salary Calculator State
  const [basicSalary, setBasicSalary] = useState('');
  const [hra, setHra] = useState('');
  const [otherAllowances, setOtherAllowances] = useState('');
  
  const getCurrentGSTRate = () => {
    if (selectedCategory === 'custom') {
      return parseFloat(customRate) || 0;
    }
    return gstCategories.find(c => c.id === selectedCategory)?.rate || 0;
  };

  const calculateGST = () => {
    const baseAmount = parseFloat(gstAmount) || 0;
    const rate = getCurrentGSTRate();
    
    if (calculationType === 'exclusive') {
      const gstAmt = (baseAmount * rate) / 100;
      const totalAmount = baseAmount + gstAmt;
      return {
        baseAmount,
        gstAmount: gstAmt,
        totalAmount,
        cgst: gstAmt / 2,
        sgst: gstAmt / 2,
      };
    } else {
      const base = (parseFloat(gstAmount) * 100) / (100 + rate);
      const gstAmt = parseFloat(gstAmount) - base;
      return {
        baseAmount: base,
        gstAmount: gstAmt,
        totalAmount: parseFloat(gstAmount) || 0,
        cgst: gstAmt / 2,
        sgst: gstAmt / 2,
      };
    }
  };

  const calculateTax = () => {
    const income = parseFloat(taxIncome) || 0;
    const deduction = parseFloat(deductions) || 0;
    const taxableIncome = income - deduction;
    
    let tax = 0;
    
    if (taxRegime === 'new') {
      // New Tax Regime 2025 slabs
      if (taxableIncome <= 300000) tax = 0;
      else if (taxableIncome <= 600000) tax = (taxableIncome - 300000) * 0.05;
      else if (taxableIncome <= 900000) tax = 15000 + (taxableIncome - 600000) * 0.10;
      else if (taxableIncome <= 1200000) tax = 45000 + (taxableIncome - 900000) * 0.15;
      else if (taxableIncome <= 1500000) tax = 90000 + (taxableIncome - 1200000) * 0.20;
      else tax = 150000 + (taxableIncome - 1500000) * 0.30;
    } else {
      // Old Tax Regime slabs
      if (taxableIncome <= 250000) tax = 0;
      else if (taxableIncome <= 500000) tax = (taxableIncome - 250000) * 0.05;
      else if (taxableIncome <= 1000000) tax = 12500 + (taxableIncome - 500000) * 0.20;
      else tax = 112500 + (taxableIncome - 1000000) * 0.30;
    }
    
    const cess = tax * 0.04; // 4% Health and Education Cess
    const totalTax = tax + cess;
    
    return {
      grossIncome: income,
      deductions: deduction,
      taxableIncome,
      incomeTax: tax,
      cess,
      totalTax,
      netIncome: income - totalTax,
    };
  };

  const calculateSalary = () => {
    const basic = parseFloat(basicSalary) || 0;
    const hraAmt = parseFloat(hra) || 0;
    const allowances = parseFloat(otherAllowances) || 0;
    
    const grossSalary = basic + hraAmt + allowances;
    const pf = basic * 0.12; // 12% PF
    const esi = grossSalary <= 21000 ? grossSalary * 0.0075 : 0; // 0.75% ESI if gross <= 21k
    const professionalTax = grossSalary > 15000 ? 200 : 0;
    
    const totalDeductions = pf + esi + professionalTax;
    const netSalary = grossSalary - totalDeductions;
    
    return {
      basicSalary: basic,
      hra: hraAmt,
      otherAllowances: allowances,
      grossSalary,
      pf,
      esi,
      professionalTax,
      totalDeductions,
      netSalary,
    };
  };

  const gstResult = calculateGST();
  const taxResult = calculateTax();
  const salaryResult = calculateSalary();
  const currentCategory = gstCategories.find(c => c.id === selectedCategory);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <CalculatorIcon className="h-6 w-6 text-primary" />
            Calculator
          </h1>
          <p className="text-muted-foreground">Calculate GST, Tax, and Salary with updated rates</p>
        </div>
        <Badge variant="secondary" className="gap-1">
          <Sparkles className="h-3 w-3" />
          Updated Rates 2025
        </Badge>
      </div>

      {/* Main Calculator Tabs */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="gst" className="gap-2">
            <FileText className="h-4 w-4" />
            GST Calculator
          </TabsTrigger>
          <TabsTrigger value="tax" className="gap-2">
            <Percent className="h-4 w-4" />
            Tax Calculator
          </TabsTrigger>
          <TabsTrigger value="salary" className="gap-2">
            <Users className="h-4 w-4" />
            Salary Calculator
          </TabsTrigger>
        </TabsList>

        {/* GST Calculator */}
        <TabsContent value="gst" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card className="glass-card border-border/50">
                <CardHeader>
                  <CardTitle>Calculate GST</CardTitle>
                  <CardDescription>Select category and enter amount to calculate GST</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Tabs value={calculationType} onValueChange={(v) => setCalculationType(v as any)}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="exclusive">GST Exclusive</TabsTrigger>
                      <TabsTrigger value="inclusive">GST Inclusive</TabsTrigger>
                    </TabsList>
                  </Tabs>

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

                  <div className="space-y-2">
                    <Label>
                      {calculationType === 'exclusive' ? 'Base Amount (₹)' : 'Total Amount (₹)'}
                    </Label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="number"
                        placeholder="Enter amount"
                        value={gstAmount}
                        onChange={(e) => setGstAmount(e.target.value)}
                        className="pl-10 bg-input-background"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="gradient-border overflow-hidden sticky top-6">
                <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10" />
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Results
                  </CardTitle>
                  <CardDescription>GST @ {getCurrentGSTRate()}%</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                    <div className="text-sm text-muted-foreground mb-1">Base Amount</div>
                    <div className="text-2xl">₹{gstResult.baseAmount.toFixed(2)}</div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20">
                      <span className="text-sm">CGST ({getCurrentGSTRate() / 2}%)</span>
                      <span className="font-medium">₹{gstResult.cgst.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20">
                      <span className="text-sm">SGST ({getCurrentGSTRate() / 2}%)</span>
                      <span className="font-medium">₹{gstResult.sgst.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-chart-2/10 border border-chart-2/20">
                    <div className="text-sm text-muted-foreground mb-1">Total GST Amount</div>
                    <div className="text-2xl text-chart-2">₹{gstResult.gstAmount.toFixed(2)}</div>
                  </div>

                  <div className="p-4 rounded-xl bg-muted/40 border border-border/50">
                    <div className="text-sm text-muted-foreground mb-1">Final Amount</div>
                    <div className="text-3xl">₹{gstResult.totalAmount.toFixed(2)}</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Tax Calculator */}
        <TabsContent value="tax" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card className="glass-card border-border/50">
                <CardHeader>
                  <CardTitle>Income Tax Calculator</CardTitle>
                  <CardDescription>Calculate your income tax based on new/old tax regime</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Tabs value={taxRegime} onValueChange={(v) => setTaxRegime(v as any)}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="new">New Tax Regime</TabsTrigger>
                      <TabsTrigger value="old">Old Tax Regime</TabsTrigger>
                    </TabsList>
                  </Tabs>

                  <div className="space-y-2">
                    <Label>Gross Annual Income (₹)</Label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="number"
                        placeholder="Enter annual income"
                        value={taxIncome}
                        onChange={(e) => setTaxIncome(e.target.value)}
                        className="pl-10 bg-input-background"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Deductions (₹)</Label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="number"
                        placeholder="80C, 80D, etc."
                        value={deductions}
                        onChange={(e) => setDeductions(e.target.value)}
                        className="pl-10 bg-input-background"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Info className="h-3 w-3" />
                      {taxRegime === 'new' ? 'Limited deductions in new regime' : 'Full deductions available in old regime'}
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                    <div className="flex items-start gap-3">
                      <Info className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Tax Slabs ({taxRegime === 'new' ? 'New' : 'Old'} Regime)</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {taxRegime === 'new' 
                            ? 'Up to ₹3L: Nil | ₹3-6L: 5% | ₹6-9L: 10% | ₹9-12L: 15% | ₹12-15L: 20% | Above ₹15L: 30%'
                            : 'Up to ₹2.5L: Nil | ₹2.5-5L: 5% | ₹5-10L: 20% | Above ₹10L: 30%'
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="gradient-border overflow-hidden sticky top-6">
                <div className="absolute top-0 right-0 w-48 h-48 bg-chart-5/10 rounded-full blur-3xl -z-10" />
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Percent className="h-5 w-5 text-chart-5" />
                    Tax Breakdown
                  </CardTitle>
                  <CardDescription>{taxRegime === 'new' ? 'New' : 'Old'} Tax Regime</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                    <div className="text-sm text-muted-foreground mb-1">Gross Income</div>
                    <div className="text-2xl">₹{taxResult.grossIncome.toLocaleString()}</div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-chart-4/5 border border-chart-4/20">
                    <span className="text-sm">Deductions</span>
                    <span className="font-medium">₹{taxResult.deductions.toLocaleString()}</span>
                  </div>

                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <div className="text-sm text-muted-foreground mb-1">Taxable Income</div>
                    <div className="text-2xl">₹{taxResult.taxableIncome.toLocaleString()}</div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 rounded-lg bg-card/50">
                      <span className="text-sm">Income Tax</span>
                      <span className="font-medium">₹{taxResult.incomeTax.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-card/50">
                      <span className="text-sm">Cess (4%)</span>
                      <span className="font-medium">₹{taxResult.cess.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                    <div className="text-sm text-muted-foreground mb-1">Total Tax</div>
                    <div className="text-2xl text-destructive">₹{taxResult.totalTax.toLocaleString()}</div>
                  </div>

                  <div className="p-4 rounded-lg bg-gradient-to-br from-chart-4/20 to-chart-3/20 border border-chart-4/30">
                    <div className="text-sm text-muted-foreground mb-1">Net Income</div>
                    <div className="text-3xl text-chart-4">₹{taxResult.netIncome.toLocaleString()}</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Salary Calculator */}
        <TabsContent value="salary" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card className="glass-card border-border/50">
                <CardHeader>
                  <CardTitle>Salary Calculator</CardTitle>
                  <CardDescription>Calculate net salary with PF, ESI, and other deductions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Basic Salary (₹)</Label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="number"
                        placeholder="Enter basic salary"
                        value={basicSalary}
                        onChange={(e) => setBasicSalary(e.target.value)}
                        className="pl-10 bg-input-background"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>HRA (₹)</Label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="number"
                        placeholder="House Rent Allowance"
                        value={hra}
                        onChange={(e) => setHra(e.target.value)}
                        className="pl-10 bg-input-background"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Other Allowances (₹)</Label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="number"
                        placeholder="Transport, Medical, etc."
                        value={otherAllowances}
                        onChange={(e) => setOtherAllowances(e.target.value)}
                        className="pl-10 bg-input-background"
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                    <div className="flex items-start gap-3">
                      <Info className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Deduction Rates</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          PF: 12% of Basic | ESI: 0.75% if Gross ≤ ₹21,000 | Professional Tax: ₹200 if Gross &gt; ₹15,000
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="gradient-border overflow-hidden sticky top-6">
                <div className="absolute top-0 right-0 w-48 h-48 bg-chart-4/10 rounded-full blur-3xl -z-10" />
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-chart-4" />
                    Salary Breakdown
                  </CardTitle>
                  <CardDescription>Monthly calculation</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 rounded-lg bg-card/50">
                      <span className="text-sm">Basic Salary</span>
                      <span className="font-medium">₹{salaryResult.basicSalary.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-card/50">
                      <span className="text-sm">HRA</span>
                      <span className="font-medium">₹{salaryResult.hra.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-card/50">
                      <span className="text-sm">Other Allowances</span>
                      <span className="font-medium">₹{salaryResult.otherAllowances.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <div className="text-sm text-muted-foreground mb-1">Gross Salary</div>
                    <div className="text-2xl">₹{salaryResult.grossSalary.toLocaleString()}</div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 rounded-lg bg-destructive/5 border border-destructive/10">
                      <span className="text-sm">PF (12%)</span>
                      <span className="font-medium text-destructive">- ₹{salaryResult.pf.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-destructive/5 border border-destructive/10">
                      <span className="text-sm">ESI</span>
                      <span className="font-medium text-destructive">- ₹{salaryResult.esi.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-destructive/5 border border-destructive/10">
                      <span className="text-sm">Professional Tax</span>
                      <span className="font-medium text-destructive">- ₹{salaryResult.professionalTax.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                    <div className="text-sm text-muted-foreground mb-1">Total Deductions</div>
                    <div className="text-2xl text-destructive">₹{salaryResult.totalDeductions.toLocaleString()}</div>
                  </div>

                  <div className="p-4 rounded-lg bg-gradient-to-br from-chart-4/20 to-chart-3/20 border border-chart-4/30">
                    <div className="text-sm text-muted-foreground mb-1">Net Salary</div>
                    <div className="text-3xl text-chart-4">₹{salaryResult.netSalary.toLocaleString()}</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
