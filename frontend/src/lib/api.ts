// API configuration and utilities for Spring Boot backend integration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

// Default tenant ID - in a real app this would come from user context/auth
const DEFAULT_TENANT_ID = 'tenant-1'

interface ApiResponse<T> {
  data?: T
  error?: string
}

// Get tenant ID from context (placeholder - would be from auth/user context)
function getTenantId(): string {
  // In a real application, this would come from user authentication context
  return DEFAULT_TENANT_ID
}

// Enums (must be declared before use)
export enum JobType {
  FULL_TIME = 'FULL_TIME',
  PART_TIME = 'PART_TIME',
  CONTRACT = 'CONTRACT',
  INTERNSHIP = 'INTERNSHIP',
  FREELANCE = 'FREELANCE'
}

export enum JobStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  PAUSED = 'PAUSED',
  CLOSED = 'CLOSED'
}

export enum ExperienceLevel {
  ENTRY_LEVEL = 'ENTRY_LEVEL',
  MID_LEVEL = 'MID_LEVEL',
  SENIOR_LEVEL = 'SENIOR_LEVEL',
  EXECUTIVE = 'EXECUTIVE'
}

export interface SalaryRange {
  minSalary?: number
  maxSalary?: number
  currency?: string
}

// Job Listing interface matching Spring Boot model
export interface JobListing {
  id: string
  tenantId?: string
  title: string
  company?: string
  department: string
  location: string
  description?: string
  requirements?: string
  benefits?: string
  type: JobType | null
  status: JobStatus | null
  hrManagerId?: string
  createdAt?: string
  updatedAt?: string
  applicationDeadline?: string
  salaryRange?: SalaryRange
  requiredSkills?: string[]
  preferredSkills?: string[]
  experienceLevel?: ExperienceLevel | null
  applicationCount?: number
}

// Mock data for development when backend is not available
const mockJobs: JobListing[] = [
  {
    id: "1",
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "Nairobi, KE",
    type: JobType.FULL_TIME,
    status: JobStatus.ACTIVE,
    applicationCount: 23,
    createdAt: "2025-01-10T08:00:00Z",
    applicationDeadline: "2025-02-10T23:59:59Z",
    description: "We are looking for a Senior Frontend Developer to join our engineering team and build amazing user experiences.",
    requirements: "5+ years React experience, TypeScript proficiency, Next.js knowledge",
    salaryRange: {
      minSalary: 80000,
      maxSalary: 120000,
      currency: "USD"
    },
    experienceLevel: ExperienceLevel.SENIOR_LEVEL
  },
  {
    id: "2",
    title: "Product Manager",
    department: "Product",
    location: "Remote",
    type: JobType.FULL_TIME,
    status: JobStatus.CLOSED,
    applicationCount: 15,
    createdAt: "2025-01-08T08:00:00Z",
    applicationDeadline: "2025-02-08T23:59:59Z",
    description: "Join our product team to drive product strategy and execution across multiple initiatives.",
    requirements: "3+ years product management, Agile methodology, Data-driven mindset",
    salaryRange: {
      minSalary: 90000,
      maxSalary: 130000,
      currency: "USD"
    },
    experienceLevel: ExperienceLevel.MID_LEVEL
  },
  {
    id: "3",
    title: "UX Designer",
    department: "Design",
    location: "Kisumu, KE",
    type: JobType.CONTRACT,
    status: JobStatus.DRAFT,
    applicationCount: 0,
    createdAt: "2025-01-15T08:00:00Z",
    applicationDeadline: "2025-02-15T23:59:59Z",
    description: "We need a talented UX Designer to create exceptional user experiences for our products.",
    requirements: "4+ years UX design, Figma expertise, User research skills",
    salaryRange: {
      minSalary: 60000,
      maxSalary: 90000,
      currency: "USD"
    },
    experienceLevel: ExperienceLevel.MID_LEVEL
  }
]

// Get auth token from localStorage
function getAuthToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('authToken')
  }
  return null
}

