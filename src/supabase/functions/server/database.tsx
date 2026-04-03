// Database Access Layer - CRUD operations using KV Store
import * as kv from './kv_store.tsx';
import type { 
  Transaction, Product, Employee, Customer, Invoice, 
  RecurringPayment, Investment, TaxFiling, Supplier,
  ProductCategory, InvestmentAccount, SalaryStructure,
  PayrollRun, SalarySlip, Payment, Company, User
} from './models.tsx';

// ==================== HELPER FUNCTIONS ====================

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function getCurrentTimestamp(): string {
  return new Date().toISOString();
}

// ==================== COMPANY OPERATIONS ====================

export async function createCompany(company: Omit<Company, 'id' | 'createdAt' | 'updatedAt'>): Promise<Company> {
  const id = generateId();
  const newCompany: Company = {
    ...company,
    id,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`company:${id}`, newCompany);
  return newCompany;
}

export async function getCompany(id: string): Promise<Company | null> {
  return await kv.get<Company>(`company:${id}`);
}

export async function updateCompany(id: string, updates: Partial<Company>): Promise<Company | null> {
  const existing = await getCompany(id);
  if (!existing) return null;
  
  const updated: Company = {
    ...existing,
    ...updates,
    id: existing.id,
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`company:${id}`, updated);
  return updated;
}

// ==================== USER OPERATIONS ====================

export async function createUser(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
  const id = generateId();
  const newUser: User = {
    ...user,
    id,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`user:${id}`, newUser);
  return newUser;
}

export async function getUser(id: string): Promise<User | null> {
  return await kv.get<User>(`user:${id}`);
}

export async function getUsersByCompany(companyId: string): Promise<User[]> {
  const users = await kv.getByPrefix<User>('user:');
  return users.filter(u => u.companyId === companyId);
}

// ==================== TRANSACTION OPERATIONS ====================

export async function createTransaction(transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>): Promise<Transaction> {
  const id = generateId();
  const newTransaction: Transaction = {
    ...transaction,
    id,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`transaction:${id}`, newTransaction);
  return newTransaction;
}

export async function getTransaction(id: string): Promise<Transaction | null> {
  return await kv.get<Transaction>(`transaction:${id}`);
}

export async function getTransactionsByCompany(companyId: string): Promise<Transaction[]> {
  const transactions = await kv.getByPrefix<Transaction>('transaction:');
  return transactions.filter(t => t.companyId === companyId);
}

export async function updateTransaction(id: string, updates: Partial<Transaction>): Promise<Transaction | null> {
  const existing = await getTransaction(id);
  if (!existing) return null;
  
  const updated: Transaction = {
    ...existing,
    ...updates,
    id: existing.id,
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`transaction:${id}`, updated);
  return updated;
}

export async function deleteTransaction(id: string): Promise<boolean> {
  await kv.del(`transaction:${id}`);
  return true;
}

// ==================== PRODUCT OPERATIONS ====================

export async function createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
  const id = generateId();
  const newProduct: Product = {
    ...product,
    id,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`product:${id}`, newProduct);
  return newProduct;
}

export async function getProduct(id: string): Promise<Product | null> {
  return await kv.get<Product>(`product:${id}`);
}

export async function getProductsBySKU(sku: string): Promise<Product | null> {
  const products = await kv.getByPrefix<Product>('product:');
  return products.find(p => p.sku === sku) || null;
}

export async function getProductsByCompany(companyId: string): Promise<Product[]> {
  const products = await kv.getByPrefix<Product>('product:');
  return products.filter(p => p.companyId === companyId);
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
  const existing = await getProduct(id);
  if (!existing) return null;
  
  const updated: Product = {
    ...existing,
    ...updates,
    id: existing.id,
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`product:${id}`, updated);
  return updated;
}

export async function deleteProduct(id: string): Promise<boolean> {
  await kv.del(`product:${id}`);
  return true;
}

export async function updateProductStock(id: string, quantity: number, movementType: 'add' | 'subtract'): Promise<Product | null> {
  const product = await getProduct(id);
  if (!product) return null;
  
  const newStock = movementType === 'add' 
    ? product.currentStock + quantity 
    : product.currentStock - quantity;
  
  return await updateProduct(id, { currentStock: newStock });
}

// ==================== EMPLOYEE OPERATIONS ====================

export async function createEmployee(employee: Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>): Promise<Employee> {
  const id = generateId();
  const newEmployee: Employee = {
    ...employee,
    id,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`employee:${id}`, newEmployee);
  return newEmployee;
}

