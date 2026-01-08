"use client"

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Mic, MicOff, Volume2, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface EnhancedSpeechRecognitionProps {
  onResult: (transcript: string) => void
  onError?: (error: string) => void
  onStart?: () => void
  onEnd?: () => void
  className?: string
  continuous?: boolean
  interimResults?: boolean
  language?: string
  placeholder?: string
  variant?: 'button' | 'inline'
}

// Extend Window interface for cross-browser compatibility
declare global {
  interface Window {
    SpeechRecognition: any
    webkitSpeechRecognition: any
    MediaRecorder: any
  }
}

export function EnhancedSpeechRecognition({
  onResult,
  onError,
  onStart,
  onEnd,
  className,
  continuous = false,
  interimResults = true,
  language = 'en-US',
  placeholder = 'Click to start speaking...',
  variant = 'button'
}: EnhancedSpeechRecognitionProps) {
  const [isListening, setIsListening] = useState(false)
  const [isSupported, setIsSupported] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isInitializing, setIsInitializing] = useState(false)
  
  const recognitionRef = useRef<any>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const audioChunksRef = useRef<Blob[]>([])

  // Check browser support and initialize
  useEffect(() => {
    const initializeSpeechRecognition = async () => {
      setIsInitializing(true)
      
      // First, try native Web Speech API
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      
      if (SpeechRecognition) {
        setIsSupported(true)
        recognitionRef.current = new SpeechRecognition()
        setupNativeSpeechRecognition()
      } else {
        // Fallback to MediaRecorder + external service for unsupported browsers
        if (typeof window.MediaRecorder !== 'undefined' && navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function') {
          setIsSupported(true)
          await setupMediaRecorderFallback()
        } else {
          setIsSupported(false)
          setError('Speech recognition is not supported in this browser')
        }
      }
      
      setIsInitializing(false)
    }

    initializeSpeechRecognition()

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop()
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [continuous, interimResults, language])

  const setupNativeSpeechRecognition = () => {
    if (!recognitionRef.current) return

    recognitionRef.current.continuous = continuous
    recognitionRef.current.interimResults = interimResults
    recognitionRef.current.lang = language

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

      if (continuous && !error && isListening) {
        startListening()
      }
    }
  }

  const setupMediaRecorderFallback = async () => {
    try {
      // This is a fallback for browsers without Web Speech API
      // In a real implementation, you would integrate with a speech-to-text service
      // like Google Cloud Speech-to-Text, Azure Speech Services, or AWS Transcribe
      console.log('Setting up MediaRecorder fallback for speech recognition')
    } catch (err) {
      console.error('Failed to setup MediaRecorder fallback:', err)
      setIsSupported(false)
    }
  }

  const startListening = useCallback(() => {
    if (!isSupported || isInitializing) {
      const errorMsg = 'Speech recognition is not supported or still initializing'
      setError(errorMsg)
      onError?.(errorMsg)
      return
    }

    try {
      setError(null)
      setTranscript('')

      if (recognitionRef.current) {
        // Native Web Speech API
        recognitionRef.current.start()
      } else if (mediaRecorderRef.current) {
        // MediaRecorder fallback
        startMediaRecorderListening()
      }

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
  }, [isSupported, isListening, onError, isInitializing])

  const startMediaRecorderListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      mediaRecorderRef.current = new MediaRecorder(stream)
      audioChunksRef.current = []

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data)
      }

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' })
        
        // Here you would send the audio to a speech-to-text service
        // For demo purposes, we'll show a placeholder message
        const placeholderTranscript = "Speech recognition via external service would be implemented here"
        setTranscript(placeholderTranscript)
        onResult(placeholderTranscript)
        
        // Clean up stream
        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorderRef.current.start()
      setIsListening(true)
      onStart?.()

    } catch (err: any) {
      const errorMsg = `Microphone access denied: ${err.message}`
      setError(errorMsg)
      onError?.(errorMsg)
    }
  }

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop()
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

  // Browser compatibility info
  const getBrowserInfo = () => {
    const userAgent = navigator.userAgent.toLowerCase()
    if (userAgent.includes('chrome')) return 'Chrome (Full Support)'
    if (userAgent.includes('edge')) return 'Edge (Full Support)'
    if (userAgent.includes('safari')) return 'Safari (Limited Support)'
    if (userAgent.includes('firefox')) return 'Firefox (Fallback Mode)'
    if (userAgent.includes('opera')) return 'Opera (Fallback Mode)'
    return 'Unknown Browser'
  }

  // Inline variant for integration into input fields
  if (variant === 'inline') {
    return (
      <div className={cn("flex items-center", className)}>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={toggleListening}
          disabled={!isSupported || isInitializing}
          className={cn(
            "h-8 w-8 p-0 rounded-full",
            isListening && "text-red-500 bg-red-50 dark:bg-red-950"
          )}
          title={isListening ? 'Stop listening' : 'Start voice input'}
        >
          {isInitializing ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : isListening ? (
            <MicOff className="h-4 w-4" />
          ) : (
            <Mic className="h-4 w-4" />
          )}
        </Button>
        
        {isListening && (
          <div className="flex items-center ml-2 text-xs text-red-500">
            <Volume2 className="h-3 w-3 animate-pulse mr-1" />
            <span>Listening...</span>
          </div>
        )}
      </div>
    )
  }

  // Fallback for completely unsupported browsers
  if (!isSupported && !isInitializing) {
    return (
      <div className={cn("flex items-center space-x-2 p-3 border rounded-lg bg-muted", className)}>
        <MicOff className="h-4 w-4 text-muted-foreground" />
        <div className="flex-1">
          <p className="text-sm text-muted-foreground">
            Speech recognition not supported in {getBrowserInfo()}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Try Chrome, Edge, or Safari for full support
          </p>
        </div>
      </div>
    )
  }

  // Full component variant
  return (
    <div className={cn("flex flex-col space-y-2", className)}>
      <div className="flex items-center space-x-2">
        <Button
          type="button"
          variant={isListening ? "destructive" : "outline"}
          size="sm"
          onClick={toggleListening}
          disabled={!isSupported || isInitializing}
          className="flex items-center space-x-2"
        >
          {isInitializing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Initializing...</span>
            </>
          ) : isListening ? (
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
        
        <div className="text-xs text-muted-foreground">
          {getBrowserInfo()}
        </div>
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
      
      {!isListening && !transcript && !error && !isInitializing && (
        <div className="text-xs text-muted-foreground">
          {placeholder}
        </div>
      )}
    </div>
  )
}

// Hook for easier usage
export function useEnhancedSpeechRecognition() {
  const [isSupported, setIsSupported] = useState(false)
  const [browserInfo, setBrowserInfo] = useState('')
  
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const hasMediaRecorder = window.MediaRecorder && navigator.mediaDevices
    
    setIsSupported(!!(SpeechRecognition || hasMediaRecorder))
    
    const userAgent = navigator.userAgent.toLowerCase()
    if (userAgent.includes('chrome')) setBrowserInfo('Chrome')
    else if (userAgent.includes('edge')) setBrowserInfo('Edge')
    else if (userAgent.includes('safari')) setBrowserInfo('Safari')
    else if (userAgent.includes('firefox')) setBrowserInfo('Firefox')
    else if (userAgent.includes('opera')) setBrowserInfo('Opera')
    else setBrowserInfo('Unknown')
  }, [])
  
  return { isSupported, browserInfo }
}
