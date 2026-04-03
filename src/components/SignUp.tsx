import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Checkbox } from './ui/checkbox';
import {
  Brain,
  Mail,
  Lock,
  Sparkles,
  TrendingUp,
  Shield,
  Zap,
  User,
  Building2,
  ArrowLeft,
  Loader2,
} from 'lucide-react';
import loginBg from 'figma:asset/4a00e1fa4154afd2265d864835ae69df2738e68a.png';
import { signup } from '../utils/auth';
import { toast } from 'sonner@2.0.3';

interface SignUpProps {
  onSignUpSuccess: () => void;
  onBackToLogin: () => void;
}

export function SignUp({ onSignUpSuccess, onBackToLogin }: SignUpProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [createCompany, setCreateCompany] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!fullName || !email || !password) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (createCompany && !companyName) {
      toast.error('Please enter your company name');
      return;
    }

    if (!agreeToTerms) {
      toast.error('Please accept the Terms of Service and Privacy Policy');
      return;
    }

    setIsLoading(true);

    try {
      const result = await signup(
        email,
        password,
        fullName,
        createCompany ? companyName : undefined
      );

      if (result.success) {
        toast.success('Account created successfully! Welcome to Finance AI! 🎉');
        setTimeout(() => {
          onSignUpSuccess();
        }, 500);
      } else {
        toast.error(result.error || 'Failed to create account');
      }
    } catch (error) {
      toast.error('An error occurred during sign up');
      console.error('Sign up error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const socialLogins = [
    {
      id: 'google',
      name: 'Google',
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="currentColor"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="currentColor"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="currentColor"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
      ),
      color: 'from-red-500/20 to-orange-500/20',
    },
    {
      id: 'facebook',
      name: 'Facebook',
      icon: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      color: 'from-blue-500/20 to-blue-600/20',
    },
    {
      id: 'twitter',
      name: 'X',
      icon: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      color: 'from-gray-700/20 to-gray-900/20',
    },
  ];

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-background">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.03]"
        style={{
          backgroundImage: `url(${loginBg})`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Branding */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="flex items-center justify-center lg:justify-start gap-4">
                <div className="p-3 rounded-xl bg-primary shadow-sm">
                  <Brain className="h-8 w-8 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold tracking-tight text-foreground">
                    Finance AI
                  </h1>
                  <p className="text-sm text-muted-foreground mt-1 tracking-wide uppercase">Intelligent Financial Management</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
                Join thousands of businesses managing their finances smarter with AI-powered insights.
              </p>

              {/* Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border border-border bg-card shadow-sm group">
                  <CardContent className="p-6 space-y-3">
                    <div className="p-2 rounded-lg bg-muted/50 w-fit">
                      <Sparkles className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground">AI-Powered Insights</h3>
                    <p className="text-[13px] text-muted-foreground leading-relaxed">
                      Smart recommendations based on your financial patterns
                    </p>
                  </CardContent>
                </Card>

                <Card className="border border-border bg-card shadow-sm group">
                  <CardContent className="p-6 space-y-3">
                    <div className="p-2 rounded-lg bg-muted/50 w-fit">
                      <Zap className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground">Auto-Payments</h3>
                    <p className="text-[13px] text-muted-foreground leading-relaxed">
                      Never miss a payment with automated scheduling
                    </p>
                  </CardContent>
                </Card>

                <Card className="border border-border bg-card shadow-sm group">
                  <CardContent className="p-6 space-y-3">
                    <div className="p-2 rounded-lg bg-muted/50 w-fit">
                      <TrendingUp className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground">Smart Investments</h3>
                    <p className="text-[13px] text-muted-foreground leading-relaxed">
                      Grow your wealth with intelligent portfolio management
                    </p>
                  </CardContent>
                </Card>

                <Card className="border border-border bg-card shadow-sm group">
                  <CardContent className="p-6 space-y-3">
                    <div className="p-2 rounded-lg bg-muted/50 w-fit">
                      <Shield className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground">Bank-Level Security</h3>
                    <p className="text-[13px] text-muted-foreground leading-relaxed">
                      Your data protected with enterprise-grade encryption
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Right Side - Sign Up Form */}
          <Card className="border border-border bg-card shadow-lg max-w-md w-full mx-auto">
            <CardHeader className="space-y-2 text-center pb-6">
              <CardTitle className="text-2xl font-semibold tracking-tight">Create Your Account</CardTitle>
              <CardDescription>Get started with Finance AI today</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Social Login Options */}
              <div className="space-y-4">
                <p className="text-[13px] text-muted-foreground text-center">Sign up with</p>
                <div className="grid grid-cols-3 gap-3">
                  {socialLogins.map((social) => (
                    <button
                      key={social.id}
                      className="flex flex-col items-center justify-center gap-2 p-3 rounded-lg border border-border hover:bg-muted/40 transition-colors bg-card"
                      type="button"
                    >
                      <div className="text-foreground/70">
                        {social.icon}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or continue with email</span>
                </div>
              </div>

              {/* Sign Up Form */}
              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="John Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="pl-10 bg-input-background border-border/50 focus:border-primary transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 bg-input-background border-border/50 focus:border-primary transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password *</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 bg-input-background border-border/50 focus:border-primary transition-colors"
                      required
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Minimum 6 characters</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password *</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-10 bg-input-background border-border/50 focus:border-primary transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Company Option */}
                <div className="space-y-3 p-4 rounded-lg bg-primary/5 border border-primary/10">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="createCompany"
                      checked={createCompany}
                      onCheckedChange={(checked) => setCreateCompany(checked as boolean)}
                    />
                    <label
                      htmlFor="createCompany"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      I'm creating an account for my company
                    </label>
                  </div>

                  {createCompany && (
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name *</Label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="companyName"
                          type="text"
                          placeholder="Your Company Name"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className="pl-10 bg-white border-border/50 focus:border-primary transition-colors"
                          required={createCompany}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={agreeToTerms}
                    onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
                  />
                  <label
                    htmlFor="terms"
                    className="text-sm text-muted-foreground leading-tight cursor-pointer"
                  >
                    I agree to the{' '}
                    <a href="#" className="text-primary hover:underline">
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="#" className="text-primary hover:underline">
                      Privacy Policy
                    </a>
                  </label>
                </div>

                <Button
                  type="submit"
                  className="w-full gap-2 transition-colors hover:bg-primary/90 shadow-sm"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      Create Account
                      <Sparkles className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>

              <div className="space-y-3">
                <Separator />
                <Button
                  type="button"
                  variant="outline"
                  className="w-full gap-2"
                  onClick={onBackToLogin}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Login
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  Already have an account?{' '}
                  <button
                    onClick={onBackToLogin}
                    className="text-primary hover:underline font-medium"
                  >
                    Sign in
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
