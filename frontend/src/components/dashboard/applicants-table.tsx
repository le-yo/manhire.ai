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
import { MoreHorizontal, Eye, Download, Star, ChevronLeft, ChevronRight } from "lucide-react"

interface Applicant {
  id: string
  name: string
  email: string
  position: string
  score: number
  status: "pending" | "reviewed" | "shortlisted" | "rejected"
  appliedDate: string
  experience: string
  location: string
}

const mockApplicants: Applicant[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    position: "Senior Frontend Developer",
    score: 95,
    status: "shortlisted",
    appliedDate: "2025-01-15",
    experience: "5+ years",
    location: "Nairobi, KE"
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "michael.chen@email.com",
    position: "Senior Frontend Developer",
    score: 88,
    status: "reviewed",
    appliedDate: "2025-01-14",
    experience: "4+ years",
    location: "Mombasa, KE"
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    email: "emily.rodriguez@email.com",
    position: "Senior Frontend Developer",
    score: 82,
    status: "pending",
    appliedDate: "2025-01-13",
    experience: "6+ years",
    location: "Kisumu, KE"
  },
  {
    id: "4",
    name: "James Mwangi",
    email: "james.mwangi@email.com",
    position: "Product Manager",
    score: 91,
    status: "shortlisted",
    appliedDate: "2025-01-12",
    experience: "7+ years",
    location: "Nairobi, KE"
  },
  {
    id: "5",
    name: "Grace Wanjiku",
    email: "grace.wanjiku@email.com",
    position: "UX Designer",
    score: 87,
    status: "reviewed",
    appliedDate: "2025-01-11",
    experience: "4+ years",
    location: "Eldoret, KE"
  },
  {
    id: "6",
    name: "David Ochieng",
    email: "david.ochieng@email.com",
    position: "Senior Frontend Developer",
    score: 79,
    status: "pending",
    appliedDate: "2025-01-10",
    experience: "3+ years",
    location: "Nakuru, KE"
  },
  {
    id: "7",
    name: "Mary Akinyi",
    email: "mary.akinyi@email.com",
    position: "Product Manager",
    score: 85,
    status: "reviewed",
    appliedDate: "2025-01-09",
    experience: "5+ years",
    location: "Kisumu, KE"
  },
  {
    id: "8",
    name: "Peter Kamau",
    email: "peter.kamau@email.com",
    position: "UX Designer",
    score: 73,
    status: "pending",
    appliedDate: "2025-01-08",
    experience: "2+ years",
    location: "Thika, KE"
  }
]

function getStatusBadge(status: Applicant["status"]) {
  const variants = {
    pending: "bg-yellow-100 text-yellow-800",
    reviewed: "bg-blue-100 text-blue-800",
    shortlisted: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800"
  }
  
  return (
    <Badge className={variants[status]}>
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

// Helper function to format dates consistently
function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}

interface ApplicantsTableProps {
  searchQuery?: string
}

export function ApplicantsTable({ searchQuery = "" }: ApplicantsTableProps) {
  const [isClient, setIsClient] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(5)

  useEffect(() => {
    setIsClient(true)
  }, [])

  // Filter applicants based on search query
  const filteredApplicants = mockApplicants.filter(applicant =>
    applicant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    applicant.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    applicant.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
    applicant.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Calculate pagination
  const totalPages = Math.ceil(filteredApplicants.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentApplicants = filteredApplicants.slice(startIndex, endIndex)

  // Reset to first page when search changes or items per page changes
  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, itemsPerPage])

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage)
  }
  return (
    <div className="space-y-4">
      {/* Per Page Selector */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-700">Show</span>
          <select
            value={itemsPerPage}
            onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
            style={{
              padding: '4px 8px',
              border: '1px solid #d1d5db',
              borderRadius: '4px',
              fontSize: '14px',
              backgroundColor: 'white'
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
          <span className="text-sm text-gray-700">entries</span>
        </div>
        <div className="text-sm text-gray-700">
          Total: {filteredApplicants.length} candidates
        </div>
      </div>

      {/* Table Container with Scroll */}
      <div className="rounded-md border bg-white relative">
        <div className="max-h-96 overflow-y-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead 
                  className="w-[250px]"
                  style={{
                    position: 'sticky',
                    top: 0,
                    backgroundColor: 'white',
                    zIndex: 10,
                    borderBottom: '1px solid #e5e7eb'
                  }}
                >
                  Candidate
                </TableHead>
                <TableHead 
                  style={{
                    position: 'sticky',
                    top: 0,
                    backgroundColor: 'white',
                    zIndex: 10,
                    borderBottom: '1px solid #e5e7eb'
                  }}
                >
                  Position
                </TableHead>
                <TableHead 
                  style={{
                    position: 'sticky',
                    top: 0,
                    backgroundColor: 'white',
                    zIndex: 10,
                    borderBottom: '1px solid #e5e7eb'
                  }}
                >
                  AI Score
                </TableHead>
                <TableHead 
                  style={{
                    position: 'sticky',
                    top: 0,
                    backgroundColor: 'white',
                    zIndex: 10,
                    borderBottom: '1px solid #e5e7eb'
                  }}
                >
                  Status
                </TableHead>
                <TableHead 
                  style={{
                    position: 'sticky',
                    top: 0,
                    backgroundColor: 'white',
                    zIndex: 10,
                    borderBottom: '1px solid #e5e7eb'
                  }}
                >
                  Experience
                </TableHead>
                <TableHead 
                  style={{
                    position: 'sticky',
                    top: 0,
                    backgroundColor: 'white',
                    zIndex: 10,
                    borderBottom: '1px solid #e5e7eb'
                  }}
                >
                  Applied Date
                </TableHead>
                <TableHead 
                  className="text-right"
                  style={{
                    position: 'sticky',
                    top: 0,
                    backgroundColor: 'white',
                    zIndex: 10,
                    borderBottom: '1px solid #e5e7eb'
                  }}
                >
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentApplicants.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    No applicants found matching your search.
                  </TableCell>
                </TableRow>
              ) : (
                currentApplicants.map((applicant) => (
                  <TableRow key={applicant.id}>
                    <TableCell>
                      <div className="flex flex-col">
                        <div className="font-medium">{applicant.name}</div>
                        <div className="text-sm text-gray-500">{applicant.email}</div>
                        <div className="text-xs text-gray-400">{applicant.location}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{applicant.position}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <span className={getScoreColor(applicant.score)}>
                          {applicant.score}%
                        </span>
                        {applicant.score >= 90 && (
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(applicant.status)}
                    </TableCell>
                    <TableCell>{applicant.experience}</TableCell>
                    <TableCell suppressHydrationWarning>
                      {isClient ? formatDate(applicant.appliedDate) : applicant.appliedDate}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Pagination Controls */}
      {filteredApplicants.length > 0 && (
        <div className="flex items-center justify-between px-2">
          <div className="text-sm text-gray-700">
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
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className="w-8 h-8 p-0"
                >
                  {page}
                </Button>
              ))}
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
