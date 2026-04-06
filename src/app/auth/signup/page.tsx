'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/UI/Button';
import { Input } from '@/components/UI/Input';
import { Card } from '@/components/UI/Card';
import { Mail, Lock, User, Phone, Eye, EyeOff, ShieldCheck } from 'lucide-react';

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Card isGlass className="p-8 shadow-2xl shadow-black/20 border-accent/10">
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">Create Professional Account</h2>
          <p className="text-sm text-textSecondary font-medium uppercase tracking-widest italic">Join the PayNa Global Terminal</p>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
             <Input 
               label="First Name"
               placeholder="John"
               leftIcon={<User className="w-4 h-4" />}
             />
             <Input 
               label="Last Name"
               placeholder="Doe"
             />
          </div>

          <Input 
            label="Email Address"
            placeholder="name@example.com"
            leftIcon={<Mail className="w-4 h-4" />}
            autoComplete="email"
          />

          <Input 
            label="Phone Number"
            placeholder="+1 (555) 000-0000"
            leftIcon={<Phone className="w-4 h-4" />}
            autoComplete="tel"
          />

          <div className="space-y-4">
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
              autoComplete="new-password"
            />
            
            <div className="bg-buy/5 p-3 rounded border border-buy/10 flex items-start gap-2">
               <ShieldCheck className="w-4 h-4 text-buy shrink-0 mt-0.5" />
               <p className="text-[0.65rem] text-textSecondary leading-tight">Must contain at least 8 characters, one uppercase letter, and one special character for institutional grade security.</p>
            </div>
          </div>

          <Input 
            label="Referral ID (Optional)"
            placeholder="PAYNA-XXXXX"
            isMono
          />

          <div className="flex items-start gap-2">
            <input type="checkbox" id="terms" className="mt-1 rounded border-border bg-panel text-accent focus:ring-accent" />
            <label htmlFor="terms" className="text-xs text-textSecondary leading-normal cursor-pointer font-medium italic">
               I agree to the <span className="text-accent font-bold hover:underline">User Agreement</span> and <span className="text-accent font-bold hover:underline">Privacy Policy</span>.
            </label>
          </div>

          <Button className="w-full py-6 font-bold uppercase tracking-widest text-sm shadow-xl shadow-accent/10">Create Account</Button>
        </form>

        <div className="text-center pt-2">
          <p className="text-sm text-textSecondary font-medium">
            Already a trader?{' '}
            <Link href="/auth/login" className="text-accent font-bold hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </Card>
  );
}
