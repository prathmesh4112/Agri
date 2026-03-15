'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AlertCircle, Check, Shield, Bell, CreditCard, Users, LogOut, Key, Smartphone } from 'lucide-react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-border bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-background/50 px-8 py-6 shadow-elevation-1">
        <h1 className="text-3xl font-bold text-foreground">
          Account Settings
        </h1>
        <p className="text-muted-foreground mt-2 font-medium">
          Manage your account preferences and security
        </p>
      </div>

      {/* Content */}
      <div className="p-8 max-w-5xl">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 gap-2 bg-muted/50 p-2 rounded-lg">
            <TabsTrigger value="profile" className="transition-smooth data-[state=active]:bg-card">
              Profile
            </TabsTrigger>
            <TabsTrigger value="security" className="transition-smooth data-[state=active]:bg-card">
              Security
            </TabsTrigger>
            <TabsTrigger value="notifications" className="transition-smooth data-[state=active]:bg-card">
              Notifications
            </TabsTrigger>
            <TabsTrigger value="billing" className="transition-smooth data-[state=active]:bg-card">
              Billing
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6 animate-fade-in">
            {/* Profile Info */}
            <Card className="p-8 border border-border shadow-elevation-1">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Profile Information
              </h2>

              <div className="space-y-6">
                {/* Avatar */}
                <div className="flex items-center justify-between pb-6 border-b border-border">
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Profile Picture
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      JPG, GIF or PNG. Max size 2MB
                    </p>
                  </div>
                  <Avatar className="h-16 w-16 border-2 border-primary/20">
                    <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" />
                    <AvatarFallback>SJ</AvatarFallback>
                  </Avatar>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                      First Name
                    </label>
                    <Input
                      value="Sarah"
                      className="bg-muted/50 border-border focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                      Last Name
                    </label>
                    <Input
                      value="Johnson"
                      className="bg-muted/50 border-border focus:border-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">
                    Business Email
                  </label>
                  <Input
                    value="sarah@farmmanagement.com"
                    className="bg-muted/50 border-border focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">
                    Organization
                  </label>
                  <Input
                    value="Greenfield Farms Inc."
                    className="bg-muted/50 border-border focus:border-primary"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <Button variant="outline" className="border-border bg-transparent">
                    Cancel
                  </Button>
                  <Button className="gap-2">
                    <Check className="w-4 h-4" />
                    Save Changes
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6 animate-fade-in">
            {/* Password */}
            <Card className="p-8 border border-border shadow-elevation-1">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Key className="w-5 h-5 text-primary" />
                    Password
                  </h3>
                </div>
                <Badge className="bg-success/10 text-success border-success/20">
                  Strong
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground mb-4">
                Last changed 3 months ago
              </p>
              <Button variant="outline" className="border-border bg-transparent">
                Change Password
              </Button>
            </Card>

            {/* Two-Factor Authentication */}
            <Card className="p-8 border border-border shadow-elevation-1">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-primary" />
                    Two-Factor Authentication
                  </h3>
                </div>
                <Badge className="bg-warning/10 text-warning border-warning/20">
                  Not Enabled
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground mb-4">
                Add an extra layer of security to your account with 2FA
              </p>
              <Button className="gap-2">
                <Shield className="w-4 h-4" />
                Enable 2FA
              </Button>
            </Card>

            {/* Active Sessions */}
            <Card className="p-8 border border-border shadow-elevation-1">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Active Sessions
              </h3>

              <div className="space-y-3">
                {[
                  { device: 'MacBook Pro', location: 'San Francisco, CA', current: true },
                  { device: 'iPhone 15', location: 'San Francisco, CA', current: false },
                  { device: 'Windows Desktop', location: 'New York, NY', current: false },
                ].map((session, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border border-border">
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {session.device}
                        {session.current && <Badge className="ml-2 bg-primary/10 text-primary">Current</Badge>}
                      </p>
                      <p className="text-xs text-muted-foreground">{session.location}</p>
                    </div>
                    {!session.current && (
                      <Button variant="outline" size="sm" className="border-destructive/30 text-destructive hover:bg-destructive/10 bg-transparent">
                        <LogOut className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6 animate-fade-in">
            <Card className="p-8 border border-border shadow-elevation-1">
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Bell className="w-6 h-6 text-primary" />
                Notification Preferences
              </h2>

              <div className="space-y-4">
                {[
                  { title: 'Soil Alerts', desc: 'Get notified when soil conditions need attention' },
                  { title: 'Crop Updates', desc: 'Receive crop health and deficiency notifications' },
                  { title: 'Recommendations', desc: 'Get new AI-generated recommendations' },
                  { title: 'System Updates', desc: 'Receive updates about platform features' },
                  { title: 'Weekly Reports', desc: 'Get weekly field analysis reports' },
                ].map((notif, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-smooth">
                    <div>
                      <p className="font-medium text-foreground">{notif.title}</p>
                      <p className="text-xs text-muted-foreground">{notif.desc}</p>
                    </div>
                    <input type="checkbox" className="w-5 h-5 cursor-pointer" defaultChecked />
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-3 pt-6">
                <Button variant="outline" className="border-border bg-transparent">
                  Cancel
                </Button>
                <Button className="gap-2">
                  <Check className="w-4 h-4" />
                  Save Preferences
                </Button>
              </div>
            </Card>
          </TabsContent>

          {/* Billing Tab */}
          <TabsContent value="billing" className="space-y-6 animate-fade-in">
            <Card className="p-8 border border-border shadow-elevation-1 bg-gradient-to-br from-primary/5 to-secondary/5">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <CreditCard className="w-6 h-6 text-primary" />
                  Current Plan
                </h2>
                <Badge className="bg-success/10 text-success border-success/20 px-4 py-2">
                  Professional
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-border">
                <div>
                  <p className="text-sm text-muted-foreground">Monthly Cost</p>
                  <p className="text-2xl font-bold text-foreground">$299</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Billing Cycle</p>
                  <p className="text-lg font-semibold text-foreground">Mar 15 - Apr 15</p>
                </div>
              </div>

              <div className="space-y-3">
                <Button variant="outline" className="w-full border-border justify-start bg-transparent">
                  Update Payment Method
                </Button>
                <Button variant="outline" className="w-full border-destructive/30 text-destructive justify-start hover:bg-destructive/10 bg-transparent">
                  Cancel Subscription
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
