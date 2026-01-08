"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, Mail, Lock, AlertCircle, Users } from "lucide-react"

export default function CandidateLoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  // Check if user is already logged in as a candidate
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    const isAuthenticated = localStorage.getItem("isAuthenticated")
    
    if (storedUser && isAuthenticated === "true") {
      const userData = JSON.parse(storedUser)
      // If already logged in as candidate, redirect to dashboard
      if (userData.role === "CANDIDATE") {
        router.push("/candidate/dashboard")
      }
    }
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const response = await fetch("http://localhost:10000/api/candidate/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-950 dark:to-gray-800 p-4">
      <Card className="w-full max-w-md shadow-2xl border-2 border-blue-200 dark:border-blue-800">
        <CardHeader className="space-y-1 text-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-t-lg pb-6">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center shadow-lg">
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold">Candidate Login</CardTitle>
          <CardDescription className="text-blue-100">
            Sign in to your candidate account to view and apply for jobs
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md p-3 flex items-start gap-2">
                <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  className="pl-10"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <Link href="/candidate/forgot-password" className="text-blue-600 hover:text-blue-700 dark:text-blue-400">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4 bg-gray-50 dark:bg-gray-800/50 rounded-b-lg">
          <div className="text-sm text-center text-gray-600 dark:text-gray-400">
            Don't have a candidate account?{" "}
            <Link href="/candidate/register" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-semibold">
              Create one here
            </Link>
          </div>
          <div className="w-full border-t border-gray-200 dark:border-gray-700 pt-4">
            <div className="text-sm text-center text-gray-600 dark:text-gray-400">
              <div className="font-medium mb-1">Are you an HR Manager or Recruiter?</div>
              <Link href="/login" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-semibold inline-flex items-center gap-1">
                <Briefcase className="h-4 w-4" />
                Login as HR Professional
              </Link>
            </div>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
