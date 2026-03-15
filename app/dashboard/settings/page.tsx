'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Check, Shield, Bell, CreditCard, LogOut, Key, Smartphone } from 'lucide-react'

interface User {
  id: number
  name: string
  email: string
  role: string
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [user, setUser] = useState<User | null>(null)
  const [form, setForm] = useState({ name: '', email: '', role: '' })
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [saving, setSaving] = useState(false)
  const [savingPassword, setSavingPassword] = useState(false)
  const [successMsg, setSuccessMsg] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user)
          setForm({
            name: data.user.name,
            email: data.user.email,
            role: data.user.role,
          })
        }
      })
  }, [])

  const getInitials = (name: string) =>
    name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordForm({ ...passwordForm, [e.target.name]: e.target.value })
  }

  const saveProfile = async () => {
    setSaving(true)
    setSuccessMsg('')
    setErrorMsg('')

    try {
      const res = await fetch('/api/auth/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, role: form.role }),
      })

      const data = await res.json()

      if (!res.ok) {
        setErrorMsg(data.error)
      } else {
        setUser(data.user)
        setSuccessMsg('Profile updated successfully!')
      }
    } catch {
      setErrorMsg('Something went wrong.')
    } finally {
      setSaving(false)
    }
  }

  const savePassword = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setErrorMsg('New passwords do not match.')
      return
    }

    setSavingPassword(true)
    setSuccessMsg('')
    setErrorMsg('')

    try {
      const res = await fetch('/api/auth/update-password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setErrorMsg(data.error)
      } else {
        setSuccessMsg('Password updated successfully!')
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
      }
    } catch {
      setErrorMsg('Something went wrong.')
    } finally {
      setSavingPassword(false)
    }
  }

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-border bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-background/50 px-8 py-6 shadow-elevation-1">
        <h1 className="text-3xl font-bold text-foreground">Account Settings</h1>
        <p className="text-muted-foreground mt-2 font-medium">
          Manage your account preferences and security
        </p>
      </div>

      <div className="p-8 max-w-5xl">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 gap-2 bg-muted/50 p-2 rounded-lg">
            <TabsTrigger value="profile" className="transition-smooth data-[state=active]:bg-card">Profile</TabsTrigger>
            <TabsTrigger value="security" className="transition-smooth data-[state=active]:bg-card">Security</TabsTrigger>
            <TabsTrigger value="notifications" className="transition-smooth data-[state=active]:bg-card">Notifications</TabsTrigger>
            <TabsTrigger value="billing" className="transition-smooth data-[state=active]:bg-card">Billing</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card className="p-8 border border-border shadow-elevation-1">
              <h2 className="text-2xl font-bold text-foreground mb-6">Profile Information</h2>

              {successMsg && (
                <p className="text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg px-4 py-2 mb-4">
                  {successMsg}
                </p>
              )}
              {errorMsg && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2 mb-4">
                  {errorMsg}
                </p>
              )}

              <div className="space-y-6">
                {/* Avatar */}
                <div className="flex items-center justify-between pb-6 border-b border-border">
                  <div>
                    <p className="text-sm font-semibold text-foreground">Profile Picture</p>
                    <p className="text-xs text-muted-foreground mt-1">Auto-generated from your name</p>
                  </div>
                  <Avatar className="h-16 w-16 border-2 border-primary/20">
                    <AvatarImage
                      src={user ? `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}` : ''}
                      alt={user?.name}
                    />
                    <AvatarFallback>{user ? getInitials(user.name) : '?'}</AvatarFallback>
                  </Avatar>
                </div>

                {/* Name */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Full Name</label>
                  <Input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="bg-muted/50 border-border focus:border-primary"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Email</label>
                  <Input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="bg-muted/50 border-border focus:border-primary"
                  />
                </div>

                {/* Role */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Role</label>
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="w-full border border-border rounded-xl px-4 py-3 text-sm bg-muted/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="Farmer">Farmer</option>
                    <option value="Farm Manager">Farm Manager</option>
                    <option value="Agronomist">Agronomist</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <Button
                    variant="outline"
                    className="border-border bg-transparent"
                    onClick={() => {
                      if (user) setForm({ name: user.name, email: user.email, role: user.role })
                      setSuccessMsg('')
                      setErrorMsg('')
                    }}
                  >
                    Cancel
                  </Button>
                  <Button onClick={saveProfile} disabled={saving} className="gap-2">
                    <Check className="w-4 h-4" />
                    {saving ? 'Saving...' : 'Save Changes'}
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <Card className="p-8 border border-border shadow-elevation-1">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-6">
                <Key className="w-5 h-5 text-primary" />
                Change Password
              </h3>

              {successMsg && (
                <p className="text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg px-4 py-2 mb-4">
                  {successMsg}
                </p>
              )}
              {errorMsg && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2 mb-4">
                  {errorMsg}
                </p>
              )}

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Current Password</label>
                  <Input
                    type="password"
                    name="currentPassword"
                    value={passwordForm.currentPassword}
                    onChange={handlePasswordChange}
                    placeholder="••••••••"
                    className="bg-muted/50 border-border"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">New Password</label>
                  <Input
                    type="password"
                    name="newPassword"
                    value={passwordForm.newPassword}
                    onChange={handlePasswordChange}
                    placeholder="••••••••"
                    className="bg-muted/50 border-border"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Confirm New Password</label>
                  <Input
                    type="password"
                    name="confirmPassword"
                    value={passwordForm.confirmPassword}
                    onChange={handlePasswordChange}
                    placeholder="••••••••"
                    className="bg-muted/50 border-border"
                  />
                </div>
                <Button onClick={savePassword} disabled={savingPassword} className="gap-2">
                  <Shield className="w-4 h-4" />
                  {savingPassword ? 'Updating...' : 'Update Password'}
                </Button>
              </div>
            </Card>

            {/* 2FA */}
            <Card className="p-8 border border-border shadow-elevation-1">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-primary" />
                  Two-Factor Authentication
                </h3>
                <Badge className="bg-warning/10 text-warning border-warning/20">Not Enabled</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Add an extra layer of security to your account with 2FA
              </p>
              <Button className="gap-2">
                <Shield className="w-4 h-4" />
                Enable 2FA
              </Button>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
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
                <Button variant="outline" className="border-border bg-transparent">Cancel</Button>
                <Button className="gap-2">
                  <Check className="w-4 h-4" />
                  Save Preferences
                </Button>
              </div>
            </Card>
          </TabsContent>

          {/* Billing Tab */}
          <TabsContent value="billing" className="space-y-6">
            <Card className="p-8 border border-border shadow-elevation-1">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <CreditCard className="w-6 h-6 text-primary" />
                  Current Plan
                </h2>
                <Badge className="bg-success/10 text-success border-success/20 px-4 py-2">
                  Free
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-border">
                <div>
                  <p className="text-sm text-muted-foreground">Monthly Cost</p>
                  <p className="text-2xl font-bold text-foreground">₹0</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Account Created</p>
                  <p className="text-lg font-semibold text-foreground">
                    {user ? new Date().toLocaleDateString('en-IN') : '...'}
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                You are on the free plan. All features are available for your college project.
              </p>
            </Card>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  )
}