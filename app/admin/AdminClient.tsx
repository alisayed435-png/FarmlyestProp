'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Lock, Users, Building2, CheckCircle, XCircle, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface PendingVendor {
  id: string
  businessName: string
  contactName: string
  email: string
  tier: string
  submittedAt: string
  status: 'pending' | 'approved' | 'rejected'
}

interface PendingSponsor {
  id: string
  companyName: string
  contactName: string
  email: string
  tier: string
  submittedAt: string
  status: 'pending' | 'approved' | 'rejected'
}

// Demo password - in production, use env var and proper auth
const ADMIN_PASSWORD = 'farmlyest2024'

export default function AdminClient() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [vendors, setVendors] = useState<PendingVendor[]>([])
  const [sponsors, setSponsors] = useState<PendingSponsor[]>([])

  // Load pending submissions from localStorage
  useEffect(() => {
    if (isAuthenticated) {
      loadPendingSubmissions()
    }
  }, [isAuthenticated])

  const loadPendingSubmissions = () => {
    // Load vendor applications
    const savedVendors: PendingVendor[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key?.startsWith('vendor_application_')) {
        try {
          const data = JSON.parse(localStorage.getItem(key) || '{}')
          savedVendors.push({
            id: key.replace('vendor_application_', ''),
            businessName: data.profile?.businessName || 'Unknown',
            contactName: data.profile?.contactName || 'Unknown',
            email: data.profile?.email || 'Unknown',
            tier: data.selectedTier || 'free',
            submittedAt: data.submittedAt || new Date().toISOString(),
            status: data.status || 'pending',
          })
        } catch (e) {
          console.error('Error parsing vendor data:', e)
        }
      }
    }
    setVendors(savedVendors)

    // Load sponsor applications
    const savedSponsors: PendingSponsor[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key?.startsWith('sponsor_application_')) {
        try {
          const data = JSON.parse(localStorage.getItem(key) || '{}')
          savedSponsors.push({
            id: key.replace('sponsor_application_', ''),
            companyName: data.form?.companyName || 'Unknown',
            contactName: data.form?.contactName || 'Unknown',
            email: data.form?.email || 'Unknown',
            tier: data.selectedTier || 'local',
            submittedAt: data.submittedAt || new Date().toISOString(),
            status: data.status || 'pending',
          })
        } catch (e) {
          console.error('Error parsing sponsor data:', e)
        }
      }
    }
    setSponsors(savedSponsors)
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      setError('')
    } else {
      setError('Invalid password')
    }
  }

  const updateVendorStatus = (id: string, status: 'approved' | 'rejected') => {
    const key = `vendor_application_${id}`
    const data = JSON.parse(localStorage.getItem(key) || '{}')
    data.status = status
    localStorage.setItem(key, JSON.stringify(data))
    
    setVendors(prev => 
      prev.map(v => v.id === id ? { ...v, status } : v)
    )
  }

  const updateSponsorStatus = (id: string, status: 'approved' | 'rejected') => {
    const key = `sponsor_application_${id}`
    const data = JSON.parse(localStorage.getItem(key) || '{}')
    data.status = status
    localStorage.setItem(key, JSON.stringify(data))
    
    setSponsors(prev => 
      prev.map(s => s.id === id ? { ...s, status } : s)
    )
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-farm-green text-white">Approved</Badge>
      case 'rejected':
        return <Badge variant="destructive">Rejected</Badge>
      default:
        return <Badge variant="secondary">Pending</Badge>
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-farm-green-100 rounded-full flex items-center justify-center mb-4">
              <Lock className="h-6 w-6 text-farm-green" />
            </div>
            <CardTitle>Admin Access</CardTitle>
            <CardDescription>
              Enter password to access the admin dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
              
              {error && (
                <p className="text-sm text-destructive">{error}</p>
              )}

              <Button type="submit" className="w-full">
                Login
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                Demo password: <code className="bg-muted px-1 rounded">farmlyest2024</code>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Admin dashboard
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Review and manage vendor and sponsor applications
          </p>
        </div>
        <Button 
          variant="outline" 
          onClick={() => setIsAuthenticated(false)}
        >
          Logout
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-farm-green-100 rounded-lg">
                <Users className="h-6 w-6 text-farm-green" />
              </div>
              <div>
                <p className="text-2xl font-bold">{vendors.length}</p>
                <p className="text-sm text-muted-foreground">Vendor Applications</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-farm-orange-100 rounded-lg">
                <Building2 className="h-6 w-6 text-farm-orange" />
              </div>
              <div>
                <p className="text-2xl font-bold">{sponsors.length}</p>
                <p className="text-sm text-muted-foreground">Sponsor Applications</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {vendors.filter(v => v.status === 'pending').length + 
                   sponsors.filter(s => s.status === 'pending').length}
                </p>
                <p className="text-sm text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {vendors.filter(v => v.status === 'approved').length + 
                   sponsors.filter(s => s.status === 'approved').length}
                </p>
                <p className="text-sm text-muted-foreground">Approved</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="vendors" className="space-y-6">
        <TabsList>
          <TabsTrigger value="vendors" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Vendors ({vendors.length})
          </TabsTrigger>
          <TabsTrigger value="sponsors" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            Sponsors ({sponsors.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="vendors">
          {vendors.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No vendor applications</h3>
                <p className="text-muted-foreground">
                  Vendor applications will appear here when submitted.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {vendors.map((vendor) => (
                <Card key={vendor.id}>
                  <CardContent className="py-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{vendor.businessName}</h3>
                          {getStatusBadge(vendor.status)}
                          <Badge variant="outline" className="capitalize">
                            {vendor.tier}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {vendor.contactName} • {vendor.email}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Submitted: {formatDate(vendor.submittedAt)}
                        </p>
                      </div>
                      
                      {vendor.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => updateVendorStatus(vendor.id, 'approved')}
                            className="bg-farm-green hover:bg-farm-green-600"
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => updateVendorStatus(vendor.id, 'rejected')}
                          >
                            <XCircle className="h-4 w-4 mr-1" />
                            Reject
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="sponsors">
          {sponsors.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No sponsor applications</h3>
                <p className="text-muted-foreground">
                  Sponsor applications will appear here when submitted.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {sponsors.map((sponsor) => (
                <Card key={sponsor.id}>
                  <CardContent className="py-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{sponsor.companyName}</h3>
                          {getStatusBadge(sponsor.status)}
                          <Badge variant="outline" className="capitalize">
                            {sponsor.tier}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {sponsor.contactName} • {sponsor.email}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Submitted: {formatDate(sponsor.submittedAt)}
                        </p>
                      </div>
                      
                      {sponsor.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => updateSponsorStatus(sponsor.id, 'approved')}
                            className="bg-farm-green hover:bg-farm-green-600"
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => updateSponsorStatus(sponsor.id, 'rejected')}
                          >
                            <XCircle className="h-4 w-4 mr-1" />
                            Reject
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
