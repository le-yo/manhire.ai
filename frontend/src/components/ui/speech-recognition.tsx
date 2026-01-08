"use client"

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Mic, MicOff, Volume2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SpeechRecognitionProps {
  onResult: (transcript: string) => void
  onError?: (error: string) => void
  onStart?: () => void
  onEnd?: () => void
  className?: string
  continuous?: boolean
  interimResults?: boolean
  language?: string
  placeholder?: string
}

// Extend Window interface for cross-browser compatibility
declare global {
  interface Window {
    SpeechRecognition: any
    webkitSpeechRecognition: any
  }
}

export function SpeechRecognition({
  onResult,
  onError,
  onStart,
  onEnd,
  className,
  continuous = false,
  interimResults = true,
  language = 'en-US',
  placeholder = 'Click to start speaking...'
}: SpeechRecognitionProps) {
  const [isListening, setIsListening] = useState(false)
  const [isSupported, setIsSupported] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState<string | null>(null)
  const recognitionRef = useRef<any>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Check browser support and initialize
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    
    if (SpeechRecognition) {
      setIsSupported(true)
      recognitionRef.current = new SpeechRecognition()
      
      // Configure recognition
      recognitionRef.current.continuous = continuous
      recognitionRef.current.interimResults = interimResults
      recognitionRef.current.lang = language
      
      // Event handlers
      recognitionRef.current.onstart = () => {
        setIsListening(true)
        setError(null)
        onStart?.()
      }
      
      recognitionRef.current.onresult = (event: any) => {
        let finalTranscript = ''
        let interimTranscript = ''
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += transcript
          } else {
            interimTranscript += transcript
          }
        }
        
        const fullTranscript = finalTranscript || interimTranscript
        setTranscript(fullTranscript)
        
        if (finalTranscript) {
          onResult(finalTranscript)
          if (!continuous) {
            stopListening()
          }
        }
      }
      
      recognitionRef.current.onerror = (event: any) => {
        const errorMessage = getErrorMessage(event.error)
        setError(errorMessage)
        onError?.(errorMessage)
        setIsListening(false)
      }
      
      recognitionRef.current.onend = () => {
        setIsListening(false)
        onEnd?.()
        
        // Auto-restart if continuous and no error
        if (continuous && !error && isListening) {
          startListening()
        }
      }
    } else {
      setIsSupported(false)
      setError('Speech recognition is not supported in this browser')
    }
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [continuous, interimResults, language, onStart, onEnd, onError, onResult])

  const startListening = useCallback(() => {
    if (!isSupported || !recognitionRef.current) {
      const errorMsg = 'Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.'
      setError(errorMsg)
      onError?.(errorMsg)
      return
    }
    
    try {
      setError(null)
      setTranscript('')
      recognitionRef.current.start()
      
      // Set timeout to prevent infinite listening
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      
      timeoutRef.current = setTimeout(() => {
        if (isListening) {
          stopListening()
        }
      }, 30000) // 30 second timeout
      
    } catch (err: any) {
      const errorMsg = `Failed to start speech recognition: ${err.message}`
      setError(errorMsg)
      onError?.(errorMsg)
    }
  }, [isSupported, isListening, onError])

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    setIsListening(false)
  }, [])

  const toggleListening = () => {
    if (isListening) {
      stopListening()
    } else {
      startListening()
    }
  }

  const getErrorMessage = (error: string): string => {
    switch (error) {
      case 'no-speech':
        return 'No speech detected. Please try again.'
      case 'audio-capture':
        return 'Microphone access denied or not available.'
      case 'not-allowed':
        return 'Microphone permission denied. Please allow microphone access.'
      case 'network':
        return 'Network error occurred. Please check your connection.'
      case 'service-not-allowed':
        return 'Speech recognition service not allowed.'
      case 'bad-grammar':
        return 'Grammar error in speech recognition.'
      case 'language-not-supported':
        return `Language ${language} is not supported.`
      default:
        return `Speech recognition error: ${error}`
    }
  }

  // Fallback for unsupported browsers
  if (!isSupported) {
    return (
      <div className={cn("flex items-center space-x-2 p-2 border rounded-md bg-muted", className)}>
        <MicOff className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">
          Speech recognition not supported. Please use Chrome, Edge, or Safari.
        </span>
      </div>
    )
  }

  return (
    <div className={cn("flex flex-col space-y-2", className)}>
      <div className="flex items-center space-x-2">
        <Button
          type="button"
          variant={isListening ? "destructive" : "outline"}
          size="sm"
          onClick={toggleListening}
          disabled={!isSupported}
          className="flex items-center space-x-2"
        >
          {isListening ? (
            <>
              <MicOff className="h-4 w-4" />
              <span>Stop</span>
            </>
          ) : (
            <>
              <Mic className="h-4 w-4" />
              <span>Speak</span>
            </>
          )}
        </Button>
        
        {isListening && (
          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
            <Volume2 className="h-4 w-4 animate-pulse" />
            <span>Listening...</span>
          </div>
        )}
      </div>
      
      {transcript && (
        <div className="p-2 border rounded-md bg-muted/50 text-sm">
          <span className="text-muted-foreground">Transcript: </span>
          <span>{transcript}</span>
        </div>
      )}
      
      {error && (
        <div className="p-2 border border-destructive rounded-md bg-destructive/10 text-sm text-destructive">
          {error}
        </div>
      )}
      
      {!isListening && !transcript && !error && (
        <div className="text-xs text-muted-foreground">
          {placeholder}
        </div>
      )}
    </div>
  )
}

// Hook for easier usage
export function useSpeechRecognition() {
  const [isSupported, setIsSupported] = useState(false)
  
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    setIsSupported(!!SpeechRecognition)
  }, [])
  
  return { isSupported }
}
