import { useState } from 'react';
import { cn } from './ui/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from './ui/sidebar';
import {
  LayoutDashboard,
  Calculator,
  Package,
  FileText,
  Users,
  Settings,
  Zap,
  Receipt,
  Moon,
  Sun,
  Repeat,
  TrendingUp,
  LogOut,
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface LayoutProps {
  children: React.ReactNode;
  activeModule: string;
  onModuleChange: (module: string) => void;
  onLogout: () => void;
  currentUser?: {
    userId: string;
    email: string;
    fullName: string;
    companyId: string;
    role: string;
  } | null;
}

const menuItems = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    id: 'recurring-payments',
    title: 'Auto-Payments',
    icon: Repeat,
  },
  {
    id: 'investments',
    title: 'Investments',
    icon: TrendingUp,
  },
  {
    id: 'calculator',
    title: 'Calculator',
    icon: Calculator,
  },
  {
    id: 'quick-invoice',
    title: 'Quick Invoice',
    icon: Zap,
  },
  {
    id: 'quick-billing',
    title: 'Quick Billing',
    icon: Receipt,
  },
  {
    id: 'accounting',
    title: 'Accounting',
    icon: Calculator,
  },
  {
    id: 'inventory',
    title: 'Inventory',
    icon: Package,
  },
  {
    id: 'tax',
    title: 'Tax Compliance',
    icon: FileText,
  },
  {
    id: 'payroll',
    title: 'Payroll',
    icon: Users,
  },
  {
    id: 'settings',
    title: 'Settings',
    icon: Settings,
  },
];

export function Layout({ children, activeModule, onModuleChange, onLogout, currentUser }: LayoutProps) {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const getUserInitials = () => {
    if (!currentUser?.fullName) return 'U';
    const names = currentUser.fullName.split(' ');
    if (names.length >= 2) {
      return `${names[0][0]}${names[1][0]}`.toUpperCase();
    }
    return currentUser.fullName.substring(0, 2).toUpperCase();
  };

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <Sidebar variant="inset" className="border-r border-border">
          <SidebarHeader>
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-sm">
                <Calculator className="h-4 w-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold tracking-tight">Finance AI</span>
                <span className="truncate text-xs text-muted-foreground">Smart Financial Management</span>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-medium px-4 mb-1">Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        asChild
                        onClick={() => onModuleChange(item.id)}
                        className={cn(
                          'relative rounded-lg transition-all duration-200',
                          activeModule === item.id
                            ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:h-5 before:w-[3px] before:rounded-r-full before:bg-primary'
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                        )}
                      >
                        <a href="#" className="flex items-center gap-3 px-3">
                          <item.icon className={cn(
                            "h-4 w-4 transition-colors duration-200",
                            activeModule === item.id ? 'text-primary' : ''
                          )} />
                          <span>{item.title}</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <div className="p-4 space-y-3">
              {/* User Info */}
              {currentUser && (
                <div className="p-3 rounded-xl bg-muted/50 border border-border">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold text-sm shadow-sm">
                      {getUserInitials()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{currentUser.fullName}</p>
                      <p className="text-xs text-muted-foreground truncate">{currentUser.email}</p>
                      <Badge variant="secondary" className="mt-1 text-[10px] font-medium">
                        {currentUser.role}
                      </Badge>
                    </div>
                  </div>
                </div>
              )}
              
              <Button
                variant="outline"
                size="sm"
                onClick={toggleTheme}
                className="w-full gap-2"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onLogout}
                className="w-full gap-2 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>
        <main className="flex flex-1 flex-col overflow-hidden">
          <header className="border-b border-border bg-card/80 backdrop-blur-sm shadow-[var(--shadow-card)]">
            <div className="flex h-14 items-center px-4">
              <SidebarTrigger />
              <div className="flex-1" />
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="gap-1.5 px-2.5 py-1 text-[11px] font-medium">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>System Active</span>
                </Badge>
              </div>
            </div>
          </header>
          <div className="flex-1 overflow-auto bg-background">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}