export async function getEmployee(id: string): Promise<Employee | null> {
  return await kv.get<Employee>(`employee:${id}`);
}

export async function getEmployeesByCompany(companyId: string): Promise<Employee[]> {
  const employees = await kv.getByPrefix<Employee>('employee:');
  return employees.filter(e => e.companyId === companyId);
}

export async function updateEmployee(id: string, updates: Partial<Employee>): Promise<Employee | null> {
  const existing = await getEmployee(id);
  if (!existing) return null;
  
  const updated: Employee = {
    ...existing,
    ...updates,
    id: existing.id,
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`employee:${id}`, updated);
  return updated;
}

export async function deleteEmployee(id: string): Promise<boolean> {
  await kv.del(`employee:${id}`);
  return true;
}

// ==================== CUSTOMER OPERATIONS ====================

export async function createCustomer(customer: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>): Promise<Customer> {
  const id = generateId();
  const newCustomer: Customer = {
    ...customer,
    id,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`customer:${id}`, newCustomer);
  return newCustomer;
}

export async function getCustomer(id: string): Promise<Customer | null> {
  return await kv.get<Customer>(`customer:${id}`);
}

export async function getCustomersByCompany(companyId: string): Promise<Customer[]> {
  const customers = await kv.getByPrefix<Customer>('customer:');
  return customers.filter(c => c.companyId === companyId);
}

export async function updateCustomer(id: string, updates: Partial<Customer>): Promise<Customer | null> {
  const existing = await getCustomer(id);
  if (!existing) return null;
  
  const updated: Customer = {
    ...existing,
    ...updates,
    id: existing.id,
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`customer:${id}`, updated);
  return updated;
}

// ==================== INVOICE OPERATIONS ====================

export async function createInvoice(invoice: Omit<Invoice, 'id' | 'createdAt' | 'updatedAt'>): Promise<Invoice> {
  const id = generateId();
  const newInvoice: Invoice = {
    ...invoice,
    id,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`invoice:${id}`, newInvoice);
  return newInvoice;
}

export async function getInvoice(id: string): Promise<Invoice | null> {
  return await kv.get<Invoice>(`invoice:${id}`);
}

export async function getInvoicesByCompany(companyId: string): Promise<Invoice[]> {
  const invoices = await kv.getByPrefix<Invoice>('invoice:');
  return invoices.filter(i => i.companyId === companyId);
}

export async function updateInvoice(id: string, updates: Partial<Invoice>): Promise<Invoice | null> {
  const existing = await getInvoice(id);
  if (!existing) return null;
  
  const updated: Invoice = {
    ...existing,
    ...updates,
    id: existing.id,
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`invoice:${id}`, updated);
  return updated;
}

// ==================== RECURRING PAYMENT OPERATIONS ====================

export async function createRecurringPayment(payment: Omit<RecurringPayment, 'id' | 'createdAt' | 'updatedAt'>): Promise<RecurringPayment> {
  const id = generateId();
  const newPayment: RecurringPayment = {
    ...payment,
    id,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`recurring_payment:${id}`, newPayment);
  return newPayment;
}

export async function getRecurringPayment(id: string): Promise<RecurringPayment | null> {
  return await kv.get<RecurringPayment>(`recurring_payment:${id}`);
}

export async function getRecurringPaymentsByCompany(companyId: string): Promise<RecurringPayment[]> {
  const payments = await kv.getByPrefix<RecurringPayment>('recurring_payment:');
  return payments.filter(p => p.companyId === companyId);
}

export async function updateRecurringPayment(id: string, updates: Partial<RecurringPayment>): Promise<RecurringPayment | null> {
  const existing = await getRecurringPayment(id);
  if (!existing) return null;
  
  const updated: RecurringPayment = {
    ...existing,
    ...updates,
    id: existing.id,
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`recurring_payment:${id}`, updated);
  return updated;
}

export async function deleteRecurringPayment(id: string): Promise<boolean> {
  await kv.del(`recurring_payment:${id}`);
  return true;
}

// ==================== INVESTMENT OPERATIONS ====================

