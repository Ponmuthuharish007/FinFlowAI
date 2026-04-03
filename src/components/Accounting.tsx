import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Plus, 
  Download, 
  Filter, 
  Search,
  FileText,
  Calendar,
  DollarSign
} from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

interface AccountingProps {
  onCalculator?: (tab?: 'gst' | 'tax' | 'salary') => void;
}

export function Accounting({ onCalculator }: AccountingProps) {
  const [selectedTab, setSelectedTab] = useState('ledger');
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [accountFilter, setAccountFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const ledgerEntries = [
    { id: 'LE001', date: '2025-01-28', account: 'Sales Revenue', debit: 0, credit: 45000, description: 'Payment from Tech Solutions Ltd' },
    { id: 'LE002', date: '2025-01-28', account: 'Office Expenses', debit: 2500, credit: 0, description: 'Office supplies purchase' },
    { id: 'LE003', date: '2025-01-27', account: 'Accounts Receivable', debit: 32500, credit: 0, description: 'Invoice to Global Industries' },
    { id: 'LE004', date: '2025-01-27', account: 'GST Payable', debit: 0, credit: 5850, description: 'GST on sales' },
  ];

  const invoices = [
    { id: 'INV-001', client: 'Tech Solutions Ltd', amount: 45000, gst: 8100, total: 53100, status: 'paid', date: '2025-01-28' },
    { id: 'INV-002', client: 'Global Industries', amount: 32500, gst: 5850, total: 38350, status: 'pending', date: '2025-01-27' },
    { id: 'INV-003', client: 'Metro Systems', amount: 18750, gst: 3375, total: 22125, status: 'overdue', date: '2025-01-25' },
  ];

  const reports = [
    { name: 'Profit & Loss Statement', description: 'Monthly P&L report', period: 'January 2025' },
    { name: 'Balance Sheet', description: 'Financial position statement', period: 'As of Jan 28, 2025' },
    { name: 'Cash Flow Statement', description: 'Cash inflows and outflows', period: 'January 2025' },
    { name: 'GST Report', description: 'GST summary and details', period: 'January 2025' },
  ];

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Accounting</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your financial records and reports</p>
        </div>
        <div className="flex gap-3">
          <Dialog open={filterDialogOpen} onOpenChange={setFilterDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Filter Entries</DialogTitle>
                <DialogDescription>Filter ledger entries by account and date</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Account Type</Label>
                  <Select value={accountFilter} onValueChange={setAccountFilter}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Accounts</SelectItem>
                      <SelectItem value="sales">Sales Revenue</SelectItem>
                      <SelectItem value="expenses">Expenses</SelectItem>
                      <SelectItem value="assets">Assets</SelectItem>
                      <SelectItem value="liabilities">Liabilities</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>From Date</Label>
                    <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>To Date</Label>
                    <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setAccountFilter('all');
                      setDateFrom('');
                      setDateTo('');
                    }}
                  >
                    Clear
                  </Button>
                  <Button className="flex-1" onClick={() => setFilterDialogOpen(false)}>
                    Apply
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Entry
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>New Ledger Entry</DialogTitle>
                <DialogDescription>Add a new entry to your general ledger</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date">Date</Label>
                    <Input id="date" type="date" />
                  </div>
                  <div>
                    <Label htmlFor="account">Account</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select account" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sales">Sales Revenue</SelectItem>
                        <SelectItem value="expenses">Office Expenses</SelectItem>
                        <SelectItem value="receivables">Accounts Receivable</SelectItem>
                        <SelectItem value="gst">GST Payable</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="debit">Debit Amount</Label>
                    <Input id="debit" type="number" placeholder="0" />
                  </div>
                  <div>
                    <Label htmlFor="credit">Credit Amount</Label>
                    <Input id="credit" type="number" placeholder="0" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Enter description..." />
                </div>
                <Button className="w-full">Add Entry</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="ledger">Ledger</TabsTrigger>
          <TabsTrigger value="invoices">GST Invoices</TabsTrigger>
          <TabsTrigger value="reports">Financial Reports</TabsTrigger>
          <TabsTrigger value="accounts">Chart of Accounts</TabsTrigger>
        </TabsList>

        <TabsContent value="ledger" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>General Ledger</CardTitle>
              <div className="flex gap-4">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Search entries..." className="pl-9" />
                </div>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Select account" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Accounts</SelectItem>
                    <SelectItem value="sales">Sales Revenue</SelectItem>
                    <SelectItem value="expenses">Expenses</SelectItem>
                    <SelectItem value="assets">Assets</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Entry ID</TableHead>
                    <TableHead>Account</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Debit</TableHead>
                    <TableHead className="text-right">Credit</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ledgerEntries.map((entry) => (
                    <TableRow key={entry.id}>
                      <TableCell className="text-muted-foreground">{entry.date}</TableCell>
                      <TableCell className="font-medium">{entry.id}</TableCell>
                      <TableCell>{entry.account}</TableCell>
                      <TableCell className="text-muted-foreground">{entry.description}</TableCell>
                      <TableCell className="text-right font-medium">
                        {entry.debit > 0 ? `₹${entry.debit.toLocaleString()}` : '-'}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {entry.credit > 0 ? `₹${entry.credit.toLocaleString()}` : '-'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="invoices" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>GST Invoices</CardTitle>
              <Button className="ml-auto">
                <Plus className="w-4 h-4 mr-2" />
                Create Invoice
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice ID</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-right">GST</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.id}</TableCell>
                      <TableCell>{invoice.client}</TableCell>
                      <TableCell className="text-muted-foreground">{invoice.date}</TableCell>
                      <TableCell className="text-right font-medium">₹{invoice.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-right text-muted-foreground">₹{invoice.gst.toLocaleString()}</TableCell>
                      <TableCell className="text-right font-semibold">₹{invoice.total.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant={
                          invoice.status === 'paid' ? 'default' : 
                          invoice.status === 'pending' ? 'secondary' : 'destructive'
                        }>
                          {invoice.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reports.map((report, index) => (
              <Card key={index} className="hover:translate-y-[-1px]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-muted-foreground" />
                    {report.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">{report.description}</p>
                  <p className="text-xs text-muted-foreground/70 mb-4">Period: {report.period}</p>
                  <div className="flex gap-3">
                    <Button size="sm" variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                    <Button size="sm">View</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="accounts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Chart of Accounts</CardTitle>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Account
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {['Assets', 'Liabilities', 'Equity', 'Revenue', 'Expenses'].map((category) => (
                  <div key={category} className="border border-border rounded-xl p-5 hover:bg-muted/20 transition-colors duration-200">
                    <h3 className="font-semibold mb-3 tracking-tight">{category}</h3>
                    <div className="space-y-2.5 ml-4">
                      {category === 'Assets' && (
                        <>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Cash and Bank</span>
                            <span className="font-medium">₹1,25,000</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Accounts Receivable</span>
                            <span className="font-medium">₹85,500</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Inventory</span>
                            <span className="font-medium">₹2,45,000</span>
                          </div>
                        </>
                      )}
                      {category === 'Revenue' && (
                        <>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Sales Revenue</span>
                            <span className="font-medium">₹2,45,890</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Service Revenue</span>
                            <span className="font-medium">₹45,000</span>
                          </div>
                        </>
                      )}
                      {category === 'Expenses' && (
                        <>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Office Expenses</span>
                            <span className="font-medium">₹25,000</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Salaries</span>
                            <span className="font-medium">₹1,80,000</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}