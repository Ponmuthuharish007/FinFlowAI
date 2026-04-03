// API Routes for Finance AI ERP System
import type { Context } from "npm:hono";
import * as db from './database.tsx';
import type { 
  Transaction, Product, Employee, Customer, Invoice,
  RecurringPayment, Investment, TaxFiling, Supplier,
  InvestmentAccount, SalaryStructure, Company, User
} from './models.tsx';

// ==================== TRANSACTION ROUTES ====================

export async function createTransactionRoute(c: Context) {
  try {
    const body = await c.req.json();
    const transaction = await db.createTransaction(body);
    return c.json({ success: true, data: transaction });
  } catch (error) {
    console.error('Error creating transaction:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getTransactionsRoute(c: Context) {
  try {
    const companyId = c.req.query('companyId');
    if (!companyId) {
      return c.json({ success: false, error: 'companyId is required' }, 400);
    }
    const transactions = await db.getTransactionsByCompany(companyId);
    return c.json({ success: true, data: transactions });
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getTransactionRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const transaction = await db.getTransaction(id);
    if (!transaction) {
      return c.json({ success: false, error: 'Transaction not found' }, 404);
    }
    return c.json({ success: true, data: transaction });
  } catch (error) {
    console.error('Error fetching transaction:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function updateTransactionRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const updates = await c.req.json();
    const transaction = await db.updateTransaction(id, updates);
    if (!transaction) {
      return c.json({ success: false, error: 'Transaction not found' }, 404);
    }
    return c.json({ success: true, data: transaction });
  } catch (error) {
    console.error('Error updating transaction:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function deleteTransactionRoute(c: Context) {
  try {
    const id = c.req.param('id');
    await db.deleteTransaction(id);
    return c.json({ success: true, message: 'Transaction deleted' });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

// ==================== PRODUCT ROUTES ====================

export async function createProductRoute(c: Context) {
  try {
    const body = await c.req.json();
    const product = await db.createProduct(body);
    return c.json({ success: true, data: product });
  } catch (error) {
    console.error('Error creating product:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getProductsRoute(c: Context) {
  try {
    const companyId = c.req.query('companyId');
    if (!companyId) {
      return c.json({ success: false, error: 'companyId is required' }, 400);
    }
    const products = await db.getProductsByCompany(companyId);
    return c.json({ success: true, data: products });
  } catch (error) {
    console.error('Error fetching products:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getProductRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const product = await db.getProduct(id);
    if (!product) {
      return c.json({ success: false, error: 'Product not found' }, 404);
    }
    return c.json({ success: true, data: product });
  } catch (error) {
    console.error('Error fetching product:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function updateProductRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const updates = await c.req.json();
    const product = await db.updateProduct(id, updates);
    if (!product) {
      return c.json({ success: false, error: 'Product not found' }, 404);
    }
    return c.json({ success: true, data: product });
  } catch (error) {
    console.error('Error updating product:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function deleteProductRoute(c: Context) {
  try {
    const id = c.req.param('id');
    await db.deleteProduct(id);
    return c.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    console.error('Error deleting product:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function updateProductStockRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const { quantity, movementType } = await c.req.json();
    const product = await db.updateProductStock(id, quantity, movementType);
    if (!product) {
      return c.json({ success: false, error: 'Product not found' }, 404);
    }
    return c.json({ success: true, data: product });
  } catch (error) {
    console.error('Error updating product stock:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

// ==================== EMPLOYEE ROUTES ====================

export async function createEmployeeRoute(c: Context) {
  try {
    const body = await c.req.json();
    const employee = await db.createEmployee(body);
    return c.json({ success: true, data: employee });
  } catch (error) {
    console.error('Error creating employee:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getEmployeesRoute(c: Context) {
  try {
    const companyId = c.req.query('companyId');
    if (!companyId) {
      return c.json({ success: false, error: 'companyId is required' }, 400);
    }
    const employees = await db.getEmployeesByCompany(companyId);
    return c.json({ success: true, data: employees });
  } catch (error) {
    console.error('Error fetching employees:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getEmployeeRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const employee = await db.getEmployee(id);
    if (!employee) {
      return c.json({ success: false, error: 'Employee not found' }, 404);
    }
    return c.json({ success: true, data: employee });
  } catch (error) {
    console.error('Error fetching employee:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function updateEmployeeRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const updates = await c.req.json();
    const employee = await db.updateEmployee(id, updates);
    if (!employee) {
      return c.json({ success: false, error: 'Employee not found' }, 404);
    }
    return c.json({ success: true, data: employee });
  } catch (error) {
    console.error('Error updating employee:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function deleteEmployeeRoute(c: Context) {
  try {
    const id = c.req.param('id');
    await db.deleteEmployee(id);
    return c.json({ success: true, message: 'Employee deleted' });
  } catch (error) {
    console.error('Error deleting employee:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

// ==================== CUSTOMER ROUTES ====================

export async function createCustomerRoute(c: Context) {
  try {
    const body = await c.req.json();
    const customer = await db.createCustomer(body);
    return c.json({ success: true, data: customer });
  } catch (error) {
    console.error('Error creating customer:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getCustomersRoute(c: Context) {
  try {
    const companyId = c.req.query('companyId');
    if (!companyId) {
      return c.json({ success: false, error: 'companyId is required' }, 400);
    }
    const customers = await db.getCustomersByCompany(companyId);
    return c.json({ success: true, data: customers });
  } catch (error) {
    console.error('Error fetching customers:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getCustomerRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const customer = await db.getCustomer(id);
    if (!customer) {
      return c.json({ success: false, error: 'Customer not found' }, 404);
    }
    return c.json({ success: true, data: customer });
  } catch (error) {
    console.error('Error fetching customer:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function updateCustomerRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const updates = await c.req.json();
    const customer = await db.updateCustomer(id, updates);
    if (!customer) {
      return c.json({ success: false, error: 'Customer not found' }, 404);
    }
    return c.json({ success: true, data: customer });
  } catch (error) {
    console.error('Error updating customer:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

// ==================== INVOICE ROUTES ====================

export async function createInvoiceRoute(c: Context) {
  try {
    const body = await c.req.json();
    const invoice = await db.createInvoice(body);
    return c.json({ success: true, data: invoice });
  } catch (error) {
    console.error('Error creating invoice:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getInvoicesRoute(c: Context) {
  try {
    const companyId = c.req.query('companyId');
    if (!companyId) {
      return c.json({ success: false, error: 'companyId is required' }, 400);
    }
    const invoices = await db.getInvoicesByCompany(companyId);
    return c.json({ success: true, data: invoices });
  } catch (error) {
    console.error('Error fetching invoices:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getInvoiceRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const invoice = await db.getInvoice(id);
    if (!invoice) {
      return c.json({ success: false, error: 'Invoice not found' }, 404);
    }
    return c.json({ success: true, data: invoice });
  } catch (error) {
    console.error('Error fetching invoice:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function updateInvoiceRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const updates = await c.req.json();
    const invoice = await db.updateInvoice(id, updates);
    if (!invoice) {
      return c.json({ success: false, error: 'Invoice not found' }, 404);
    }
    return c.json({ success: true, data: invoice });
  } catch (error) {
    console.error('Error updating invoice:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

// ==================== RECURRING PAYMENT ROUTES ====================

export async function createRecurringPaymentRoute(c: Context) {
  try {
    const body = await c.req.json();
    const payment = await db.createRecurringPayment(body);
    return c.json({ success: true, data: payment });
  } catch (error) {
    console.error('Error creating recurring payment:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getRecurringPaymentsRoute(c: Context) {
  try {
    const companyId = c.req.query('companyId');
    if (!companyId) {
      return c.json({ success: false, error: 'companyId is required' }, 400);
    }
    const payments = await db.getRecurringPaymentsByCompany(companyId);
    return c.json({ success: true, data: payments });
  } catch (error) {
    console.error('Error fetching recurring payments:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getRecurringPaymentRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const payment = await db.getRecurringPayment(id);
    if (!payment) {
      return c.json({ success: false, error: 'Recurring payment not found' }, 404);
    }
    return c.json({ success: true, data: payment });
  } catch (error) {
    console.error('Error fetching recurring payment:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function updateRecurringPaymentRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const updates = await c.req.json();
    const payment = await db.updateRecurringPayment(id, updates);
    if (!payment) {
      return c.json({ success: false, error: 'Recurring payment not found' }, 404);
    }
    return c.json({ success: true, data: payment });
  } catch (error) {
    console.error('Error updating recurring payment:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function deleteRecurringPaymentRoute(c: Context) {
  try {
    const id = c.req.param('id');
    await db.deleteRecurringPayment(id);
    return c.json({ success: true, message: 'Recurring payment deleted' });
  } catch (error) {
    console.error('Error deleting recurring payment:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

// ==================== INVESTMENT ROUTES ====================

export async function createInvestmentRoute(c: Context) {
  try {
    const body = await c.req.json();
    const investment = await db.createInvestment(body);
    return c.json({ success: true, data: investment });
  } catch (error) {
    console.error('Error creating investment:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getInvestmentsRoute(c: Context) {
  try {
    const accountId = c.req.query('accountId');
    if (!accountId) {
      return c.json({ success: false, error: 'accountId is required' }, 400);
    }
    const investments = await db.getInvestmentsByAccount(accountId);
    return c.json({ success: true, data: investments });
  } catch (error) {
    console.error('Error fetching investments:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getInvestmentRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const investment = await db.getInvestment(id);
    if (!investment) {
      return c.json({ success: false, error: 'Investment not found' }, 404);
    }
    return c.json({ success: true, data: investment });
  } catch (error) {
    console.error('Error fetching investment:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function updateInvestmentRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const updates = await c.req.json();
    const investment = await db.updateInvestment(id, updates);
    if (!investment) {
      return c.json({ success: false, error: 'Investment not found' }, 404);
    }
    return c.json({ success: true, data: investment });
  } catch (error) {
    console.error('Error updating investment:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

// ==================== INVESTMENT ACCOUNT ROUTES ====================

export async function createInvestmentAccountRoute(c: Context) {
  try {
    const body = await c.req.json();
    const account = await db.createInvestmentAccount(body);
    return c.json({ success: true, data: account });
  } catch (error) {
    console.error('Error creating investment account:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getInvestmentAccountsRoute(c: Context) {
  try {
    const companyId = c.req.query('companyId');
    if (!companyId) {
      return c.json({ success: false, error: 'companyId is required' }, 400);
    }
    const accounts = await db.getInvestmentAccountsByCompany(companyId);
    return c.json({ success: true, data: accounts });
  } catch (error) {
    console.error('Error fetching investment accounts:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getInvestmentAccountRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const account = await db.getInvestmentAccount(id);
    if (!account) {
      return c.json({ success: false, error: 'Investment account not found' }, 404);
    }
    return c.json({ success: true, data: account });
  } catch (error) {
    console.error('Error fetching investment account:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

// ==================== TAX FILING ROUTES ====================

export async function createTaxFilingRoute(c: Context) {
  try {
    const body = await c.req.json();
    const filing = await db.createTaxFiling(body);
    return c.json({ success: true, data: filing });
  } catch (error) {
    console.error('Error creating tax filing:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getTaxFilingsRoute(c: Context) {
  try {
    const companyId = c.req.query('companyId');
    if (!companyId) {
      return c.json({ success: false, error: 'companyId is required' }, 400);
    }
    const filings = await db.getTaxFilingsByCompany(companyId);
    return c.json({ success: true, data: filings });
  } catch (error) {
    console.error('Error fetching tax filings:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getTaxFilingRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const filing = await db.getTaxFiling(id);
    if (!filing) {
      return c.json({ success: false, error: 'Tax filing not found' }, 404);
    }
    return c.json({ success: true, data: filing });
  } catch (error) {
    console.error('Error fetching tax filing:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function updateTaxFilingRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const updates = await c.req.json();
    const filing = await db.updateTaxFiling(id, updates);
    if (!filing) {
      return c.json({ success: false, error: 'Tax filing not found' }, 404);
    }
    return c.json({ success: true, data: filing });
  } catch (error) {
    console.error('Error updating tax filing:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

// ==================== SUPPLIER ROUTES ====================

export async function createSupplierRoute(c: Context) {
  try {
    const body = await c.req.json();
    const supplier = await db.createSupplier(body);
    return c.json({ success: true, data: supplier });
  } catch (error) {
    console.error('Error creating supplier:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getSuppliersRoute(c: Context) {
  try {
    const companyId = c.req.query('companyId');
    if (!companyId) {
      return c.json({ success: false, error: 'companyId is required' }, 400);
    }
    const suppliers = await db.getSuppliersByCompany(companyId);
    return c.json({ success: true, data: suppliers });
  } catch (error) {
    console.error('Error fetching suppliers:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getSupplierRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const supplier = await db.getSupplier(id);
    if (!supplier) {
      return c.json({ success: false, error: 'Supplier not found' }, 404);
    }
    return c.json({ success: true, data: supplier });
  } catch (error) {
    console.error('Error fetching supplier:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

// ==================== COMPANY ROUTES ====================

export async function createCompanyRoute(c: Context) {
  try {
    const body = await c.req.json();
    const company = await db.createCompany(body);
    return c.json({ success: true, data: company });
  } catch (error) {
    console.error('Error creating company:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getCompanyRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const company = await db.getCompany(id);
    if (!company) {
      return c.json({ success: false, error: 'Company not found' }, 404);
    }
    return c.json({ success: true, data: company });
  } catch (error) {
    console.error('Error fetching company:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function updateCompanyRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const updates = await c.req.json();
    const company = await db.updateCompany(id, updates);
    if (!company) {
      return c.json({ success: false, error: 'Company not found' }, 404);
    }
    return c.json({ success: true, data: company });
  } catch (error) {
    console.error('Error updating company:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

// ==================== SALARY STRUCTURE ROUTES ====================

export async function createSalaryStructureRoute(c: Context) {
  try {
    const body = await c.req.json();
    const structure = await db.createSalaryStructure(body);
    return c.json({ success: true, data: structure });
  } catch (error) {
    console.error('Error creating salary structure:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getSalaryStructuresRoute(c: Context) {
  try {
    const companyId = c.req.query('companyId');
    if (!companyId) {
      return c.json({ success: false, error: 'companyId is required' }, 400);
    }
    const structures = await db.getSalaryStructuresByCompany(companyId);
    return c.json({ success: true, data: structures });
  } catch (error) {
    console.error('Error fetching salary structures:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getSalaryStructureRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const structure = await db.getSalaryStructure(id);
    if (!structure) {
      return c.json({ success: false, error: 'Salary structure not found' }, 404);
    }
    return c.json({ success: true, data: structure });
  } catch (error) {
    console.error('Error fetching salary structure:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

// ==================== PAYMENT ROUTES ====================

export async function createPaymentRoute(c: Context) {
  try {
    const body = await c.req.json();
    const payment = await db.createPayment(body);
    return c.json({ success: true, data: payment });
  } catch (error) {
    console.error('Error creating payment:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getPaymentsRoute(c: Context) {
  try {
    const companyId = c.req.query('companyId');
    if (!companyId) {
      return c.json({ success: false, error: 'companyId is required' }, 400);
    }
    const payments = await db.getPaymentsByCompany(companyId);
    return c.json({ success: true, data: payments });
  } catch (error) {
    console.error('Error fetching payments:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}

export async function getPaymentRoute(c: Context) {
  try {
    const id = c.req.param('id');
    const payment = await db.getPayment(id);
    if (!payment) {
      return c.json({ success: false, error: 'Payment not found' }, 404);
    }
    return c.json({ success: true, data: payment });
  } catch (error) {
    console.error('Error fetching payment:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
}
