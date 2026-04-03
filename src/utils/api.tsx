// Frontend API Client for Finance AI ERP System
import { projectId, publicAnonKey } from './supabase/info';
import { getCurrentUser } from './auth';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-e7e0ee1c`;

// Get company ID from current user, fallback to demo
function getCompanyId(): string {
  const user = getCurrentUser();
  return user?.companyId || 'demo-company-001';
}

// Export for backward compatibility
export const DEFAULT_COMPANY_ID = getCompanyId();

// ==================== API CLIENT ====================

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; data?: T; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`,
        ...options.headers,
      },
    });

    const result = await response.json();
    
    if (!response.ok) {
      console.error(`API Error at ${endpoint}:`, result);
      return { success: false, error: result.error || 'Request failed' };
    }

    return result;
  } catch (error) {
    console.error(`Network Error at ${endpoint}:`, error);
    return { success: false, error: String(error) };
  }
}

// ==================== TRANSACTION API ====================

export const TransactionAPI = {
  create: async (transaction: any) => {
    return apiRequest('/transactions', {
      method: 'POST',
      body: JSON.stringify({ ...transaction, companyId: getCompanyId() }),
    });
  },

  getAll: async () => {
    return apiRequest(`/transactions?companyId=${getCompanyId()}`);
  },

  getById: async (id: string) => {
    return apiRequest(`/transactions/${id}`);
  },

  update: async (id: string, updates: any) => {
    return apiRequest(`/transactions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  delete: async (id: string) => {
    return apiRequest(`/transactions/${id}`, { method: 'DELETE' });
  },
};

// ==================== PRODUCT API ====================

export const ProductAPI = {
  create: async (product: any) => {
    return apiRequest('/products', {
      method: 'POST',
      body: JSON.stringify({ ...product, companyId: DEFAULT_COMPANY_ID }),
    });
  },

  getAll: async () => {
    return apiRequest(`/products?companyId=${DEFAULT_COMPANY_ID}`);
  },

  getById: async (id: string) => {
    return apiRequest(`/products/${id}`);
  },

  update: async (id: string, updates: any) => {
    return apiRequest(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  delete: async (id: string) => {
    return apiRequest(`/products/${id}`, { method: 'DELETE' });
  },

  updateStock: async (id: string, quantity: number, movementType: 'add' | 'subtract') => {
    return apiRequest(`/products/${id}/stock`, {
      method: 'POST',
      body: JSON.stringify({ quantity, movementType }),
    });
  },
};

// ==================== EMPLOYEE API ====================

export const EmployeeAPI = {
  create: async (employee: any) => {
    return apiRequest('/employees', {
      method: 'POST',
      body: JSON.stringify({ ...employee, companyId: DEFAULT_COMPANY_ID }),
    });
  },

  getAll: async () => {
    return apiRequest(`/employees?companyId=${DEFAULT_COMPANY_ID}`);
  },

  getById: async (id: string) => {
    return apiRequest(`/employees/${id}`);
  },

  update: async (id: string, updates: any) => {
    return apiRequest(`/employees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  delete: async (id: string) => {
    return apiRequest(`/employees/${id}`, { method: 'DELETE' });
  },
};

// ==================== CUSTOMER API ====================

export const CustomerAPI = {
  create: async (customer: any) => {
    return apiRequest('/customers', {
      method: 'POST',
      body: JSON.stringify({ ...customer, companyId: DEFAULT_COMPANY_ID }),
    });
  },

  getAll: async () => {
    return apiRequest(`/customers?companyId=${DEFAULT_COMPANY_ID}`);
  },

  getById: async (id: string) => {
    return apiRequest(`/customers/${id}`);
  },

  update: async (id: string, updates: any) => {
    return apiRequest(`/customers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },
};

// ==================== INVOICE API ====================

export const InvoiceAPI = {
  create: async (invoice: any) => {
    return apiRequest('/invoices', {
      method: 'POST',
      body: JSON.stringify({ ...invoice, companyId: DEFAULT_COMPANY_ID }),
    });
  },

  getAll: async () => {
    return apiRequest(`/invoices?companyId=${DEFAULT_COMPANY_ID}`);
  },

  getById: async (id: string) => {
    return apiRequest(`/invoices/${id}`);
  },

  update: async (id: string, updates: any) => {
    return apiRequest(`/invoices/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },
};

// ==================== RECURRING PAYMENT API ====================

export const RecurringPaymentAPI = {
  create: async (payment: any) => {
    return apiRequest('/recurring-payments', {
      method: 'POST',
      body: JSON.stringify({ ...payment, companyId: DEFAULT_COMPANY_ID }),
    });
  },

  getAll: async () => {
    return apiRequest(`/recurring-payments?companyId=${DEFAULT_COMPANY_ID}`);
  },

  getById: async (id: string) => {
    return apiRequest(`/recurring-payments/${id}`);
  },

  update: async (id: string, updates: any) => {
    return apiRequest(`/recurring-payments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  delete: async (id: string) => {
    return apiRequest(`/recurring-payments/${id}`, { method: 'DELETE' });
  },
};

// ==================== INVESTMENT API ====================

export const InvestmentAPI = {
  create: async (investment: any) => {
    return apiRequest('/investments', {
      method: 'POST',
      body: JSON.stringify(investment),
    });
  },

  getByAccount: async (accountId: string) => {
    return apiRequest(`/investments?accountId=${accountId}`);
  },

  getById: async (id: string) => {
    return apiRequest(`/investments/${id}`);
  },

  update: async (id: string, updates: any) => {
    return apiRequest(`/investments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },
};

// ==================== INVESTMENT ACCOUNT API ====================

export const InvestmentAccountAPI = {
  create: async (account: any) => {
    return apiRequest('/investment-accounts', {
      method: 'POST',
      body: JSON.stringify({ ...account, companyId: DEFAULT_COMPANY_ID }),
    });
  },

  getAll: async () => {
    return apiRequest(`/investment-accounts?companyId=${DEFAULT_COMPANY_ID}`);
  },

  getById: async (id: string) => {
    return apiRequest(`/investment-accounts/${id}`);
  },
};

// ==================== TAX FILING API ====================

export const TaxFilingAPI = {
  create: async (filing: any) => {
    return apiRequest('/tax-filings', {
      method: 'POST',
      body: JSON.stringify({ ...filing, companyId: DEFAULT_COMPANY_ID }),
    });
  },

  getAll: async () => {
    return apiRequest(`/tax-filings?companyId=${DEFAULT_COMPANY_ID}`);
  },

  getById: async (id: string) => {
    return apiRequest(`/tax-filings/${id}`);
  },

  update: async (id: string, updates: any) => {
    return apiRequest(`/tax-filings/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },
};

// ==================== SUPPLIER API ====================

export const SupplierAPI = {
  create: async (supplier: any) => {
    return apiRequest('/suppliers', {
      method: 'POST',
      body: JSON.stringify({ ...supplier, companyId: DEFAULT_COMPANY_ID }),
    });
  },

  getAll: async () => {
    return apiRequest(`/suppliers?companyId=${DEFAULT_COMPANY_ID}`);
  },

  getById: async (id: string) => {
    return apiRequest(`/suppliers/${id}`);
  },
};

// ==================== COMPANY API ====================

export const CompanyAPI = {
  create: async (company: any) => {
    return apiRequest('/companies', {
      method: 'POST',
      body: JSON.stringify(company),
    });
  },

  getById: async (id: string) => {
    return apiRequest(`/companies/${id}`);
  },

  update: async (id: string, updates: any) => {
    return apiRequest(`/companies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },
};

// ==================== SALARY STRUCTURE API ====================

export const SalaryStructureAPI = {
  create: async (structure: any) => {
    return apiRequest('/salary-structures', {
      method: 'POST',
      body: JSON.stringify({ ...structure, companyId: DEFAULT_COMPANY_ID }),
    });
  },

  getAll: async () => {
    return apiRequest(`/salary-structures?companyId=${DEFAULT_COMPANY_ID}`);
  },

  getById: async (id: string) => {
    return apiRequest(`/salary-structures/${id}`);
  },
};

// ==================== PAYMENT API ====================

export const PaymentAPI = {
  create: async (payment: any) => {
    return apiRequest('/payments', {
      method: 'POST',
      body: JSON.stringify({ ...payment, companyId: DEFAULT_COMPANY_ID }),
    });
  },

  getAll: async () => {
    return apiRequest(`/payments?companyId=${DEFAULT_COMPANY_ID}`);
  },

  getById: async (id: string) => {
    return apiRequest(`/payments/${id}`);
  },
};

// ==================== HEALTH CHECK ====================

export const HealthAPI = {
  check: async () => {
    return apiRequest('/health');
  },
};
