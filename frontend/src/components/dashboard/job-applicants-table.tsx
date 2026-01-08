"use client"

import { useState, useEffect } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  MoreHorizontal, 
  Eye, 
  Download, 
  Star, 
  ChevronLeft, 
  ChevronRight,
  ArrowUpDown
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface JobApplicant {
  id: string
  name: string
  email: string
  phone?: string
  score: number
  status: "pending" | "reviewed" | "shortlisted" | "rejected"
  appliedDate: string
  experience: string
  location: string
  jobId: string
  cvUrl?: string
  coverLetterUrl?: string
}

// Mock data for job applicants - in a real app this would come from API
const generateMockApplicants = (jobId: string): JobApplicant[] => {
  const names = [
    "Sarah Johnson", "Michael Chen", "Emily Rodriguez", "James Mwangi", 
    "Grace Wanjiku", "David Ochieng", "Mary Akinyi", "Peter Kamau",
    "Alice Nyong'o", "John Kiprotich", "Faith Wanjiru", "Samuel Otieno"
  ]
  
  const locations = [
    "Nairobi, KE", "Mombasa, KE", "Kisumu, KE", "Eldoret, KE", 
    "Nakuru, KE", "Thika, KE", "Machakos, KE", "Nyeri, KE"
  ]
  
  const experiences = ["1-2 years", "2-3 years", "3-5 years", "5+ years", "7+ years"]
  const statuses: JobApplicant["status"][] = ["pending", "reviewed", "shortlisted", "rejected"]
  
  return Array.from({ length: Math.floor(Math.random() * 15) + 5 }, (_, i) => ({
    id: `${jobId}-applicant-${i + 1}`,
    name: names[Math.floor(Math.random() * names.length)],
    email: `${names[Math.floor(Math.random() * names.length)].toLowerCase().replace(' ', '.')}@email.com`,
    phone: `+254${Math.floor(Math.random() * 900000000) + 100000000}`,
    score: Math.floor(Math.random() * 40) + 60, // Score between 60-100
    status: statuses[Math.floor(Math.random() * statuses.length)],
    appliedDate: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toISOString(),
    experience: experiences[Math.floor(Math.random() * experiences.length)],
    location: locations[Math.floor(Math.random() * locations.length)],
    jobId,
    cvUrl: `/files/cv-${i + 1}.pdf`,
    coverLetterUrl: `/files/cover-letter-${i + 1}.pdf`
  })).sort((a, b) => new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime()) // Sort by date descending
}

function getStatusBadge(status: JobApplicant["status"]) {
  const variants = {
    pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
    reviewed: "bg-blue-100 text-blue-800 border-blue-200",
    shortlisted: "bg-green-100 text-green-800 border-green-200",
    rejected: "bg-red-100 text-red-800 border-red-200"
  }
  
  return (
    <Badge variant="outline" className={variants[status]}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  )
}

