"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { 
  Bot, 
  Upload, 
  FileText, 
  Download, 
  Sparkles,
  CheckCircle,
  AlertCircle,
  Loader2
} from "lucide-react"

export default function ResumeAgentPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [analysisResult, setAnalysisResult] = useState<any>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setResumeFile(file)
      setAnalysisResult(null)
    }
  }

  const handleAnalyze = async () => {
    if (!resumeFile) return
    
    setIsAnalyzing(true)
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    setAnalysisResult({
      score: 85,
      strengths: [
        "Strong technical skills section",
        "Clear work experience descriptions",
        "Quantifiable achievements",
        "Professional formatting"
      ],
      improvements: [
        "Add more action verbs in job descriptions",
        "Include relevant certifications",
        "Optimize keywords for ATS systems",
        "Add a professional summary"
      ],
      keywords: ["React", "TypeScript", "Node.js", "AWS", "Agile", "Leadership"],
      atsCompatibility: 90
    })
    
    setIsAnalyzing(false)
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <div className="h-10 w-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Resume Agent</h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          AI-powered resume analysis and optimization to help you land your dream job
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Upload Resume
            </CardTitle>
            <CardDescription>
              Upload your resume for AI-powered analysis and recommendations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="resume">Resume File</Label>
              <Input
                id="resume"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileUpload}
                className="mt-2"
              />
              {resumeFile && (
                <div className="mt-2 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <FileText className="h-4 w-4" />
                  {resumeFile.name}
                </div>
              )}
            </div>

            <Button 
              onClick={handleAnalyze} 
              disabled={!resumeFile || isAnalyzing}
              className="w-full"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Analyze Resume
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Analysis Results */}
        {analysisResult && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Analysis Results</span>
                <Badge variant="default" className="text-lg">
                  Score: {analysisResult.score}/100
                </Badge>
              </CardTitle>
              <CardDescription>
                AI-generated insights and recommendations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  Strengths
                </h3>
                <ul className="space-y-1">
                  {analysisResult.strengths.map((strength: string, index: number) => (
                    <li key={index} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                      <span className="text-green-600 mt-0.5">•</span>
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-orange-600" />
                  Areas for Improvement
                </h3>
                <ul className="space-y-1">
                  {analysisResult.improvements.map((improvement: string, index: number) => (
                    <li key={index} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                      <span className="text-orange-600 mt-0.5">•</span>
                      {improvement}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-sm mb-2">Key Skills Detected</h3>
                <div className="flex flex-wrap gap-2">
                  {analysisResult.keywords.map((keyword: string, index: number) => (
                    <Badge key={index} variant="secondary">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">ATS Compatibility</span>
                  <span className="text-sm font-bold text-blue-600">{analysisResult.atsCompatibility}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${analysisResult.atsCompatibility}%` }}
                  />
                </div>
              </div>

              <Button className="w-full" variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download Optimized Resume
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Features Section */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <Sparkles className="h-8 w-8 text-purple-600 mb-2" />
            <CardTitle className="text-lg">AI-Powered Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Advanced AI algorithms analyze your resume for content, structure, and keyword optimization
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CheckCircle className="h-8 w-8 text-green-600 mb-2" />
            <CardTitle className="text-lg">ATS Optimization</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Ensure your resume passes Applicant Tracking Systems used by most companies
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <FileText className="h-8 w-8 text-blue-600 mb-2" />
            <CardTitle className="text-lg">Instant Feedback</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Get immediate, actionable recommendations to improve your resume's impact
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
