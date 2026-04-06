'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/UI/Button';
import { Input } from '@/components/UI/Input';
import { Card } from '@/components/UI/Card';
import { Mail, Lock, Eye, EyeOff, Globe, Shield } from 'lucide-react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Card isGlass className="p-8 shadow-2xl shadow-black/20 border-accent/10">
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">Welcome Back</h2>
          <p className="text-sm text-textSecondary font-medium uppercase tracking-widest italic">Professional Trader Login</p>
        </div>

        <form className="space-y-6">
          <Input 
            label="Email or Phone Number"
            placeholder="name@example.com"
            leftIcon={<Mail className="w-4 h-4" />}
            autoComplete="username"
          />

          <div className="space-y-1">
            <Input 
              label="Trading Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4" />}
              rightIcon={
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="hover:text-accent transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
              autoComplete="current-password"
            />
            <div className="text-right">
              <Link href="/auth/reset" className="text-xs font-bold text-accent hover:underline uppercase tracking-wider">Forgot password?</Link>
            </div>
          </div>

          <Button className="w-full py-6 font-bold uppercase tracking-widest text-sm shadow-xl shadow-accent/10">Login</Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase font-bold tracking-widest">
            <span className="bg-panel px-4 text-textSecondary">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <Button variant="secondary" className="gap-2">
             <Globe className="w-4 h-4" />
             Google
           </Button>
           <Button variant="secondary" className="gap-2">
             <Shield className="w-4 h-4" />
             Apple
           </Button>
        </div>

        <div className="text-center pt-2">
          <p className="text-sm text-textSecondary font-medium">
            New to PayNa?{' '}
            <Link href="/auth/signup" className="text-accent font-bold hover:underline">Create Account</Link>
          </p>
        </div>
      </div>
    </Card>
  );
}