function getScoreColor(score: number) {
  if (score >= 90) return "text-green-600 font-semibold"
  if (score >= 75) return "text-blue-600 font-semibold"
  if (score >= 60) return "text-yellow-600 font-semibold"
  return "text-red-600 font-semibold"
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

interface JobApplicantsTableProps {
  jobId: string
}

export function JobApplicantsTable({ jobId }: JobApplicantsTableProps) {
  const [applicants, setApplicants] = useState<JobApplicant[]>([])
  const [filteredApplicants, setFilteredApplicants] = useState<JobApplicant[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [sortField, setSortField] = useState<keyof JobApplicant>("appliedDate")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  useEffect(() => {
    // In a real app, this would be an API call
    const mockData = generateMockApplicants(jobId)
    setApplicants(mockData)
    setFilteredApplicants(mockData)
  }, [jobId])

  // Filter applicants based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredApplicants(applicants)
    } else {
      const filtered = applicants.filter(applicant =>
        applicant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        applicant.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        applicant.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        applicant.experience.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setFilteredApplicants(filtered)
    }
    setCurrentPage(1) // Reset to first page when searching
  }, [searchQuery, applicants])

  // Sort applicants
  const sortedApplicants = [...filteredApplicants].sort((a, b) => {
    const aValue = a[sortField]
    const bValue = b[sortField]
    
    if (sortField === "appliedDate") {
      const aDate = new Date(aValue as string).getTime()
      const bDate = new Date(bValue as string).getTime()
      return sortDirection === "asc" ? aDate - bDate : bDate - aDate
    }
    
    if (sortField === "score") {
      return sortDirection === "asc" ? (aValue as number) - (bValue as number) : (bValue as number) - (aValue as number)
    }
    
    const aStr = String(aValue).toLowerCase()
    const bStr = String(bValue).toLowerCase()
    return sortDirection === "asc" ? aStr.localeCompare(bStr) : bStr.localeCompare(aStr)
  })

  // Pagination
  const totalPages = Math.ceil(sortedApplicants.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentApplicants = sortedApplicants.slice(startIndex, endIndex)

  const handleSort = (field: keyof JobApplicant) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const getSortIcon = (field: keyof JobApplicant) => {
    if (sortField !== field) return <ArrowUpDown className="ml-2 h-4 w-4" />
    return sortDirection === "asc" ? "↑" : "↓"
  }

  return (
    <div className="space-y-4">
      {/* Search and Stats */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Input
            placeholder="Search applicants..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="max-w-sm"
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Total: {filteredApplicants.length} applicants
        </div>
      </div>

      {/* Table with Fixed Header */}
      <div className="rounded-md border bg-white dark:bg-gray-900">
        {/* Fixed Header */}
        <div className="bg-white dark:bg-gray-900 border-b-2 border-gray-200 dark:border-gray-700 sticky top-0 z-20">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead 
                  className="bg-white dark:bg-gray-900 border-b-0"
                  style={{ minWidth: '200px' }}
                >
                  <Button
                    variant="ghost"
                    onClick={() => handleSort("name")}
                    className="h-auto p-0 font-semibold hover:bg-gray-100"
                  >
                    Candidate
                    {getSortIcon("name")}
                  </Button>
                </TableHead>
                <TableHead 
                  className="bg-white dark:bg-gray-900 border-b-0"
                  style={{ minWidth: '120px' }}
                >
                  <Button
                    variant="ghost"
                    onClick={() => handleSort("score")}
                    className="h-auto p-0 font-semibold hover:bg-gray-100"
                  >
                    AI Score
                    {getSortIcon("score")}
                  </Button>
                </TableHead>
                <TableHead 
                  className="bg-white dark:bg-gray-900 border-b-0 font-semibold"
                  style={{ minWidth: '120px' }}
                >
                  Status
                </TableHead>
                <TableHead 
                  className="bg-white dark:bg-gray-900 border-b-0 font-semibold"
                  style={{ minWidth: '120px' }}
                >
                  Experience
                </TableHead>
                <TableHead 
                  className="bg-white dark:bg-gray-900 border-b-0"
                  style={{ minWidth: '140px' }}
                >
                  <Button
                    variant="ghost"
                    onClick={() => handleSort("appliedDate")}
                    className="h-auto p-0 font-semibold hover:bg-gray-100"
                  >
                    Applied Date
                    {getSortIcon("appliedDate")}
                  </Button>
                </TableHead>
                <TableHead 
                  className="bg-white dark:bg-gray-900 border-b-0 text-right font-semibold"
                  style={{ minWidth: '100px' }}
                >
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
          </Table>
        </div>
        
        {/* Scrollable Body */}
        <div className="max-h-80 overflow-y-auto">
          <Table>
            <TableHeader className="invisible">
              <TableRow>
                <TableHead style={{ minWidth: '200px' }}>Candidate</TableHead>
                <TableHead style={{ minWidth: '120px' }}>AI Score</TableHead>
                <TableHead style={{ minWidth: '120px' }}>Status</TableHead>
                <TableHead style={{ minWidth: '120px' }}>Experience</TableHead>
                <TableHead style={{ minWidth: '140px' }}>Applied Date</TableHead>
                <TableHead style={{ minWidth: '100px' }}>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentApplicants.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    No applicants found.
                  </TableCell>
                </TableRow>
              ) : (
                currentApplicants.map((applicant) => (
                  <TableRow key={applicant.id} className="hover:bg-gray-50">
                    <TableCell 
                      className="bg-white"
                      style={{ minWidth: '200px' }}
                    >
                      <div className="flex flex-col">
                        <div className="font-medium">{applicant.name}</div>
                        <div className="text-sm text-muted-foreground">{applicant.email}</div>
                        <div className="text-xs text-muted-foreground">{applicant.location}</div>
                      </div>
                    </TableCell>
                    <TableCell 
                      className="bg-white"
                      style={{ minWidth: '120px' }}
                    >
                      <div className="flex items-center space-x-2">
                        <span className={getScoreColor(applicant.score)}>
                          {applicant.score}%
                        </span>
                        {applicant.score >= 90 && (
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell 
                      className="bg-white"
                      style={{ minWidth: '120px' }}
                    >
                      {getStatusBadge(applicant.status)}
                    </TableCell>
                    <TableCell 
                      className="bg-white"
                      style={{ minWidth: '120px' }}
                    >
                      <div className="font-medium">{applicant.experience}</div>
                    </TableCell>
                    <TableCell 
                      className="bg-white"
                      style={{ minWidth: '140px' }}
                    >
                      <div>{formatDate(applicant.appliedDate)}</div>
                    </TableCell>
                    <TableCell 
                      className="bg-white"
                      style={{ minWidth: '100px' }}
                    >
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => navigator.clipboard.writeText(applicant.email)}>
                            Copy email
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            View profile
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Download className="mr-2 h-4 w-4" />
                            Download CV
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Download className="mr-2 h-4 w-4" />
                            Download Cover Letter
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between space-x-2 py-4">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(endIndex, filteredApplicants.length)} of{" "}
            {filteredApplicants.length} results
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                const page = i + 1
                return (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className="w-8 h-8 p-0"
                  >
                    {page}
                  </Button>
                )
              })}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
