import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';
import {
  TransactionAPI,
  ProductAPI,
  EmployeeAPI,
  CustomerAPI,
  HealthAPI
} from '../utils/api';
import { CheckCircle2, XCircle, Loader2, Database, Activity } from 'lucide-react';

export default function DatabaseDemo() {
  const [isLoading, setIsLoading] = useState(false);
  const [healthStatus, setHealthStatus] = useState<any>(null);
  const [testResults, setTestResults] = useState<any[]>([]);

  // Test API health on component mount
  useEffect(() => {
    checkHealth();
  }, []);

  const checkHealth = async () => {
    const result = await HealthAPI.check();
    setHealthStatus(result);
  };

  const addTestResult = (name: string, success: boolean, data?: any, error?: string) => {
    setTestResults(prev => [...prev, { name, success, data, error, timestamp: new Date() }]);
  };

  const runAllTests = async () => {
    setIsLoading(true);
    setTestResults([]);
    toast.info('Running database tests...');

    try {
      // Test 1: Create Transaction
      const transactionResult = await TransactionAPI.create({
        transactionDate: new Date().toISOString().split('T')[0],
        description: 'Test Revenue Transaction',
        transactionType: 'income',
        category: 'Sales',
        amount: 15000,
        paymentMethod: 'upi',
        isReconciled: false
      });
      addTestResult('Create Transaction', transactionResult.success, transactionResult.data, transactionResult.error);

      // Test 2: Create Product
      const productResult = await ProductAPI.create({
        productName: 'Demo Laptop',
        sku: `DEMO-${Date.now()}`,
        unitPrice: 45000,
        costPrice: 40000,
        currentStock: 50,
        minimumStock: 10,
        hsnCode: '8471',
        gstRate: 18,
        isActive: true
      });
      addTestResult('Create Product', productResult.success, productResult.data, productResult.error);

      // Test 3: Create Employee
      const employeeResult = await EmployeeAPI.create({
        employeeId: `EMP-${Date.now()}`,
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '+91-9876543210',
        department: 'IT',
        designation: 'Software Engineer',
        employmentType: 'full_time',
        dateOfJoining: '2025-01-01',
        isActive: true
      });
      addTestResult('Create Employee', employeeResult.success, employeeResult.data, employeeResult.error);

      // Test 4: Create Customer
      const customerResult = await CustomerAPI.create({
        customerName: 'ABC Corporation',
        email: 'contact@abc.com',
        phone: '+91-9876543211',
        billingAddress: '123 Business Park, Mumbai',
        customerType: 'business',
        gstin: '27AABCU9603R1ZM',
        isActive: true
      });
      addTestResult('Create Customer', customerResult.success, customerResult.data, customerResult.error);

      // Test 5: Get All Transactions
      const allTransactions = await TransactionAPI.getAll();
      addTestResult('Fetch Transactions', allTransactions.success, 
        { count: allTransactions.data?.length }, allTransactions.error);

      // Test 6: Get All Products
      const allProducts = await ProductAPI.getAll();
      addTestResult('Fetch Products', allProducts.success, 
        { count: allProducts.data?.length }, allProducts.error);

      // Test 7: Get All Employees
      const allEmployees = await EmployeeAPI.getAll();
      addTestResult('Fetch Employees', allEmployees.success, 
        { count: allEmployees.data?.length }, allEmployees.error);

      // Test 8: Update Product Stock
      if (productResult.success && productResult.data?.id) {
        const stockUpdate = await ProductAPI.updateStock(
          productResult.data.id,
          10,
          'add'
        );
        addTestResult('Update Product Stock', stockUpdate.success, stockUpdate.data, stockUpdate.error);
      }

      toast.success('All database tests completed!');
    } catch (error) {
      toast.error('Error running tests: ' + String(error));
      addTestResult('Test Suite', false, null, String(error));
    } finally {
      setIsLoading(false);
    }
  };

  const clearResults = () => {
    setTestResults([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#1a1f3a] to-[#0a0e1a] p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <Database className="w-12 h-12 text-indigo-400" />
            <h1 className="text-white">Database System Demo</h1>
          </div>
          <p className="text-gray-400">
            Test and verify the Finance AI ERP database backend
          </p>
        </div>

        {/* Health Status */}
        <Card className="bg-white/5 backdrop-blur-xl border-white/10">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5 text-green-400" />
              <CardTitle className="text-white">API Health Status</CardTitle>
            </div>
            <CardDescription className="text-gray-400">
              Backend server connection status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              {healthStatus?.success ? (
                <>
                  <CheckCircle2 className="w-6 h-6 text-green-400" />
                  <div>
                    <p className="text-white">✅ Database Connected</p>
                    <p className="text-sm text-gray-400">{healthStatus.data?.message || 'API is operational'}</p>
                  </div>
                </>
              ) : (
                <>
                  <XCircle className="w-6 h-6 text-red-400" />
                  <div>
                    <p className="text-white">❌ Connection Failed</p>
                    <p className="text-sm text-gray-400">Unable to reach backend API</p>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Test Controls */}
        <Card className="bg-white/5 backdrop-blur-xl border-white/10">
          <CardHeader>
            <CardTitle className="text-white">Database Operations Test</CardTitle>
            <CardDescription className="text-gray-400">
              Run comprehensive tests on all database operations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-3">
              <Button
                onClick={runAllTests}
                disabled={isLoading}
                className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Running Tests...
                  </>
                ) : (
                  'Run All Tests'
                )}
              </Button>
              <Button
                onClick={clearResults}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                Clear Results
              </Button>
              <Button
                onClick={checkHealth}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                Check Health
              </Button>
            </div>

            <div className="text-sm text-gray-400">
              <p>This will test:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Transaction creation and retrieval</li>
                <li>Product management and stock updates</li>
                <li>Employee record management</li>
                <li>Customer data operations</li>
                <li>Database read/write operations</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Test Results */}
        {testResults.length > 0 && (
          <Card className="bg-white/5 backdrop-blur-xl border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Test Results</CardTitle>
              <CardDescription className="text-gray-400">
                {testResults.filter(r => r.success).length} / {testResults.length} tests passed
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {testResults.map((result, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-lg bg-white/5 border border-white/10"
                  >
                    {result.success ? (
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-white font-medium">{result.name}</p>
                        <Badge
                          variant={result.success ? 'default' : 'destructive'}
                          className={result.success ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}
                        >
                          {result.success ? 'PASS' : 'FAIL'}
                        </Badge>
                      </div>
                      {result.data && (
                        <pre className="text-xs text-gray-400 mt-2 overflow-x-auto">
                          {JSON.stringify(result.data, null, 2)}
                        </pre>
                      )}
                      {result.error && (
                        <p className="text-xs text-red-400 mt-2">{result.error}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Documentation Link */}
        <Card className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border-indigo-500/20">
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <p className="text-white">
                📚 Complete database documentation available in:
              </p>
              <code className="text-sm text-indigo-300 bg-black/20 px-3 py-1 rounded">
                /DATABASE_DOCUMENTATION.md
              </code>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
