import { useState, useEffect } from 'react';
import { Login } from './components/Login';
import { SignUp } from './components/SignUp';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Accounting } from './components/Accounting';
import { Inventory } from './components/Inventory';
import { TaxCompliance } from './components/TaxCompliance';
import { Payroll } from './components/Payroll';
import { QuickInvoice } from './components/QuickInvoice';
import { QuickBilling } from './components/QuickBilling';
import { RecurringPayments } from './components/RecurringPayments';
import { Calculator } from './components/Calculator';
import { Investments } from './components/Investments';
import { FloatingActionButton } from './components/FloatingActionButton';
import { isAuthenticated, logout, getCurrentUser } from './utils/auth';
import { toast } from 'sonner@2.0.3';

function Settings() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">Configure your Finance AI system settings</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-6 border border-border bg-card rounded-xl shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:translate-y-[-1px] transition-all duration-200 cursor-pointer group">
          <h3 className="font-semibold mb-2 tracking-tight">Company Settings</h3>
          <p className="text-sm text-muted-foreground">Manage company information and preferences</p>
        </div>
        <div className="p-6 border border-border bg-card rounded-xl shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:translate-y-[-1px] transition-all duration-200 cursor-pointer group">
          <h3 className="font-semibold mb-2 tracking-tight">User Management</h3>
          <p className="text-sm text-muted-foreground">Add and manage user accounts and permissions</p>
        </div>
        <div className="p-6 border border-border bg-card rounded-xl shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:translate-y-[-1px] transition-all duration-200 cursor-pointer group">
          <h3 className="font-semibold mb-2 tracking-tight">Tax Configuration</h3>
          <p className="text-sm text-muted-foreground">Configure GST rates and tax settings</p>
        </div>
        <div className="p-6 border border-border bg-card rounded-xl shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:translate-y-[-1px] transition-all duration-200 cursor-pointer group">
          <h3 className="font-semibold mb-2 tracking-tight">Integration</h3>
          <p className="text-sm text-muted-foreground">Connect with banks and third-party services</p>
        </div>
        <div className="p-6 border border-border bg-card rounded-xl shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:translate-y-[-1px] transition-all duration-200 cursor-pointer group">
          <h3 className="font-semibold mb-2 tracking-tight">Backup & Security</h3>
          <p className="text-sm text-muted-foreground">Manage data backup and security settings</p>
        </div>
        <div className="p-6 border border-border bg-card rounded-xl shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:translate-y-[-1px] transition-all duration-200 cursor-pointer group">
          <h3 className="font-semibold mb-2 tracking-tight">Reports & Analytics</h3>
          <p className="text-sm text-muted-foreground">Customize reports and analytics preferences</p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [authState, setAuthState] = useState<'login' | 'signup'>('login');
  const [authenticated, setAuthenticated] = useState(false);
  const [activeModule, setActiveModule] = useState('dashboard');
  const [currentUser, setCurrentUser] = useState<any>(null);

  // Check authentication on mount
  useEffect(() => {
    const checkAuth = () => {
      const isAuth = isAuthenticated();
      setAuthenticated(isAuth);
      if (isAuth) {
        const user = getCurrentUser();
        setCurrentUser(user);
      }
    };

    checkAuth();
  }, []);

  const handleLogin = () => {
    setAuthenticated(true);
    const user = getCurrentUser();
    setCurrentUser(user);
    setAuthState('login');
  };

  const handleLogout = async () => {
    try {
      await logout();
      setAuthenticated(false);
      setCurrentUser(null);
      setActiveModule('dashboard');
      toast.success('Logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Error logging out');
    }
  };

  const handleSignUpClick = () => {
    setAuthState('signup');
  };

  const handleBackToLogin = () => {
    setAuthState('login');
  };

  const handleSignUpSuccess = () => {
    setAuthenticated(true);
    const user = getCurrentUser();
    setCurrentUser(user);
    setAuthState('login');
  };

  const handleQuickInvoice = () => {
    setActiveModule('quick-invoice');
  };

  const handleQuickBilling = () => {
    setActiveModule('quick-billing');
  };

  const handleCalculator = (tab?: 'gst' | 'tax' | 'salary') => {
    setActiveModule('calculator');
    if (tab) {
      // Store the tab selection for the Calculator component
      sessionStorage.setItem('calculatorTab', tab);
    }
  };

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return (
          <Dashboard 
            onQuickInvoice={handleQuickInvoice}
            onQuickBilling={handleQuickBilling}
            onCalculator={handleCalculator}
            onModuleChange={setActiveModule}
          />
        );
      case 'recurring-payments':
        return <RecurringPayments />;
      case 'investments':
        return <Investments />;
      case 'calculator':
        const tab = sessionStorage.getItem('calculatorTab') as 'gst' | 'tax' | 'salary' | null;
        sessionStorage.removeItem('calculatorTab');
        return <Calculator defaultTab={tab || 'gst'} />;
      case 'quick-invoice':
        return <QuickInvoice />;
      case 'quick-billing':
        return <QuickBilling />;
      case 'accounting':
        return <Accounting onCalculator={handleCalculator} />;
      case 'inventory':
        return <Inventory onCalculator={handleCalculator} />;
      case 'tax':
        return <TaxCompliance onCalculator={handleCalculator} />;
      case 'payroll':
        return <Payroll onCalculator={handleCalculator} />;
      case 'settings':
        return <Settings />;
      default:
        return (
          <Dashboard 
            onQuickInvoice={handleQuickInvoice}
            onQuickBilling={handleQuickBilling}
            onCalculator={handleCalculator}
            onModuleChange={setActiveModule}
          />
        );
    }
  };

  // Show login/signup if not authenticated
  if (!authenticated) {
    if (authState === 'signup') {
      return (
        <SignUp 
          onSignUpSuccess={handleSignUpSuccess}
          onBackToLogin={handleBackToLogin}
        />
      );
    }
    
    return (
      <Login 
        onLogin={handleLogin}
        onSignUpClick={handleSignUpClick}
      />
    );
  }

  return (
    <Layout 
      activeModule={activeModule} 
      onModuleChange={setActiveModule} 
      onLogout={handleLogout}
      currentUser={currentUser}
    >
      {renderModule()}
      <FloatingActionButton 
        onQuickInvoice={handleQuickInvoice}
        onQuickBilling={handleQuickBilling}
      />
    </Layout>
  );
}