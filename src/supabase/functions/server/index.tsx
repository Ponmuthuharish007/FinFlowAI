import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as routes from "./routes.tsx";
import * as authRoutes from "./auth-routes.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-e7e0ee1c/health", (c) => {
  return c.json({ status: "ok", message: "Finance AI API Server Running" });
});

// ==================== AUTHENTICATION ROUTES ====================
app.post("/make-server-e7e0ee1c/auth/signup", authRoutes.signupRoute);
app.post("/make-server-e7e0ee1c/auth/login", authRoutes.loginRoute);
app.post("/make-server-e7e0ee1c/auth/logout", authRoutes.logoutRoute);
app.get("/make-server-e7e0ee1c/auth/verify", authRoutes.verifyRoute);
app.post("/make-server-e7e0ee1c/auth/change-password", authRoutes.changePasswordRoute);

// ==================== TRANSACTION ROUTES ====================
app.post("/make-server-e7e0ee1c/transactions", routes.createTransactionRoute);
app.get("/make-server-e7e0ee1c/transactions", routes.getTransactionsRoute);
app.get("/make-server-e7e0ee1c/transactions/:id", routes.getTransactionRoute);
app.put("/make-server-e7e0ee1c/transactions/:id", routes.updateTransactionRoute);
app.delete("/make-server-e7e0ee1c/transactions/:id", routes.deleteTransactionRoute);

// ==================== PRODUCT ROUTES ====================
app.post("/make-server-e7e0ee1c/products", routes.createProductRoute);
app.get("/make-server-e7e0ee1c/products", routes.getProductsRoute);
app.get("/make-server-e7e0ee1c/products/:id", routes.getProductRoute);
app.put("/make-server-e7e0ee1c/products/:id", routes.updateProductRoute);
app.delete("/make-server-e7e0ee1c/products/:id", routes.deleteProductRoute);
app.post("/make-server-e7e0ee1c/products/:id/stock", routes.updateProductStockRoute);

// ==================== EMPLOYEE ROUTES ====================
app.post("/make-server-e7e0ee1c/employees", routes.createEmployeeRoute);
app.get("/make-server-e7e0ee1c/employees", routes.getEmployeesRoute);
app.get("/make-server-e7e0ee1c/employees/:id", routes.getEmployeeRoute);
app.put("/make-server-e7e0ee1c/employees/:id", routes.updateEmployeeRoute);
app.delete("/make-server-e7e0ee1c/employees/:id", routes.deleteEmployeeRoute);

// ==================== CUSTOMER ROUTES ====================
app.post("/make-server-e7e0ee1c/customers", routes.createCustomerRoute);
app.get("/make-server-e7e0ee1c/customers", routes.getCustomersRoute);
app.get("/make-server-e7e0ee1c/customers/:id", routes.getCustomerRoute);
app.put("/make-server-e7e0ee1c/customers/:id", routes.updateCustomerRoute);

// ==================== INVOICE ROUTES ====================
app.post("/make-server-e7e0ee1c/invoices", routes.createInvoiceRoute);
app.get("/make-server-e7e0ee1c/invoices", routes.getInvoicesRoute);
app.get("/make-server-e7e0ee1c/invoices/:id", routes.getInvoiceRoute);
app.put("/make-server-e7e0ee1c/invoices/:id", routes.updateInvoiceRoute);

// ==================== RECURRING PAYMENT ROUTES ====================
app.post("/make-server-e7e0ee1c/recurring-payments", routes.createRecurringPaymentRoute);
app.get("/make-server-e7e0ee1c/recurring-payments", routes.getRecurringPaymentsRoute);
app.get("/make-server-e7e0ee1c/recurring-payments/:id", routes.getRecurringPaymentRoute);
app.put("/make-server-e7e0ee1c/recurring-payments/:id", routes.updateRecurringPaymentRoute);
app.delete("/make-server-e7e0ee1c/recurring-payments/:id", routes.deleteRecurringPaymentRoute);

// ==================== INVESTMENT ROUTES ====================
app.post("/make-server-e7e0ee1c/investments", routes.createInvestmentRoute);
app.get("/make-server-e7e0ee1c/investments", routes.getInvestmentsRoute);
app.get("/make-server-e7e0ee1c/investments/:id", routes.getInvestmentRoute);
app.put("/make-server-e7e0ee1c/investments/:id", routes.updateInvestmentRoute);

// ==================== INVESTMENT ACCOUNT ROUTES ====================
app.post("/make-server-e7e0ee1c/investment-accounts", routes.createInvestmentAccountRoute);
app.get("/make-server-e7e0ee1c/investment-accounts", routes.getInvestmentAccountsRoute);
app.get("/make-server-e7e0ee1c/investment-accounts/:id", routes.getInvestmentAccountRoute);

// ==================== TAX FILING ROUTES ====================
app.post("/make-server-e7e0ee1c/tax-filings", routes.createTaxFilingRoute);
app.get("/make-server-e7e0ee1c/tax-filings", routes.getTaxFilingsRoute);
app.get("/make-server-e7e0ee1c/tax-filings/:id", routes.getTaxFilingRoute);
app.put("/make-server-e7e0ee1c/tax-filings/:id", routes.updateTaxFilingRoute);

// ==================== SUPPLIER ROUTES ====================
app.post("/make-server-e7e0ee1c/suppliers", routes.createSupplierRoute);
app.get("/make-server-e7e0ee1c/suppliers", routes.getSuppliersRoute);
app.get("/make-server-e7e0ee1c/suppliers/:id", routes.getSupplierRoute);

// ==================== COMPANY ROUTES ====================
app.post("/make-server-e7e0ee1c/companies", routes.createCompanyRoute);
app.get("/make-server-e7e0ee1c/companies/:id", routes.getCompanyRoute);
app.put("/make-server-e7e0ee1c/companies/:id", routes.updateCompanyRoute);

// ==================== SALARY STRUCTURE ROUTES ====================
app.post("/make-server-e7e0ee1c/salary-structures", routes.createSalaryStructureRoute);
app.get("/make-server-e7e0ee1c/salary-structures", routes.getSalaryStructuresRoute);
app.get("/make-server-e7e0ee1c/salary-structures/:id", routes.getSalaryStructureRoute);

// ==================== PAYMENT ROUTES ====================
app.post("/make-server-e7e0ee1c/payments", routes.createPaymentRoute);
app.get("/make-server-e7e0ee1c/payments", routes.getPaymentsRoute);
app.get("/make-server-e7e0ee1c/payments/:id", routes.getPaymentRoute);

Deno.serve(app.fetch);