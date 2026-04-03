import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { 
  Plus, 
  Search, 
  Filter,
  Package,
  AlertTriangle,
  TrendingUp,
  ShoppingCart,
  Truck
} from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';

interface InventoryProps {
  onCalculator?: (tab?: 'gst' | 'tax' | 'salary') => void;
}

export function Inventory({ onCalculator }: InventoryProps) {
  const [selectedTab, setSelectedTab] = useState('products');
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const products = [
    { 
      id: 'P001', 
      name: 'Wireless Headphones', 
      sku: 'WH-001', 
      category: 'Electronics',
      currentStock: 45, 
      minStock: 20, 
      maxStock: 100,
      price: 2500, 
      status: 'in-stock',
      supplier: 'Tech Supplies Co.'
    },
    { 
      id: 'P002', 
      name: 'USB Cable', 
      sku: 'UC-002', 
      category: 'Accessories',
      currentStock: 15, 
      minStock: 20, 
      maxStock: 200,
      price: 150, 
      status: 'low-stock',
      supplier: 'Cable World'
    },
    { 
      id: 'P003', 
      name: 'Laptop Stand', 
      sku: 'LS-003', 
      category: 'Accessories',
      currentStock: 0, 
      minStock: 10, 
      maxStock: 50,
      price: 800, 
      status: 'out-of-stock',
      supplier: 'Desk Solutions'
    },
    { 
      id: 'P004', 
      name: 'Bluetooth Speaker', 
      sku: 'BS-004', 
      category: 'Electronics',
      currentStock: 78, 
      minStock: 25, 
      maxStock: 150,
      price: 3200, 
      status: 'in-stock',
      supplier: 'Audio Tech'
    },
  ];

  const orders = [
    { id: 'ORD-001', customer: 'Tech Solutions Ltd', products: 3, total: 15600, status: 'processing', date: '2025-01-28' },
    { id: 'ORD-002', customer: 'Global Industries', products: 2, total: 8500, status: 'shipped', date: '2025-01-27' },
    { id: 'ORD-003', customer: 'Metro Systems', products: 5, total: 12300, status: 'delivered', date: '2025-01-25' },
    { id: 'ORD-004', customer: 'Prime Corp', products: 1, total: 3200, status: 'pending', date: '2025-01-24' },
  ];

  const suppliers = [
    { id: 'SUP-001', name: 'Tech Supplies Co.', contact: 'John Doe', phone: '+91 9876543210', email: 'john@techsupplies.com', status: 'active' },
    { id: 'SUP-002', name: 'Cable World', contact: 'Jane Smith', phone: '+91 9876543211', email: 'jane@cableworld.com', status: 'active' },
    { id: 'SUP-003', name: 'Desk Solutions', contact: 'Mike Johnson', phone: '+91 9876543212', email: 'mike@desksolutions.com', status: 'inactive' },
  ];

  const getStockStatus = (current: number, min: number) => {
    if (current === 0) return 'out-of-stock';
    if (current <= min) return 'low-stock';
    return 'in-stock';
  };

  const getStockPercentage = (current: number, max: number) => {
    return (current / max) * 100;
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Inventory Management</h1>
          <p className="text-muted-foreground text-sm mt-1">Track stock levels and manage orders</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={filterDialogOpen} onOpenChange={setFilterDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Filter Products</DialogTitle>
                <DialogDescription>Filter inventory by category and stock status</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="electronics">Electronics</SelectItem>
                      <SelectItem value="accessories">Accessories</SelectItem>
                      <SelectItem value="furniture">Furniture</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Stock Status</Label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="in-stock">In Stock</SelectItem>
                      <SelectItem value="low-stock">Low Stock</SelectItem>
                      <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setCategoryFilter('all');
                      setStatusFilter('all');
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
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
                <DialogDescription>Add a new product to your inventory</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Product Name</Label>
                    <Input id="name" placeholder="Enter product name" />
                  </div>
                  <div>
                    <Label htmlFor="sku">SKU</Label>
                    <Input id="sku" placeholder="Enter SKU" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="electronics">Electronics</SelectItem>
                        <SelectItem value="accessories">Accessories</SelectItem>
                        <SelectItem value="furniture">Furniture</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="supplier">Supplier</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select supplier" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tech-supplies">Tech Supplies Co.</SelectItem>
                        <SelectItem value="cable-world">Cable World</SelectItem>
                        <SelectItem value="desk-solutions">Desk Solutions</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="current">Current Stock</Label>
                    <Input id="current" type="number" placeholder="0" />
                  </div>
                  <div>
                    <Label htmlFor="min">Min Stock</Label>
                    <Input id="min" type="number" placeholder="0" />
                  </div>
                  <div>
                    <Label htmlFor="max">Max Stock</Label>
                    <Input id="max" type="number" placeholder="0" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="price">Price</Label>
                  <Input id="price" type="number" placeholder="0" />
                </div>
                <Button className="w-full">Add Product</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="group cursor-pointer hover:translate-y-[-1px]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">Total Products</CardTitle>
            <div className="p-2 rounded-lg bg-muted/50"><Package className="h-4 w-4 text-muted-foreground" /></div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">254</div>
            <p className="text-[13px] text-muted-foreground mt-2">
              <span className="text-emerald-600 dark:text-emerald-400 font-medium">+12</span> from last month
            </p>
          </CardContent>
        </Card>
        
        <Card className="group cursor-pointer hover:translate-y-[-1px]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">Low Stock Alerts</CardTitle>
            <div className="p-2 rounded-lg bg-amber-500/10"><AlertTriangle className="h-4 w-4 text-amber-500" /></div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight text-amber-500">5</div>
            <p className="text-[13px] text-muted-foreground mt-2">Items below minimum</p>
          </CardContent>
        </Card>
        
        <Card className="group cursor-pointer hover:translate-y-[-1px]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">Total Orders</CardTitle>
            <div className="p-2 rounded-lg bg-muted/50"><ShoppingCart className="h-4 w-4 text-muted-foreground" /></div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">34</div>
            <p className="text-[13px] text-muted-foreground mt-2">
              <span className="text-emerald-600 dark:text-emerald-400 font-medium">+5.2%</span> from last week
            </p>
          </CardContent>
        </Card>
        
        <Card className="group cursor-pointer hover:translate-y-[-1px]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">Total Value</CardTitle>
            <div className="p-2 rounded-lg bg-muted/50"><TrendingUp className="h-4 w-4 text-muted-foreground" /></div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">₹8,45,600</div>
            <p className="text-[13px] text-muted-foreground mt-2">Current inventory value</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Product Inventory</CardTitle>
              <div className="flex gap-4">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Search products..." className="pl-9" />
                </div>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="electronics">Electronics</SelectItem>
                    <SelectItem value="accessories">Accessories</SelectItem>
                    <SelectItem value="furniture">Furniture</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Stock Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Products</SelectItem>
                    <SelectItem value="in-stock">In Stock</SelectItem>
                    <SelectItem value="low-stock">Low Stock</SelectItem>
                    <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Current Stock</TableHead>
                    <TableHead>Stock Level</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Supplier</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>{product.sku}</TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell>{product.currentStock}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Progress 
                            value={getStockPercentage(product.currentStock, product.maxStock)} 
                            className="h-2"
                          />
                          <div className="text-xs text-muted-foreground">
                            {product.currentStock}/{product.maxStock}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>₹{product.price.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant={
                          product.status === 'in-stock' ? 'default' : 
                          product.status === 'low-stock' ? 'secondary' : 'destructive'
                        }>
                          {product.status.replace('-', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>{product.supplier}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Order Management</CardTitle>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Order
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Products</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>{order.id}</TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell>{order.products} items</TableCell>
                      <TableCell>₹{order.total.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant={
                          order.status === 'delivered' ? 'default' : 
                          order.status === 'shipped' ? 'secondary' : 
                          order.status === 'processing' ? 'outline' : 'destructive'
                        }>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          <Truck className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suppliers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Supplier Management</CardTitle>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Supplier
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Supplier ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Contact Person</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {suppliers.map((supplier) => (
                    <TableRow key={supplier.id}>
                      <TableCell>{supplier.id}</TableCell>
                      <TableCell>{supplier.name}</TableCell>
                      <TableCell>{supplier.contact}</TableCell>
                      <TableCell>{supplier.phone}</TableCell>
                      <TableCell>{supplier.email}</TableCell>
                      <TableCell>
                        <Badge variant={supplier.status === 'active' ? 'default' : 'secondary'}>
                          {supplier.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}