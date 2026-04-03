// Data Models and Type Definitions for Finance AI ERP System

// ==================== COMPANY & USERS ====================

export interface Company {
  id: string;
  companyName: string;
  gstin?: string;
  pan?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  phone?: string;
  email?: string;
  logoUrl?: string;
  currency: string;
  financialYearStart?: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: 'admin' | 'accountant' | 'manager' | 'user';
  companyId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ==================== ACCOUNTING ====================

export interface Transaction {
  id: string;
  companyId: string;
  transactionDate: string;
  description: string;
  transactionType: 'income' | 'expense';
  category: string;
  amount: number;
  paymentMethod?: 'cash' | 'bank' | 'upi' | 'card';
  referenceNumber?: string;
  attachments?: string[];
  notes?: string;
  isReconciled: boolean;
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Account {
  id: string;
  companyId: string;
  accountName: string;
  accountType: 'asset' | 'liability' | 'equity' | 'income' | 'expense';
  accountCode?: string;
  parentAccountId?: string;
  openingBalance: number;
  currentBalance: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ==================== INVENTORY ====================

export interface Product {
  id: string;
  companyId: string;
  productName: string;
  sku: string;
  categoryId?: string;
  description?: string;
  unitPrice: number;
  costPrice?: number;
  currentStock: number;
  minimumStock: number;
  maximumStock?: number;
  unitOfMeasure?: string;
  hsnCode?: string;
  gstRate?: number;
  supplierId?: string;
  barcode?: string;
  imageUrl?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductCategory {
  id: string;
  companyId: string;
  categoryName: string;
  parentCategoryId?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Supplier {
  id: string;
  companyId: string;
  supplierName: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  address?: string;
  gstin?: string;
  pan?: string;
  paymentTerms?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StockMovement {
  id: string;
  companyId: string;
  productId: string;
  movementType: 'purchase' | 'sale' | 'adjustment' | 'return';
  quantity: number;
  previousStock: number;
  newStock: number;
  referenceType?: string;
  referenceId?: string;
  movementDate: string;
  notes?: string;
  createdBy?: string;
  createdAt: string;
}

// ==================== INVOICING & BILLING ====================

export interface Customer {
  id: string;
  companyId: string;
  customerName: string;
  email?: string;
  phone?: string;
  billingAddress?: string;
  shippingAddress?: string;
  gstin?: string;
  pan?: string;
  customerType?: 'individual' | 'business';
  creditLimit?: number;
  paymentTerms?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Invoice {
  id: string;
  companyId: string;
  customerId: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate?: string;
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  paidAmount: number;
  balanceDue: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  paymentTerms?: string;
  notes?: string;
  termsConditions?: string;
  items: InvoiceItem[];
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceItem {
  id: string;
  invoiceId: string;
  productId?: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  taxAmount: number;
  discountPercent: number;
  discountAmount: number;
  lineTotal: number;
}

export interface Payment {
  id: string;
  companyId: string;
  invoiceId?: string;
  customerId?: string;
  paymentDate: string;
  amount: number;
  paymentMethod: 'cash' | 'bank_transfer' | 'upi' | 'card' | 'cheque';
  referenceNumber?: string;
  transactionId?: string;
  notes?: string;
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
}

// ==================== PAYROLL ====================

export interface Employee {
  id: string;
  companyId: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  dateOfJoining?: string;
  department?: string;
  designation?: string;
  employmentType?: 'full_time' | 'part_time' | 'contract';
  salaryStructureId?: string;
  bankAccountNumber?: string;
  ifscCode?: string;
  pan?: string;
  uan?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SalaryStructure {
  id: string;
  companyId: string;
  structureName: string;
  basicSalary: number;
  hra: number;
  specialAllowance: number;
  transportAllowance?: number;
  medicalAllowance?: number;
  otherAllowances?: Record<string, number>;
  pfContribution: number;
  esiContribution?: number;
  professionalTax?: number;
  otherDeductions?: Record<string, number>;
  ctc: number;
  monthlyGross: number;
  monthlyNet: number;
  createdAt: string;
  updatedAt: string;
}

export interface PayrollRun {
  id: string;
  companyId: string;
  payrollMonth: string;
  payDate: string;
  totalEmployees: number;
  totalGross: number;
  totalDeductions: number;
  totalNet: number;
  status: 'draft' | 'processed' | 'paid';
  processedBy?: string;
  processedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SalarySlip {
  id: string;
  payrollRunId: string;
  employeeId: string;
  payPeriod: string;
  workingDays: number;
  presentDays: number;
  leaves: number;
  basicSalary: number;
  hra: number;
  allowances: Record<string, number>;
  grossSalary: number;
  pfDeduction: number;
  taxDeduction: number;
  otherDeductions: Record<string, number>;
  totalDeductions: number;
  netSalary: number;
  status: 'generated' | 'sent' | 'paid';
  paymentDate?: string;
  createdAt: string;
}

// ==================== TAX COMPLIANCE ====================

export interface TaxFiling {
  id: string;
  companyId: string;
  filingType: 'gst_return' | 'income_tax' | 'tds';
  returnType: string;
  filingPeriod: 'monthly' | 'quarterly' | 'yearly';
  periodStart: string;
  periodEnd: string;
  dueDate: string;
  filingDate?: string;
  status: 'pending' | 'filed' | 'late';
  acknowledgementNumber?: string;
  taxAmount: number;
  interest?: number;
  penalty?: number;
  totalAmount: number;
  documents?: string[];
  notes?: string;
  filedBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface GSTReturn {
  id: string;
  companyId: string;
  taxFilingId: string;
  returnPeriod: string;
  gstin: string;
  outwardSupplies: number;
  inwardSupplies: number;
  igst: number;
  cgst: number;
  sgst: number;
  cess: number;
  totalTaxLiability: number;
  inputTaxCredit: number;
  taxPayable: number;
  createdAt: string;
  updatedAt: string;
}

// ==================== RECURRING PAYMENTS ====================

export interface RecurringPayment {
  id: string;
  companyId: string;
  paymentName: string;
  description?: string;
  amount: number;
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  startDate: string;
  endDate?: string;
  nextPaymentDate: string;
  lastPaymentDate?: string;
  category?: string;
  paymentMethod?: string;
  recipient?: string;
  isActive: boolean;
  autoExecute: boolean;
  notificationsEnabled: boolean;
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface RecurringPaymentHistory {
  id: string;
  recurringPaymentId: string;
  paymentDate: string;
  amount: number;
  status: 'success' | 'failed' | 'pending';
  transactionId?: string;
  errorMessage?: string;
  createdAt: string;
}

// ==================== INVESTMENTS ====================

export interface InvestmentAccount {
  id: string;
  companyId: string;
  userId?: string;
  accountType: 'stocks' | 'mutual_funds' | 'gold' | 'fixed_deposit' | 'bonds';
  accountName: string;
  platform?: string;
  accountNumber?: string;
  totalInvested: number;
  currentValue: number;
  returns: number;
  returnsPercentage: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Investment {
  id: string;
  investmentAccountId: string;
  investmentType: 'stock' | 'mutual_fund' | 'gold' | 'fd' | 'bond';
  assetName: string;
  assetCode?: string;
  purchaseDate: string;
  quantity?: number;
  purchasePrice?: number;
  currentPrice?: number;
  investedAmount: number;
  currentValue: number;
  returns: number;
  returnsPercentage: number;
  maturityDate?: string;
  interestRate?: number;
  status: 'active' | 'sold' | 'matured';
  createdAt: string;
  updatedAt: string;
}

export interface InvestmentTransaction {
  id: string;
  investmentId: string;
  transactionType: 'buy' | 'sell' | 'dividend' | 'interest';
  transactionDate: string;
  quantity?: number;
  pricePerUnit?: number;
  amount: number;
  fees?: number;
  tax?: number;
  netAmount: number;
  notes?: string;
  createdAt: string;
}

// ==================== REPORTS & ANALYTICS ====================

export interface Report {
  id: string;
  companyId: string;
  reportName: string;
  reportType: 'balance_sheet' | 'profit_loss' | 'cash_flow' | 'inventory_report' | 'payroll_report';
  dateFrom?: string;
  dateTo?: string;
  generatedBy?: string;
  fileUrl?: string;
  parameters?: Record<string, any>;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  companyId: string;
  userId?: string;
  action: 'create' | 'update' | 'delete' | 'login' | 'logout';
  entityType: string;
  entityId?: string;
  oldValues?: Record<string, any>;
  newValues?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
}

// ==================== UTILITY TYPES ====================

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface FilterParams {
  [key: string]: any;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ListResponse<T> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
  error?: string;
}
