"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Trash2 } from "lucide-react"

export default function ClearSessionPage() {
  const router = useRouter()
  const [cleared, setCleared] = useState(false)

  const clearAllSessions = () => {
    // Clear localStorage
    localStorage.clear()
    
    // Clear all cookies
    document.cookie.split(";").forEach((c) => {
      document.cookie = c
        .replace(/^ +/, "")
        .replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/")
    })
    
    // Clear sessionStorage
    sessionStorage.clear()
    
    setCleared(true)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Clear Session Data</CardTitle>
          <CardDescription>
            Use this page to clear all authentication data and cookies
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!cleared ? (
            <>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                This will clear:
              </p>
              <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside space-y-1">
                <li>All localStorage data</li>
                <li>All cookies</li>
                <li>All sessionStorage data</li>
              </ul>
              <Button onClick={clearAllSessions} className="w-full" variant="destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All Session Data
              </Button>
            </>
          ) : (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="h-16 w-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Session Cleared!</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  All authentication data has been cleared.
                </p>
              </div>
              <div className="space-y-2">
                <Button onClick={() => router.push("/candidate/register")} className="w-full">
                  Go to Candidate Registration
                </Button>
                <Button onClick={() => router.push("/register")} variant="outline" className="w-full">
                  Go to HR Registration
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
