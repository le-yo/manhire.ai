"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { 
  Users, 
  Mail, 
  Lock, 
  AlertCircle,
  Briefcase,
  Search,
  TrendingUp,
  Award,
  CheckCircle2,
  ArrowRight,
  MapPin,
  DollarSign,
  Clock,
  Star,
  Building2
} from "lucide-react"

export default function CandidateLandingPage() {
  const router = useRouter()
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const response = await fetch("http://localhost:10000/api/candidate/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Login failed")
      }

      // Store auth data
      localStorage.setItem("authToken", data.token)
      localStorage.setItem("user", JSON.stringify(data.user))
      localStorage.setItem("isAuthenticated", "true")
      
      // Set auth cookie
      document.cookie = `auth-token=${data.token}; path=/; max-age=86400; SameSite=Strict`

      // Redirect to candidate dashboard
      router.push("/candidate/dashboard")
    } catch (err: any) {
      setError(err.message || "An error occurred during login")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-950 dark:to-gray-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <Link href="/" className="flex items-center space-x-2 sm:space-x-3">
              <div className="h-8 w-8 sm:h-10 sm:w-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Briefcase className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                ManHire AI
              </span>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <ThemeSwitcher />
              <Link href="/login">
                <Button variant="ghost" size="sm" className="hidden sm:flex">
                  <Briefcase className="h-4 w-4 mr-2" />
                  For Employers
                </Button>
                <Button variant="ghost" size="sm" className="sm:hidden">
                  <Briefcase className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-start">
          {/* Left Side - Hero Content */}
          <div className="space-y-6 sm:space-y-8">
            {/* Hero Section */}
            <div className="space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400">
                <Users className="h-3 w-3 sm:h-4 sm:w-4" />
                Job Seeker Portal - Kenya
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Find Your
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Dream Career
                </span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400">
                Discover thousands of job opportunities in Kenya with AI-powered matching. 
                Get personalized recommendations and apply with one click.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              <div className="text-center p-2 sm:p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                <div className="text-lg sm:text-2xl font-bold text-blue-600">10k+</div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Active Jobs</div>
              </div>
              <div className="text-center p-2 sm:p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                <div className="text-lg sm:text-2xl font-bold text-indigo-600">500+</div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Companies</div>
              </div>
              <div className="text-center p-2 sm:p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                <div className="text-lg sm:text-2xl font-bold text-purple-600">95%</div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Success Rate</div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                Why Job Seekers Love Us
              </h3>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">AI-Powered Job Matching</h4>
                    <p className="text-gray-600 dark:text-gray-400">Get personalized job recommendations based on your skills and experience</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">One-Click Applications</h4>
                    <p className="text-gray-600 dark:text-gray-400">Apply to multiple jobs instantly with your saved profile</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Real-Time Application Tracking</h4>
                    <p className="text-gray-600 dark:text-gray-400">Monitor your application status and get instant updates</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Career Insights & Tips</h4>
                    <p className="text-gray-600 dark:text-gray-400">Access resources to improve your job search and interview skills</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Jobs Preview */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                Featured Opportunities in Kenya
              </h3>
              <div className="space-y-2 sm:space-y-3">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white mb-2 truncate">Senior Software Engineer</h4>
                        <div className="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <Building2 className="h-3 w-3 sm:h-4 sm:w-4" />
                            <span className="truncate">Tech Solutions Inc</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                            Nairobi
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3 sm:h-4 sm:w-4" />
                            KSh 180k - 250k
                          </span>
                        </div>
                      </div>
                      <span className="px-2 sm:px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-medium rounded-full whitespace-nowrap">
                        New
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white mb-2 truncate">Product Manager</h4>
                        <div className="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <Building2 className="h-3 w-3 sm:h-4 sm:w-4" />
                            <span className="truncate">Innovation Labs</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                            Mombasa
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3 sm:h-4 sm:w-4" />
                            KSh 150k - 220k
                          </span>
                        </div>
                      </div>
                      <span className="px-2 sm:px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium rounded-full whitespace-nowrap">
                        Hot
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="lg:sticky lg:top-24 order-first lg:order-last">
            <Card className="shadow-2xl border-2 border-blue-200 dark:border-blue-800">
              <CardHeader className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-t-lg pb-4 sm:pb-6">
                <div className="flex justify-center mb-3 sm:mb-4">
                  <div className="h-12 w-12 sm:h-16 sm:w-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
                  </div>
                </div>
                <CardTitle className="text-2xl sm:text-3xl font-bold text-center">Welcome Back!</CardTitle>
                <CardDescription className="text-blue-100 text-center text-sm sm:text-base">
                  Sign in to continue your job search in Kenya
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <form onSubmit={handleLogin} className="space-y-3 sm:space-y-4">
                  {error && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md p-3 flex items-start gap-2">
                      <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        className="pl-10"
                        value={loginData.email}
                        onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        className="pl-10"
                        value={loginData.password}
                        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <Link href="/candidate/forgot-password" className="text-blue-600 hover:text-blue-700 dark:text-blue-400">
                      Forgot password?
                    </Link>
                  </div>

                  <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-sm sm:text-base" size="lg" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Signing in...
                      </>
                    ) : (
                      <>
                        Sign In
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </>
                    )}
                  </Button>
                </form>

                <div className="mt-4 sm:mt-6 text-center">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    Don't have an account?{" "}
                    <Link href="/candidate/register" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-semibold">
                      Create one for free
                    </Link>
                  </p>
                </div>

                <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Are you an employer?
                    </p>
                    <Link href="/login">
                      <Button variant="outline" size="sm" className="w-full text-xs sm:text-sm">
                        <Briefcase className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                        Post Jobs & Hire Talent
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Trust Indicators */}
            <div className="mt-4 sm:mt-6 text-center space-y-1.5 sm:space-y-2">
              <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                <CheckCircle2 className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
                <span>100% Free for Job Seekers</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                <CheckCircle2 className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
                <span>Secure & Private</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                <CheckCircle2 className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
                <span>Trusted by 500k+ Candidates in Kenya</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <section className="bg-white dark:bg-gray-800/50 py-20 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Start your job search journey in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center h-16 w-16 bg-blue-600 text-white rounded-full text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Create Your Profile
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Sign up for free and build your professional profile. 
                Upload your resume and showcase your skills.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center h-16 w-16 bg-indigo-600 text-white rounded-full text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Get Matched with Jobs
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Our AI analyzes your profile and recommends the best job 
                opportunities that match your skills and preferences.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center h-16 w-16 bg-purple-600 text-white rounded-full text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Apply & Get Hired
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Apply with one click, track your applications, 
                and land your dream job faster than ever.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Briefcase className="h-5 w-5 text-white" />
                </div>
                <span className="text-lg font-bold text-white">ManHire AI</span>
              </div>
              <p className="text-sm">
                AI-powered job search platform connecting talent with opportunity.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">For Job Seekers</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/candidate/register" className="hover:text-white">Sign Up</Link></li>
                <li><Link href="/candidate" className="hover:text-white">Login</Link></li>
                <li><Link href="#jobs" className="hover:text-white">Browse Jobs</Link></li>
                <li><Link href="#resources" className="hover:text-white">Career Resources</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">For Employers</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/register" className="hover:text-white">Post Jobs</Link></li>
                <li><Link href="/login" className="hover:text-white">Employer Login</Link></li>
                <li><Link href="/#features" className="hover:text-white">Features</Link></li>
                <li><Link href="/#pricing" className="hover:text-white">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li><Link href="#about" className="hover:text-white">About Us</Link></li>
                <li><Link href="#contact" className="hover:text-white">Contact</Link></li>
                <li><Link href="#privacy" className="hover:text-white">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
            <p>&copy; 2026 ManHire AI. All rights reserved. Empowering careers with AI.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
