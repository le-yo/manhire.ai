"use client"

import React, { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { EnhancedSpeechRecognition } from '@/components/ui/enhanced-speech-recognition'
import { Plus, Paperclip, Send, Wand2, X, FileText, Image as ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AIAssistantProps {
  onSubmit: (message: string, files: File[], mode: 'replace' | 'enhance') => void
  onFileAttach?: (files: File[]) => void
  isGenerating?: boolean
  placeholder?: string
  className?: string
  showModeToggle?: boolean
  defaultMode?: 'replace' | 'enhance'
}

export function AIAssistant({
  onSubmit,
  onFileAttach,
  isGenerating = false,
  placeholder = "Ask anything",
  className,
  showModeToggle = true,
  defaultMode = 'replace'
}: AIAssistantProps) {
  const [message, setMessage] = useState('')
  const [attachedFiles, setAttachedFiles] = useState<File[]>([])
  const [aiMode, setAiMode] = useState<'replace' | 'enhance'>(defaultMode)
  const [isDragOver, setIsDragOver] = useState(false)
  
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }, [message])

  const handleSubmit = () => {
    if ((!message.trim() && attachedFiles.length === 0) || isGenerating) return
    
    onSubmit(message, attachedFiles, aiMode)
    setMessage('')
    setAttachedFiles([])
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handleSpeechResult = (transcript: string) => {
    setMessage(prev => prev + (prev ? ' ' : '') + transcript)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setAttachedFiles(prev => [...prev, ...files])
    onFileAttach?.(files)
    
    // Reset input
    if (e.target) {
      e.target.value = ''
    }
  }

  const removeFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const files = Array.from(e.dataTransfer.files)
    setAttachedFiles(prev => [...prev, ...files])
    onFileAttach?.(files)
  }

  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) {
      return <ImageIcon className="h-4 w-4" />
    }
    return <FileText className="h-4 w-4" />
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className={cn("w-full", className)}>
      {/* Mode Toggle */}
      {showModeToggle && (
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Wand2 className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">AI Mode:</span>
            <div className="flex rounded-lg border p-1">
              <button
                type="button"
                onClick={() => setAiMode('replace')}
                className={cn(
                  "px-3 py-1 text-xs rounded-md transition-colors",
                  aiMode === 'replace'
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Replace
              </button>
              <button
                type="button"
                onClick={() => setAiMode('enhance')}
                className={cn(
                  "px-3 py-1 text-xs rounded-md transition-colors",
                  aiMode === 'enhance'
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Enhance
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Attached Files */}
      {attachedFiles.length > 0 && (
        <div className="mb-3 space-y-2">
          {attachedFiles.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-2 bg-muted rounded-lg"
            >
              <div className="flex items-center space-x-2">
                {getFileIcon(file)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatFileSize(file.size)}
                  </p>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeFile(index)}
                className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Main Input Area */}
      <div
        className={cn(
          "relative border rounded-lg bg-background transition-colors",
          isDragOver && "border-primary bg-primary/5",
          "focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {/* Input Row */}
        <div className="flex items-end p-3 space-x-2">
          {/* Add Button */}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            className="h-8 w-8 p-0 rounded-full flex-shrink-0"
            title="Add photos & files"
          >
            <Plus className="h-4 w-4" />
          </Button>

          {/* Text Input */}
          <div className="flex-1 min-w-0">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className="w-full resize-none border-0 bg-transparent p-0 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-0 min-h-[20px] max-h-32"
              rows={1}
              disabled={isGenerating}
            />
          </div>

          {/* Voice Input */}
          <div className="flex-shrink-0">
            <EnhancedSpeechRecognition
              onResult={handleSpeechResult}
              onError={(error) => console.error('Speech recognition error:', error)}
              variant="inline"
              continuous={false}
              interimResults={false}
              language="en-US"
            />
          </div>

          {/* Send Button */}
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={isGenerating || (!message.trim() && attachedFiles.length === 0)}
            className="h-8 w-8 p-0 rounded-full flex-shrink-0"
            title="Send message"
          >
            {isGenerating ? (
              <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* Drag Overlay */}
        {isDragOver && (
          <div className="absolute inset-0 bg-primary/10 border-2 border-dashed border-primary rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Paperclip className="h-8 w-8 mx-auto mb-2 text-primary" />
              <p className="text-sm font-medium text-primary">Drop files here</p>
            </div>
          </div>
        )}
      </div>

      {/* Helper Text */}
      <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex flex-col space-y-1">
          <span>📄 Upload PDF/Word document or type to auto-populate job content</span>
          {showModeToggle && (
            <span>
              <strong>Replace:</strong> Overwrites existing • <strong>Enhance:</strong> Adds to existing
            </span>
          )}
        </div>
        
        {isGenerating && (
          <div className="flex items-center space-x-1 text-blue-600 dark:text-blue-400">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            <span>Processing...</span>
          </div>
        )}
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleFileSelect}
        className="hidden"
        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      />
    </div>
  )
}
