import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { getCurrentUser, isAuthenticated } from '../utils/auth';
import { CheckCircle2, User, Building2, Shield, Mail } from 'lucide-react';

export default function AuthTest() {
  const user = getCurrentUser();
  const authenticated = isAuthenticated();

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1>Authentication Test</h1>
        <p className="text-muted-foreground">
          Verify your authentication system is working correctly
        </p>
      </div>

      {/* Authentication Status */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-500" />
            Authentication Status
          </CardTitle>
          <CardDescription>Current authentication state</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <span className="font-medium">Status:</span>
            {authenticated ? (
              <Badge className="bg-green-500/20 text-green-700 dark:text-green-400">
                Authenticated ✓
              </Badge>
            ) : (
              <Badge variant="destructive">Not Authenticated</Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* User Information */}
      {user && (
        <Card className="glass-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Current User Information
            </CardTitle>
            <CardDescription>Your profile details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
              <User className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Full Name</p>
                <p className="font-medium">{user.fullName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
              <Building2 className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Company ID</p>
                <p className="font-medium font-mono text-sm">{user.companyId}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
              <Shield className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Role</p>
                <Badge variant="secondary">{user.role}</Badge>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
              <User className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">User ID</p>
                <p className="font-medium font-mono text-xs">{user.userId}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Success Message */}
      {authenticated && (
        <Card className="glass-card border-green-500/20 bg-green-500/5">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-green-700 dark:text-green-400">
                  Authentication System Working!
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  You are successfully authenticated and your session is active. All your
                  data will be automatically scoped to your company.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
