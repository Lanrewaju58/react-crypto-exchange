'use client';
import React, { useState } from 'react';
import { Card } from '@/components/UI/Card';
import { Button } from '@/components/UI/Button';
import { Input } from '@/components/UI/Input';
import { Badge } from '@/components/UI/Badge';
import { 
  User, Shield, Key, Bell, CreditCard, 
  Globe, Lock, CheckCircle2, AlertTriangle, Smartphone, Plus
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<'profile' | 'security' | 'payment' | 'notifications' | 'preferences'>('profile');

  return (
    <div className="p-6 max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-8">
      {/* Sidebar Navigation */}
      <div className="w-full lg:w-64 shrink-0 space-y-1">
        {[
          { id: 'profile', label: 'Profile Information', icon: User },
          { id: 'security', label: 'Security & Safety', icon: Shield },
          { id: 'payment', label: 'Payment Methods', icon: CreditCard },
          { id: 'notifications', label: 'Notification Settings', icon: Bell },
          { id: 'preferences', label: 'App Preferences', icon: Globe },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id as 'profile' | 'security' | 'payment' | 'notifications' | 'preferences')}
            className={cn(
              "flex items-center gap-3 w-full px-4 py-3 rounded-md transition-all text-sm font-bold uppercase tracking-widest",
              activeSection === item.id ? "bg-accent/10 text-accent border border-accent/20" : "text-textSecondary hover:bg-panelHover hover:text-textPrimary"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </button>
        ))}
      </div>

      <div className="flex-1 space-y-8 min-w-0">
        {/* Profile Section */}
        {activeSection === 'profile' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Profile Information</h2>
            <Card className="p-8">
               <div className="flex flex-col md:flex-row items-center gap-8 mb-8 pb-8 border-b border-border/50">
                  <div className="w-24 h-24 rounded-full bg-accent flex items-center justify-center text-black text-3xl font-black shadow-xl shadow-accent/10">
                    CK
                  </div>
                  <div className="text-center md:text-left space-y-2">
                     <Button variant="secondary" size="sm" className="font-bold uppercase tracking-widest text-[0.6rem]">Change Avatar</Button>
                     <p className="text-[0.7rem] text-textSecondary italic">Recommended size: 400x400px. JPG or PNG only.</p>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="Nickname" defaultValue="CryptoKing_NG" isMono />
                  <Input label="Display Name" defaultValue="John Doe" />
                  <Input label="Email Address" defaultValue="j.doe@example.com" disabled rightIcon={<CheckCircle2 className="w-4 h-4 text-buy" />} />
                  <Input label="Phone Number" defaultValue="+234 812 345 6789" disabled rightIcon={<CheckCircle2 className="w-4 h-4 text-buy" />} />
                  <div className="md:col-span-2">
                     <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2 block">Bio</label>
                     <textarea className="w-full bg-panel border border-border rounded-md p-4 text-sm outline-none focus:border-accent/50 transition-all font-medium h-32" placeholder="Tell other traders about your trading style..." />
                  </div>
               </div>

               <Button className="mt-8 px-10 font-bold uppercase tracking-widest text-xs">Save Changes</Button>
            </Card>
          </div>
        )}

        {/* Security Section */}
        {activeSection === 'security' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Security & Safety</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <Card className="p-6 flex flex-col justify-between group hover:border-accent/30 transition-all relative">
                  <div className="absolute top-4 right-4">
                     <Badge variant="success" className="text-[0.6rem] font-black uppercase">Enabled</Badge>
                  </div>
                  <div className="space-y-3">
                     <div className="w-10 h-10 rounded bg-accent/10 flex items-center justify-center text-accent">
                        <Smartphone className="w-6 h-6" />
                     </div>
                     <h3 className="text-lg font-bold tracking-tight">Authenticator App</h3>
                     <p className="text-xs text-textSecondary font-medium leading-relaxed">Used for login, withdrawal, and sensitive security modifications. Highly recommended for institutional security.</p>
                  </div>
                  <Button variant="outline" size="sm" className="mt-6 font-bold uppercase tracking-widest text-[0.6rem]">Reset MFA</Button>
               </Card>

               <Card className="p-6 flex flex-col justify-between group hover:border-accent/30 transition-all relative">
                  <div className="absolute top-4 right-4">
                     <Badge variant="warning" className="text-[0.6rem] font-black uppercase">Level 1</Badge>
                  </div>
                  <div className="space-y-3">
                     <div className="w-10 h-10 rounded bg-accent/10 flex items-center justify-center text-accent">
                        <Shield className="w-6 h-6" />
                     </div>
                     <h3 className="text-lg font-bold tracking-tight">Identity Verification</h3>
                     <p className="text-xs text-textSecondary font-medium leading-relaxed">Verified users gain higher P2P limits and priority Merchant status. Complete Level 2 for unlimited trading.</p>
                  </div>
                  <Button size="sm" className="mt-6 font-bold uppercase tracking-widest text-[0.6rem]">Upgrade Status</Button>
               </Card>
            </div>

            <Card className="p-8 space-y-6">
               <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold tracking-tight font-mono uppercase">Change Trading Password</h3>
                  <Badge variant="info" className="text-[0.6rem] uppercase font-black">Medium Strength</Badge>
               </div>
               <div className="space-y-4 max-w-lg">
                  <Input label="Current Password" type="password" leftIcon={<Lock className="w-4 h-4" />} />
                  <Input label="New Password" type="password" leftIcon={<Key className="w-4 h-4" />} />
                  <Input label="Confirm New Password" type="password" />
               </div>
               <Button variant="secondary" className="px-8 font-bold uppercase tracking-widest text-xs">Update Security Credentials</Button>
            </Card>

            <div className="bg-sell/5 border border-sell/20 rounded-lg p-6 flex flex-col md:flex-row items-center gap-6 group hover:bg-sell/10 transition-all">
               <div className="w-12 h-12 bg-sell/10 rounded-full flex items-center justify-center text-sell shrink-0 group-hover:scale-110 transition-transform">
                  <AlertTriangle className="w-6 h-6" />
               </div>
               <div className="flex-1 space-y-1 text-center md:text-left">
                  <h4 className="font-bold text-sell tracking-tight">Deactivate Account</h4>
                  <p className="text-xs text-textSecondary font-bold leading-relaxed">Temporarily disable your PayNa terminal. This will hide your ads and freeze open orders. You can reactivate anytime.</p>
               </div>
               <Button variant="ghost" className="text-sell font-black uppercase tracking-widest text-[0.65rem] border border-sell/10">Deactivate</Button>
            </div>
          </div>
        )}

        {/* Payment Methods Section */}
        {activeSection === 'payment' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight">P2P Payment Methods</h2>
              <Button size="sm" className="gap-2">
                 <Plus className="w-4 h-4" />
                 Add New Method
              </Button>
            </div>

            <Card className="p-8 text-center flex flex-col items-center justify-center h-80 space-y-4">
               <div className="w-16 h-16 bg-accent/5 rounded-full flex items-center justify-center text-accent/20">
                  <CreditCard className="w-10 h-10" />
               </div>
               <div className="max-w-xs space-y-2">
                  <h3 className="text-lg font-bold tracking-tight italic">Vault Empty</h3>
                  <p className="text-xs text-textSecondary font-bold leading-relaxed uppercase">You haven&apos;t configured any fiat settlement channels yet. Add a bank account or wallet to start P2P trading.</p>
               </div>
               <Button variant="secondary" size="sm" className="mt-4 uppercase tracking-widest font-black text-[0.65rem] border-dashed">Initialize Onramp</Button>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
