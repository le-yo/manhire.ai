"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { 
  Briefcase, 
  Users, 
  Sparkles, 
  TrendingUp, 
  Shield, 
  Zap,
  CheckCircle2,
  ArrowRight,
  Brain,
  Target,
  Clock
} from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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
              <Link href="/candidate">
                <Button variant="ghost" size="sm" className="hidden sm:flex">
                  <Users className="h-4 w-4 mr-2" />
                  For Job Seekers
                </Button>
                <Button variant="ghost" size="sm" className="sm:hidden">
                  <Users className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="default" size="sm" className="hidden sm:flex">
                  <Briefcase className="h-4 w-4 mr-2" />
                  Login
                </Button>
                <Button variant="default" size="sm" className="sm:hidden">
                  <Briefcase className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-10 sm:py-16 md:py-20">
        <div className="text-center space-y-6 sm:space-y-8">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400">
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
            AI-Powered Recruitment Platform for Kenya
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 dark:text-white leading-tight px-4">
            Hire Smarter with
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              AI-Driven Insights
            </span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto px-4">
            Transform your recruitment process with intelligent candidate matching, 
            automated screening, and data-driven hiring decisions. 
            Find the perfect talent in Kenya faster than ever before.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center pt-6 sm:pt-8 px-4">
            <Link href="/register" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                <Briefcase className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                Start Hiring with AI
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 ml-2" />
              </Button>
            </Link>
            <Link href="/candidate" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 border-2">
                <Users className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                Looking for a Job?
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 ml-2" />
              </Button>
            </Link>
          </div>

          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-500 px-4">
            No credit card required • Free 14-day trial • Cancel anytime
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
        <div className="text-center mb-10 sm:mb-12 md:mb-16 px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
            Why Choose ManHire AI?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Our AI-powered platform streamlines every step of your recruitment journey in Kenya
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {/* Feature 1 */}
          <Card className="border-2 hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                <Brain className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <CardTitle>AI-Powered Matching</CardTitle>
              <CardDescription>
                Our advanced AI analyzes CVs and job descriptions to find the perfect match, 
                scoring candidates based on skills, experience, and cultural fit.
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Feature 2 */}
          <Card className="border-2 hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="h-12 w-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <CardTitle>Automated Screening</CardTitle>
              <CardDescription>
                Save hours of manual work. Our AI automatically screens applications, 
                ranks candidates, and highlights top talent for your review.
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Feature 3 */}
          <Card className="border-2 hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="h-12 w-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <CardTitle>Smart Job Posting</CardTitle>
              <CardDescription>
                Create compelling job listings with AI assistance. Reach the right 
                candidates with optimized descriptions and targeted distribution.
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Feature 4 */}
          <Card className="border-2 hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="h-12 w-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <CardTitle>Real-Time Analytics</CardTitle>
              <CardDescription>
                Track your recruitment metrics with comprehensive dashboards. 
                Make data-driven decisions with actionable insights.
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Feature 5 */}
          <Card className="border-2 hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="h-12 w-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              </div>
              <CardTitle>Time-Saving Automation</CardTitle>
              <CardDescription>
                Reduce time-to-hire by up to 70%. Automate repetitive tasks and 
                focus on what matters - connecting with top talent.
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Feature 6 */}
          <Card className="border-2 hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="h-12 w-12 bg-pink-100 dark:bg-pink-900/30 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-pink-600 dark:text-pink-400" />
              </div>
              <CardTitle>Secure & Compliant</CardTitle>
              <CardDescription>
                Multi-tenant architecture ensures data isolation. GDPR compliant 
                with enterprise-grade security for your peace of mind.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-white dark:bg-gray-800/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Simple, powerful, and effective recruitment in three easy steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center h-16 w-16 bg-blue-600 text-white rounded-full text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Post Your Job
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Create detailed job listings with our intuitive interface. 
                AI helps optimize your job description for maximum reach.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center h-16 w-16 bg-indigo-600 text-white rounded-full text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                AI Analyzes Applications
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Our AI automatically screens CVs, analyzes cover letters, 
                and ranks candidates based on job requirements.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center h-16 w-16 bg-purple-600 text-white rounded-full text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Hire the Best Talent
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Review top-ranked candidates, schedule interviews, 
                and make confident hiring decisions backed by data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              For HR Managers & Recruiters
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Streamline your hiring process and find top talent faster with AI-powered tools.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Intelligent Candidate Ranking</h4>
                  <p className="text-gray-600 dark:text-gray-400">AI scores and ranks candidates automatically</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Automated Email Processing</h4>
                  <p className="text-gray-600 dark:text-gray-400">Applications automatically extracted from your mailbox</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Multi-Tenant Architecture</h4>
                  <p className="text-gray-600 dark:text-gray-400">Complete data isolation for enterprise security</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Comprehensive Dashboard</h4>
                  <p className="text-gray-600 dark:text-gray-400">Track applications, analytics, and team performance</p>
                </div>
              </div>
            </div>
            <Link href="/register">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                <Briefcase className="h-5 w-5 mr-2" />
                Start Free Trial
              </Button>
            </Link>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur-3xl opacity-20"></div>
            <Card className="relative border-2 shadow-2xl">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
                <CardTitle className="text-2xl">HR Dashboard Preview</CardTitle>
                <CardDescription className="text-blue-100">
                  Manage your entire recruitment pipeline
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <span className="text-sm font-medium">Active Job Listings</span>
                    <span className="text-2xl font-bold text-blue-600">24</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <span className="text-sm font-medium">Total Applications</span>
                    <span className="text-2xl font-bold text-indigo-600">156</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <span className="text-sm font-medium">AI Score Average</span>
                    <span className="text-2xl font-bold text-purple-600">87%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* For Candidates Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Card className="border-2 shadow-2xl">
                <CardHeader className="bg-white dark:bg-gray-800">
                  <CardTitle className="text-2xl">Job Seeker Portal</CardTitle>
                  <CardDescription>
                    Discover opportunities that match your skills
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-3">
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-600">
                      <div className="font-semibold text-gray-900 dark:text-white">Senior Software Engineer</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Tech Solutions Inc • Remote</div>
                      <div className="text-sm font-medium text-blue-600 mt-2">$120k - $180k</div>
                    </div>
                    <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border-l-4 border-indigo-600">
                      <div className="font-semibold text-gray-900 dark:text-white">Product Manager</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Innovation Labs • San Francisco</div>
                      <div className="text-sm font-medium text-indigo-600 mt-2">$100k - $150k</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6 text-white">
              <h2 className="text-3xl md:text-4xl font-bold">
                For Job Seekers
              </h2>
              <p className="text-lg text-blue-100">
                Find your next career opportunity with ease. Browse jobs, apply with one click, 
                and track your applications all in one place.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold">Easy Application Process</h4>
                    <p className="text-blue-100">Apply to multiple jobs with your saved profile</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold">Application Tracking</h4>
                    <p className="text-blue-100">Monitor your application status in real-time</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold">Job Recommendations</h4>
                    <p className="text-blue-100">Get personalized job matches based on your profile</p>
                  </div>
                </div>
              </div>
              <Link href="/candidate/register">
                <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                  <Users className="h-5 w-5 mr-2" />
                  Create Candidate Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">10k+</div>
            <div className="text-gray-600 dark:text-gray-400">Companies</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-indigo-600 mb-2">500k+</div>
            <div className="text-gray-600 dark:text-gray-400">Candidates</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">1M+</div>
            <div className="text-gray-600 dark:text-gray-400">Applications</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">70%</div>
            <div className="text-gray-600 dark:text-gray-400">Time Saved</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Card className="border-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white overflow-hidden">
          <CardContent className="p-12 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Transform Your Hiring?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Join thousands of companies using AI to hire smarter and faster
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/register">
                <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                  <Briefcase className="h-5 w-5 mr-2" />
                  Start as HR Manager
                </Button>
              </Link>
              <Link href="/candidate/register">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10">
                  <Users className="h-5 w-5 mr-2" />
                  Join as Candidate
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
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
                AI-powered recruitment platform for modern hiring teams.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">For HR</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/register" className="hover:text-white">Sign Up</Link></li>
                <li><Link href="/login" className="hover:text-white">Login</Link></li>
                <li><Link href="#features" className="hover:text-white">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-white">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">For Candidates</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/candidate/register" className="hover:text-white">Sign Up</Link></li>
                <li><Link href="/candidate/login" className="hover:text-white">Login</Link></li>
                <li><Link href="#jobs" className="hover:text-white">Browse Jobs</Link></li>
                <li><Link href="#resources" className="hover:text-white">Resources</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#about" className="hover:text-white">About Us</Link></li>
                <li><Link href="#contact" className="hover:text-white">Contact</Link></li>
                <li><Link href="#privacy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="#terms" className="hover:text-white">Terms of Service</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
            <p>&copy; 2026 ManHire AI. All rights reserved. Powered by AI for smarter recruitment.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