export async function createInvestment(investment: Omit<Investment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Investment> {
  const id = generateId();
  const newInvestment: Investment = {
    ...investment,
    id,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`investment:${id}`, newInvestment);
  return newInvestment;
}

export async function getInvestment(id: string): Promise<Investment | null> {
  return await kv.get<Investment>(`investment:${id}`);
}

export async function getInvestmentsByAccount(accountId: string): Promise<Investment[]> {
  const investments = await kv.getByPrefix<Investment>('investment:');
  return investments.filter(i => i.investmentAccountId === accountId);
}

export async function updateInvestment(id: string, updates: Partial<Investment>): Promise<Investment | null> {
  const existing = await getInvestment(id);
  if (!existing) return null;
  
  const updated: Investment = {
    ...existing,
    ...updates,
    id: existing.id,
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`investment:${id}`, updated);
  return updated;
}

// ==================== INVESTMENT ACCOUNT OPERATIONS ====================

export async function createInvestmentAccount(account: Omit<InvestmentAccount, 'id' | 'createdAt' | 'updatedAt'>): Promise<InvestmentAccount> {
  const id = generateId();
  const newAccount: InvestmentAccount = {
    ...account,
    id,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`investment_account:${id}`, newAccount);
  return newAccount;
}

export async function getInvestmentAccount(id: string): Promise<InvestmentAccount | null> {
  return await kv.get<InvestmentAccount>(`investment_account:${id}`);
}

export async function getInvestmentAccountsByCompany(companyId: string): Promise<InvestmentAccount[]> {
  const accounts = await kv.getByPrefix<InvestmentAccount>('investment_account:');
  return accounts.filter(a => a.companyId === companyId);
}

// ==================== TAX FILING OPERATIONS ====================

export async function createTaxFiling(filing: Omit<TaxFiling, 'id' | 'createdAt' | 'updatedAt'>): Promise<TaxFiling> {
  const id = generateId();
  const newFiling: TaxFiling = {
    ...filing,
    id,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`tax_filing:${id}`, newFiling);
  return newFiling;
}

export async function getTaxFiling(id: string): Promise<TaxFiling | null> {
  return await kv.get<TaxFiling>(`tax_filing:${id}`);
}

export async function getTaxFilingsByCompany(companyId: string): Promise<TaxFiling[]> {
  const filings = await kv.getByPrefix<TaxFiling>('tax_filing:');
  return filings.filter(f => f.companyId === companyId);
}

export async function updateTaxFiling(id: string, updates: Partial<TaxFiling>): Promise<TaxFiling | null> {
  const existing = await getTaxFiling(id);
  if (!existing) return null;
  
  const updated: TaxFiling = {
    ...existing,
    ...updates,
    id: existing.id,
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`tax_filing:${id}`, updated);
  return updated;
}

// ==================== SUPPLIER OPERATIONS ====================

export async function createSupplier(supplier: Omit<Supplier, 'id' | 'createdAt' | 'updatedAt'>): Promise<Supplier> {
  const id = generateId();
  const newSupplier: Supplier = {
    ...supplier,
    id,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`supplier:${id}`, newSupplier);
  return newSupplier;
}

export async function getSupplier(id: string): Promise<Supplier | null> {
  return await kv.get<Supplier>(`supplier:${id}`);
}

export async function getSuppliersByCompany(companyId: string): Promise<Supplier[]> {
  const suppliers = await kv.getByPrefix<Supplier>('supplier:');
  return suppliers.filter(s => s.companyId === companyId);
}

// ==================== SALARY STRUCTURE OPERATIONS ====================

export async function createSalaryStructure(structure: Omit<SalaryStructure, 'id' | 'createdAt' | 'updatedAt'>): Promise<SalaryStructure> {
  const id = generateId();
  const newStructure: SalaryStructure = {
    ...structure,
    id,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`salary_structure:${id}`, newStructure);
  return newStructure;
}

export async function getSalaryStructure(id: string): Promise<SalaryStructure | null> {
  return await kv.get<SalaryStructure>(`salary_structure:${id}`);
}

export async function getSalaryStructuresByCompany(companyId: string): Promise<SalaryStructure[]> {
  const structures = await kv.getByPrefix<SalaryStructure>('salary_structure:');
  return structures.filter(s => s.companyId === companyId);
}

// ==================== PAYMENT OPERATIONS ====================

export async function createPayment(payment: Omit<Payment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Payment> {
  const id = generateId();
  const newPayment: Payment = {
    ...payment,
    id,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  await kv.set(`payment:${id}`, newPayment);
  return newPayment;
}

export async function getPayment(id: string): Promise<Payment | null> {
  return await kv.get<Payment>(`payment:${id}`);
}

export async function getPaymentsByCompany(companyId: string): Promise<Payment[]> {
  const payments = await kv.getByPrefix<Payment>('payment:');
  return payments.filter(p => p.companyId === companyId);
}
