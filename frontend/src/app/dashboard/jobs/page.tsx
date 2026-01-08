"use client"

import { useState, useEffect } from "react"
import { PageHeader } from "@/components/layout/page-header"
import { JobModal } from "@/components/modals/job-modal"
import { JobApplicantsTable } from "@/components/dashboard/job-applicants-table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Eye, Edit, Trash2, Users, Calendar, Search } from "lucide-react"
import { jobsApi, JobListing, JobStatus, JobType } from "@/lib/api"

function getStatusBadge(status: JobStatus | null | undefined) {
  // Handle null or undefined status
  if (!status) {
    return (
      <Badge className="bg-gray-100 text-gray-800">
        DRAFT
      </Badge>
    )
  }
  
  const variants = {
    [JobStatus.ACTIVE]: "bg-green-100 text-green-800",
    [JobStatus.DRAFT]: "bg-yellow-100 text-yellow-800",
    [JobStatus.CLOSED]: "bg-red-100 text-red-800",
    [JobStatus.PAUSED]: "bg-orange-100 text-orange-800"
  }
  
  return (
    <Badge className={variants[status]}>
      {status.replace('_', ' ')}
    </Badge>
  )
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

export default function JobsPage() {
  const [jobs, setJobs] = useState<JobListing[]>([])
  const [filteredJobs, setFilteredJobs] = useState<JobListing[]>([])
  const [isClient, setIsClient] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create')
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null)
  const [selectedJobForApplicants, setSelectedJobForApplicants] = useState<JobListing | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    setIsClient(true)
    fetchJobs()
  }, [])

  const fetchJobs = async () => {
    try {
      const result = await jobsApi.getAll()
      if (result.data) {
        setJobs(result.data)
        setFilteredJobs(result.data)
        // Set the first job's applicants to be visible by default
        if (result.data.length > 0) {
          setSelectedJobForApplicants(result.data[0])
        }
      } else {
        console.error('Failed to fetch jobs:', result.error)
      }
    } catch (error) {
      console.error('Failed to fetch jobs:', error)
    } finally {
      setLoading(false)
    }
  }

  // Filter jobs based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredJobs(jobs)
      // If no search query and we don't have a selected job, select the first one
      if (!selectedJobForApplicants && jobs.length > 0) {
        setSelectedJobForApplicants(jobs[0])
      }
    } else {
      const filtered = jobs.filter(job =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (job.description && job.description.toLowerCase().includes(searchQuery.toLowerCase()))
      )
      setFilteredJobs(filtered)
      // If the currently selected job is not in the filtered results, select the first filtered job
      if (selectedJobForApplicants && !filtered.find(job => job.id === selectedJobForApplicants.id)) {
        setSelectedJobForApplicants(filtered.length > 0 ? filtered[0] : null)
      } else if (!selectedJobForApplicants && filtered.length > 0) {
        setSelectedJobForApplicants(filtered[0])
      }
    }
  }, [searchQuery, jobs, selectedJobForApplicants])

  const handleSearchChange = (query: string) => {
    setSearchQuery(query)
  }

  const handleCreateJob = async (jobData: Omit<JobListing, 'id' | 'createdAt' | 'updatedAt' | 'applicationCount'>) => {
    try {
      const result = await jobsApi.create(jobData)
      if (result.data) {
        const newJobs = [...jobs, result.data!]
        setJobs(newJobs)
        setFilteredJobs(newJobs)
        setIsModalOpen(false)
      } else {
        console.error('Failed to create job:', result.error)
      }
    } catch (error) {
      console.error('Failed to create job:', error)
    }
  }

  const handleUpdateJob = async (jobData: JobListing) => {
    try {
      const result = await jobsApi.update(jobData.id, jobData)
      if (result.data) {
        const updatedJobs = jobs.map(job => job.id === jobData.id ? result.data! : job)
        setJobs(updatedJobs)
        setFilteredJobs(updatedJobs)
        setIsModalOpen(false)
      } else {
        console.error('Failed to update job:', result.error)
      }
    } catch (error) {
      console.error('Failed to update job:', error)
    }
  }

  const handleDeleteJob = async (jobId: string) => {
    try {
      const result = await jobsApi.delete(jobId)
      if (!result.error) {
        const updatedJobs = jobs.filter(job => job.id !== jobId)
        setJobs(updatedJobs)
        setFilteredJobs(updatedJobs)
        setIsModalOpen(false)
      } else {
        console.error('Failed to delete job:', result.error)
      }
    } catch (error) {
      console.error('Failed to delete job:', error)
    }
  }

  const openModal = (mode: 'create' | 'edit' | 'view', job?: JobListing) => {
    setModalMode(mode)
    setSelectedJob(job || null)
    setIsModalOpen(true)
  }

  if (loading) {
    return (
      <div className="flex-1 space-y-4 p-8 pt-6">
        <PageHeader 
          title="Job Listings" 
          description="Manage your job postings and track applications"
          showSearch={false}
        />
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading jobs...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <PageHeader 
        title="Job Listings" 
        description="Manage your job postings and track applications"
        showSearch={true}
        onSearchChange={handleSearchChange}
        searchPlaceholder="Search jobs by title, department, or location..."
      />
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <h2 className="text-3xl font-bold tracking-tight">Jobs</h2>
        </div>
        <Button onClick={() => openModal('create')}>
          <Plus className="mr-2 h-4 w-4" />
          Create Listing
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredJobs.map((job) => (
          <Card 
            key={job.id} 
            className={`relative ${selectedJobForApplicants?.id === job.id ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-950' : ''}`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg flex items-center gap-2">
                    {job.title}
                    {selectedJobForApplicants?.id === job.id && (
                      <Badge variant="secondary" className="text-xs">
                        Viewing Applicants
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    {job.department} • {job.location}
                  </CardDescription>
                </div>
                {getStatusBadge(job.status)}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Users className="mr-1 h-4 w-4" />
                  {job.applicationCount || 0} applicants
                </div>
                <div className="flex items-center">
                  <Calendar className="mr-1 h-4 w-4" />
                  {isClient && job.applicationDeadline && (
                    <span suppressHydrationWarning>
                      {new Date(job.applicationDeadline).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-2">
                <div className="text-xs text-muted-foreground">
                  Posted {isClient && job.createdAt && (
                    <span suppressHydrationWarning>
                      {new Date(job.createdAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
                <div className="flex space-x-1">
                  <Button variant="ghost" size="sm" onClick={() => setSelectedJobForApplicants(job)} title="View Applicants">
                    <Users className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => openModal('view', job)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => openModal('edit', job)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDeleteJob(job.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {/* Create New Job Card */}
        <Card 
          className="border-dashed border-2 border-muted-foreground/25 hover:border-muted-foreground/50 transition-colors cursor-pointer"
          onClick={() => openModal('create')}
        >
          <CardContent className="flex flex-col items-center justify-center h-full min-h-[200px] text-center">
            <Plus className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-semibold text-muted-foreground">Create New Job</h3>
            <p className="text-sm text-muted-foreground/75 mt-2">
              Add a new job listing to start receiving applications
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Job Applicants Section */}
      {selectedJobForApplicants && (
        <Card className="mt-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Applicants for {selectedJobForApplicants.title}</CardTitle>
                <CardDescription>
                  {selectedJobForApplicants.department} • {selectedJobForApplicants.location}
                </CardDescription>
              </div>
              <Button 
                variant="outline" 
                onClick={() => setSelectedJobForApplicants(null)}
              >
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <JobApplicantsTable jobId={selectedJobForApplicants.id} />
          </CardContent>
        </Card>
      )}

      <JobModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreateJob}
        onUpdate={handleUpdateJob}
        onDelete={handleDeleteJob}
        job={selectedJob}
        mode={modalMode}
      />
    </div>
  )
}
