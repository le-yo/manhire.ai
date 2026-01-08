"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { jobsApi, JobListing, JobStatus, JobType } from "@/lib/api"
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  Search,
  Building2,
  Calendar,
  TrendingUp,
  FileText,
  LogOut,
  User
} from "lucide-react"

export default function CandidateDashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [jobs, setJobs] = useState<JobListing[]>([])
  const [filteredJobs, setFilteredJobs] = useState<JobListing[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check authentication
    const storedUser = localStorage.getItem("user")
    const isAuthenticated = localStorage.getItem("isAuthenticated")

    if (!storedUser || isAuthenticated !== "true") {
      router.push("/candidate/login")
      return
    }

    const userData = JSON.parse(storedUser)
    
    // Verify user is a candidate
    if (userData.role !== "CANDIDATE") {
      router.push("/login")
      return
    }

    setUser(userData)
    fetchJobs()
  }, [router])

  const fetchJobs = async () => {
    try {
      // Fetch all active jobs from all companies (public endpoint)
      const result = await jobsApi.getPublicActive()
      
      if (result.data) {
        // Jobs are already filtered to ACTIVE status by the backend
        setJobs(result.data)
        setFilteredJobs(result.data)
      } else if (result.error) {
        console.error('Failed to fetch jobs:', result.error)
        // Set empty array on error
        setJobs([])
        setFilteredJobs([])
      }
    } catch (error) {
      console.error('Failed to fetch jobs:', error)
      setJobs([])
      setFilteredJobs([])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (!query.trim()) {
      setFilteredJobs(jobs)
      return
    }

    const filtered = jobs.filter(job =>
      job.title.toLowerCase().includes(query.toLowerCase()) ||
      job.department.toLowerCase().includes(query.toLowerCase()) ||
      job.location.toLowerCase().includes(query.toLowerCase()) ||
      (job.description && job.description.toLowerCase().includes(query.toLowerCase()))
    )
    setFilteredJobs(filtered)
  }

  const handleLogout = () => {
    localStorage.removeItem("authToken")
    localStorage.removeItem("user")
    localStorage.removeItem("isAuthenticated")
    document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
    router.push("/candidate/login")
  }

  const formatSalary = (salaryRange: any) => {
    if (!salaryRange) return "Competitive"
    const min = salaryRange.minSalary || salaryRange.min
    const max = salaryRange.maxSalary || salaryRange.max
    const currency = salaryRange.currency || "KSh"
    
    if (!min || !max) return "Competitive"
    
    return `${currency} ${(min / 1000).toFixed(0)}k - ${(max / 1000).toFixed(0)}k`
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div>
      {/* Sticky Header Section */}
      <div className="sticky top-16 z-20 bg-gray-50 dark:bg-gray-900 pt-4 sm:pt-6 lg:pt-8 px-4 sm:px-6 lg:px-8 pb-4">
        {/* Welcome Section */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {user?.firstName}!
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Discover amazing job opportunities that match your skills
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Available Jobs</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{jobs.length}</div>
              <p className="text-xs text-muted-foreground">Active job listings</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">My Applications</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">Applications submitted</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Profile Views</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="px-4 sm:px-6 lg:px-8 pt-4">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search jobs by title, department, or location..."
              className="pl-10 h-12"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Job Listings */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {filteredJobs.length} Job{filteredJobs.length !== 1 ? "s" : ""} Found
          </h3>
          
          {filteredJobs.map((job) => (
            <Card key={job.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-xl">{job.title}</CardTitle>
                    {job.company && (
                      <div className="text-base font-semibold text-blue-600 dark:text-blue-400 mb-1">
                        {job.company}
                      </div>
                    )}
                    <CardDescription className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-4 w-4" />
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>
                    </CardDescription>
                  </div>
                  <Badge variant={job.type === "FULL_TIME" ? "default" : "secondary"}>
                    {job.type.replace("_", " ")}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {job.description}
                </p>
                
                {job.requiredSkills && job.requiredSkills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.requiredSkills.map((skill, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
                  {job.salaryRange && (
                    <span className="flex items-center gap-1">                      
                      {formatSalary(job.salaryRange)}
                    </span>
                  )}
                  {job.experienceLevel && (
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {job.experienceLevel.replace("_", " ")}
                    </span>
                  )}
                  {job.applicationDeadline && (
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Apply by {formatDate(job.applicationDeadline)}
                    </span>
                  )}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between items-center">
                <span className="text-sm text-gray-500">
                  {job.applicationCount} applicants
                </span>
                <Button>
                  Apply Now
                </Button>
              </CardFooter>
            </Card>
          ))}

          {filteredJobs.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  No jobs found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Try adjusting your search criteria
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
