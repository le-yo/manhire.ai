"use client"

import React, { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { AIAssistant } from "@/components/ui/ai-assistant"
import { X, Paperclip, Send, Mic, Wand2, RefreshCw, Plus, Trash2 } from "lucide-react"
import { JobListing, JobType, JobStatus, ExperienceLevel, documentsApi } from "@/lib/api"

interface JobModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (job: Omit<JobListing, 'id' | 'createdAt' | 'updatedAt' | 'applicationCount'>) => void
  onUpdate?: (job: JobListing) => void
  onDelete?: (id: string) => void
  job?: JobListing | null
  mode: 'create' | 'edit' | 'view'
}

export function JobModal({ isOpen, onClose, onSave, onUpdate, onDelete, job, mode }: JobModalProps) {
  const [attachedFiles, setAttachedFiles] = useState<File[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [aiMode, setAiMode] = useState<'replace' | 'enhance'>('replace')
  
  const [formData, setFormData] = useState<{
    title: string
    department: string
    location: string
    description: string
    requirements: string
    benefits: string
    type: JobType
    status: JobStatus
    experienceLevel: ExperienceLevel
    applicationDeadline: string
    minSalary: string
    maxSalary: string
    currency: string
  }>({
    title: '',
    department: '',
    location: '',
    description: '',
    requirements: '',
    benefits: '',
    type: JobType.FULL_TIME,
    status: JobStatus.DRAFT,
    experienceLevel: ExperienceLevel.MID_LEVEL,
    applicationDeadline: '',
    minSalary: '',
    maxSalary: '',
    currency: 'USD'
  })

  // Reset form when job changes or modal opens
  useEffect(() => {
    if (job && (mode === 'edit' || mode === 'view')) {
      setFormData({
        title: job.title || '',
        department: job.department || '',
        location: job.location || '',
        description: job.description || '',
        requirements: job.requirements || '',
        benefits: job.benefits || '',
        type: job.type || JobType.FULL_TIME,
        status: job.status || JobStatus.DRAFT,
        experienceLevel: job.experienceLevel || ExperienceLevel.MID_LEVEL,
        applicationDeadline: job.applicationDeadline ? job.applicationDeadline.split('T')[0] : '',
        minSalary: job.salaryRange?.minSalary?.toString() || '',
        maxSalary: job.salaryRange?.maxSalary?.toString() || '',
        currency: job.salaryRange?.currency || 'USD'
      })
    } else if (mode === 'create') {
      // Reset to default values for create mode
      setFormData({
        title: '',
        department: '',
        location: '',
        description: '',
        requirements: '',
        benefits: '',
        type: JobType.FULL_TIME,
        status: JobStatus.DRAFT,
        experienceLevel: ExperienceLevel.MID_LEVEL,
        applicationDeadline: '',
        minSalary: '',
        maxSalary: '',
        currency: 'USD'
      })
    }
    
    // Reset chat state when modal opens/closes
    if (isOpen) {
      setAttachedFiles([])
      setIsGenerating(false)
      setAiMode('replace') // Reset to default mode
    }
  }, [job, mode, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const jobData: Omit<JobListing, 'id' | 'createdAt' | 'updatedAt' | 'applicationCount'> = {
      title: formData.title,
      department: formData.department,
      location: formData.location,
      description: formData.description,
      requirements: formData.requirements,
      benefits: formData.benefits,
      type: formData.type,
      status: formData.status,
      experienceLevel: formData.experienceLevel,
      applicationDeadline: formData.applicationDeadline ? new Date(formData.applicationDeadline).toISOString() : undefined,
      salaryRange: formData.minSalary || formData.maxSalary ? {
        minSalary: formData.minSalary ? parseFloat(formData.minSalary) : undefined,
        maxSalary: formData.maxSalary ? parseFloat(formData.maxSalary) : undefined,
        currency: formData.currency
      } : undefined
    }

    if (mode === 'create') {
      onSave(jobData)
    } else if (mode === 'edit' && job && onUpdate) {
      onUpdate({ ...job, ...jobData })
    }
  }

  const handleDelete = () => {
    if (job && onDelete) {
      onDelete(job.id)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleFileAttachment = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setAttachedFiles(prev => [...prev, ...files])
  }

  const removeAttachedFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleChatSubmit = async (message: string, files: File[], mode: 'replace' | 'enhance') => {
    if ((!message.trim() && files.length === 0) || isGenerating) return
    
    setIsGenerating(true)
    setAiMode(mode)
    
    try {
      // If files are uploaded, process them
      if (files.length > 0) {
        // Process the first PDF/Word file
        const documentFile = files.find(f => 
          f.type === 'application/pdf' || 
          f.type === 'application/msword' || 
          f.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        )
        
        if (documentFile) {
          const result = await documentsApi.uploadDocument(documentFile)
          
          if (result.data && result.data.parsedContent) {
            const { description, requirements, benefits } = result.data.parsedContent
            
            // Apply the response to the form
            if (mode === 'replace') {
              setFormData(prev => ({
                ...prev,
                description: description || prev.description,
                requirements: requirements || prev.requirements,
                benefits: benefits || prev.benefits
              }))
            } else {
              // Enhance mode - append to existing content
              setFormData(prev => ({
                ...prev,
                description: prev.description + (prev.description && description ? '\n\n' : '') + (description || ''),
                requirements: prev.requirements + (prev.requirements && requirements ? '\n\n' : '') + (requirements || ''),
                benefits: prev.benefits + (prev.benefits && benefits ? '\n\n' : '') + (benefits || '')
              }))
            }
          } else if (result.error) {
            console.error('Failed to process document:', result.error)
            alert('Failed to process document: ' + result.error)
          }
        }
      } else if (message.trim()) {
        // Text-based AI generation (mock for now)
        const mockResponse = generateMockAIResponse(message, mode)
        
        // Apply the response to the form
        if (mode === 'replace') {
          setFormData(prev => ({
            ...prev,
            ...mockResponse
          }))
        } else {
          // Enhance mode - append to existing content
          setFormData(prev => ({
            ...prev,
            description: prev.description + (prev.description ? '\n\n' : '') + mockResponse.description,
            requirements: prev.requirements + (prev.requirements ? '\n\n' : '') + mockResponse.requirements,
            benefits: prev.benefits + (prev.benefits ? '\n\n' : '') + mockResponse.benefits
          }))
        }
      }
    } catch (error) {
      console.error('Error processing AI request:', error)
      alert('Failed to process request. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const generateMockAIResponse = (message: string, mode: 'replace' | 'enhance') => {
    // This is a mock function - in real implementation, this would call your AI service
    return {
      description: `AI-generated job description based on: "${message}"`,
      requirements: `AI-generated requirements based on: "${message}"`,
      benefits: `AI-generated benefits based on: "${message}"`
    }
  }

  const processDocumentContent = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      
      reader.onload = (e) => {
        const content = e.target?.result as string
        // For demo purposes, we'll extract text content
        // In a real app, you'd use proper document parsing libraries
        resolve(content)
      }
      
      reader.onerror = () => reject(new Error('Failed to read file'))
      
      if (file.type === 'text/plain') {
        reader.readAsText(file)
      } else {
        // For other file types, we'll simulate content extraction
        resolve(`[Document content from ${file.name}]`)
      }
    })
  }


  if (!isOpen) return null

  const isReadOnly = mode === 'view'

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-black dark:bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto transition-colors duration-200">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {mode === 'create' && 'Create Job Listing'}
            {mode === 'edit' && 'Edit Job Listing'}
            {mode === 'view' && 'Job Details'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Job Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                disabled={isReadOnly}
                required
              />
            </div>
            <div>
              <Label htmlFor="department">Department *</Label>
              <Input
                id="department"
                value={formData.department}
                onChange={(e) => handleInputChange('department', e.target.value)}
                disabled={isReadOnly}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                disabled={isReadOnly}
                required
              />
            </div>
            <div>
              <Label htmlFor="type">Job Type *</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => handleInputChange('type', value)}
                disabled={isReadOnly}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={JobType.FULL_TIME}>Full-time</SelectItem>
                  <SelectItem value={JobType.PART_TIME}>Part-time</SelectItem>
                  <SelectItem value={JobType.CONTRACT}>Contract</SelectItem>
                  <SelectItem value={JobType.INTERNSHIP}>Internship</SelectItem>
                  <SelectItem value={JobType.FREELANCE}>Freelance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="status">Status *</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => handleInputChange('status', value)}
                disabled={isReadOnly}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={JobStatus.DRAFT}>Draft</SelectItem>
                  <SelectItem value={JobStatus.ACTIVE}>Active</SelectItem>
                  <SelectItem value={JobStatus.PAUSED}>Paused</SelectItem>
                  <SelectItem value={JobStatus.CLOSED}>Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="experienceLevel">Experience Level</Label>
              <Select
                value={formData.experienceLevel}
                onValueChange={(value) => handleInputChange('experienceLevel', value)}
                disabled={isReadOnly}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ExperienceLevel.ENTRY_LEVEL}>Entry Level</SelectItem>
                  <SelectItem value={ExperienceLevel.MID_LEVEL}>Mid Level</SelectItem>
                  <SelectItem value={ExperienceLevel.SENIOR_LEVEL}>Senior Level</SelectItem>
                  <SelectItem value={ExperienceLevel.EXECUTIVE}>Executive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="applicationDeadline">Application Deadline</Label>
            <Input
              id="applicationDeadline"
              type="date"
              value={formData.applicationDeadline}
              onChange={(e) => handleInputChange('applicationDeadline', e.target.value)}
              disabled={isReadOnly}
            />
          </div>

          {/* Salary Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="minSalary">Min Salary</Label>
              <Input
                id="minSalary"
                type="number"
                value={formData.minSalary}
                onChange={(e) => handleInputChange('minSalary', e.target.value)}
                disabled={isReadOnly}
                placeholder="0"
              />
            </div>
            <div>
              <Label htmlFor="maxSalary">Max Salary</Label>
              <Input
                id="maxSalary"
                type="number"
                value={formData.maxSalary}
                onChange={(e) => handleInputChange('maxSalary', e.target.value)}
                disabled={isReadOnly}
                placeholder="0"
              />
            </div>
            <div>
              <Label htmlFor="currency">Currency</Label>
              <Select
                value={formData.currency}
                onValueChange={(value) => handleInputChange('currency', value)}
                disabled={isReadOnly}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="KES">KES</SelectItem>
                  <SelectItem value="GBP">GBP</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* AI Assistant */}
          {!isReadOnly && (
            <div className="space-y-3">
              <Label>AI Assistant</Label>
              <AIAssistant
                onSubmit={handleChatSubmit}
                onFileAttach={(files) => setAttachedFiles(prev => [...prev, ...files])}
                isGenerating={isGenerating}
                placeholder="Ask anything"
                showModeToggle={mode === 'edit'}
                defaultMode={aiMode}
              />
            </div>
          )}

          {/* Description and Requirements */}
          <div>
            <Label htmlFor="description">Job Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              disabled={isReadOnly}
              rows={4}
              placeholder="Describe the role, responsibilities, and what the candidate will be doing..."
            />
          </div>

          <div>
            <Label htmlFor="requirements">Requirements</Label>
            <Textarea
              id="requirements"
              value={formData.requirements}
              onChange={(e) => handleInputChange('requirements', e.target.value)}
              disabled={isReadOnly}
              rows={3}
              placeholder="List the required skills, experience, and qualifications..."
            />
          </div>

          <div>
            <Label htmlFor="benefits">Benefits</Label>
            <Textarea
              id="benefits"
              value={formData.benefits}
              onChange={(e) => handleInputChange('benefits', e.target.value)}
              disabled={isReadOnly}
              rows={3}
              placeholder="List the benefits and perks offered..."
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
            <div>
              {mode === 'edit' && job && onDelete && (
                <Button
                  type="button"
                  variant="destructive"
                  onClick={handleDelete}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Job
                </Button>
              )}
            </div>
            <div className="flex space-x-3">
              <Button type="button" variant="outline" onClick={onClose}>
                {isReadOnly ? 'Close' : 'Cancel'}
              </Button>
              {!isReadOnly && (
                <Button type="submit">
                  {mode === 'create' ? 'Create Job' : 'Update Job'}
                </Button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