// Generic API request function with auth token and fallback to mock data
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const url = `${API_BASE_URL}${endpoint}`
    const token = getAuthToken()
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers as Record<string, string>,
    }
    
    // Add Authorization header if token exists
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    const response = await fetch(url, {
      ...options,
      headers,
    })

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`)
    }

    // Handle 204 No Content (e.g., DELETE requests)
    if (response.status === 204 || response.headers.get('content-length') === '0') {
      return { data: null as T }
    }

    const data = await response.json()
    return { data }
  } catch (error) {
    console.warn('Backend not available, using mock data:', error)
    
    // Fallback to mock data for development
    if (endpoint === '/api/jobs' && options.method !== 'POST') {
      return { data: mockJobs as T }
    }
    
    // Handle POST requests (create job)
    if (endpoint === '/api/jobs' && options.method === 'POST') {
      const newJob = {
        id: Date.now().toString(),
        applicationCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        ...JSON.parse(options.body as string)
      }
      mockJobs.push(newJob as JobListing)
      return { data: newJob as T }
    }
    
    // Handle PUT requests (update job)
    if (endpoint.startsWith('/api/jobs/') && options.method === 'PUT') {
      const jobId = endpoint.split('/').pop()
      const jobIndex = mockJobs.findIndex(job => job.id === jobId)
      if (jobIndex !== -1) {
        const updatedJob = { ...mockJobs[jobIndex], ...JSON.parse(options.body as string), updatedAt: new Date().toISOString() }
        mockJobs[jobIndex] = updatedJob
        return { data: updatedJob as T }
      }
    }
    
    // Handle DELETE requests
    if (endpoint.startsWith('/api/jobs/') && options.method === 'DELETE') {
      const jobId = endpoint.split('/').pop()
      const jobIndex = mockJobs.findIndex(job => job.id === jobId)
      if (jobIndex !== -1) {
        mockJobs.splice(jobIndex, 1)
        return { data: null as T }
      }
    }
    
    return { error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

// Job Listing API functions
export const jobsApi = {
  // Get all job listings
  getAll: () => apiRequest<JobListing[]>('/api/jobs'),

  // Get active job listings (for HR dashboard - filtered by tenant)
  getActive: () => apiRequest<JobListing[]>('/api/jobs/active'),
  
  // Get all active job listings from all companies (for candidates)
  getPublicActive: () => apiRequest<JobListing[]>('/api/jobs/public/active'),

  // Get job by ID
  getById: (id: string) => apiRequest<JobListing>(`/api/jobs/${id}`),

  // Create new job
  create: (job: Omit<JobListing, 'id' | 'createdAt' | 'updatedAt' | 'applicationCount'>) =>
    apiRequest<JobListing>('/api/jobs', {
      method: 'POST',
      body: JSON.stringify(job),
    }),

  // Update job
  update: (id: string, job: Partial<JobListing>) =>
    apiRequest<JobListing>(`/api/jobs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(job),
    }),

  // Delete job
  delete: (id: string) =>
    apiRequest<void>(`/api/jobs/${id}`, {
      method: 'DELETE',
    }),

  // Search jobs
  search: (query: string) =>
    apiRequest<JobListing[]>(`/api/jobs/search?query=${encodeURIComponent(query)}`),

  // Get job statistics
  getStats: () =>
    apiRequest<{ active: number; draft: number; closed: number }>('/api/jobs/stats'),
}

// Document Processing API
export const documentsApi = {
  // Upload and process document
  uploadDocument: async (file: File): Promise<ApiResponse<{
    documentId: string
    fileName: string
    fileSize: number
    extractedContent: string
    parsedContent: {
      description: string
      requirements: string
      benefits: string
    }
  }>> => {
    try {
      const token = getAuthToken()
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch(`${API_BASE_URL}/api/documents/upload`, {
        method: 'POST',
        headers: {
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: formData
      })

      if (!response.ok) {
        const error = await response.json()
        return { error: error.error || 'Failed to upload document' }
      }

      const data = await response.json()
      return { data }
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Failed to upload document' }
    }
  },

  // Link document to job listing
  linkDocumentToJob: (documentId: string, jobListingId: string) =>
    apiRequest<{ message: string }>(`/api/documents/${documentId}/link/${jobListingId}`, {
      method: 'POST',
    }),
}

export default apiRequest
