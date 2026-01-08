"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Calendar, 
  Video, 
  Clock, 
  MapPin,
  Building2,
  Briefcase,
  CheckCircle,
  AlertCircle,
  Play,
  Mic
} from "lucide-react"

interface Interview {
  id: string
  company: string
  position: string
  type: "video" | "phone" | "in-person"
  date: string
  time: string
  location?: string
  status: "upcoming" | "completed" | "cancelled"
  interviewers?: string[]
}

export default function InterviewsAgentPage() {
  const [interviews] = useState<Interview[]>([
    {
      id: "1",
      company: "Tech Solutions Inc",
      position: "Senior Software Engineer",
      type: "video",
      date: "2025-10-15",
      time: "10:00 AM",
      status: "upcoming",
      interviewers: ["John Doe - Engineering Manager", "Jane Smith - Tech Lead"]
    },
    {
      id: "2",
      company: "Innovation Labs",
      position: "Product Manager",
      type: "in-person",
      date: "2025-10-18",
      time: "2:00 PM",
      location: "Nairobi, Kenya - Head Office",
      status: "upcoming",
      interviewers: ["Mike Johnson - VP Product"]
    },
    {
      id: "3",
      company: "Digital Ventures",
      position: "UX Designer",
      type: "phone",
      date: "2025-10-10",
      time: "11:00 AM",
      status: "completed",
      interviewers: ["Sarah Williams - Design Director"]
    }
  ])

  const [selectedInterview, setSelectedInterview] = useState<Interview | null>(null)

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video": return <Video className="h-4 w-4" />
      case "phone": return <Mic className="h-4 w-4" />
      case "in-person": return <MapPin className="h-4 w-4" />
      default: return <Calendar className="h-4 w-4" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "upcoming":
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Upcoming</Badge>
      case "completed":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>
      case "cancelled":
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Cancelled</Badge>
      default:
        return null
    }
  }

  const upcomingInterviews = interviews.filter(i => i.status === "upcoming")
  const pastInterviews = interviews.filter(i => i.status === "completed" || i.status === "cancelled")

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <div className="h-10 w-10 bg-gradient-to-br from-green-600 to-teal-600 rounded-lg flex items-center justify-center">
            <Calendar className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Interviews Agent</h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your interviews and get AI-powered preparation assistance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Interviews</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingInterviews.length}</div>
            <p className="text-xs text-muted-foreground">Scheduled this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pastInterviews.filter(i => i.status === "completed").length}</div>
            <p className="text-xs text-muted-foreground">Total interviews</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">75%</div>
            <p className="text-xs text-muted-foreground">Based on feedback</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interviews List */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming Interviews */}
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Upcoming Interviews</h2>
            <div className="space-y-4">
              {upcomingInterviews.map((interview) => (
                <Card key={interview.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedInterview(interview)}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Building2 className="h-5 w-5 text-gray-500" />
                          <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{interview.company}</h3>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-2">
                          <Briefcase className="h-4 w-4" />
                          <span className="text-sm">{interview.position}</span>
                        </div>
                      </div>
                      {getStatusBadge(interview.status)}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(interview.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Clock className="h-4 w-4" />
                        <span>{interview.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        {getTypeIcon(interview.type)}
                        <span className="capitalize">{interview.type}</span>
                      </div>
                      {interview.location && (
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <MapPin className="h-4 w-4" />
                          <span className="truncate">{interview.location}</span>
                        </div>
                      )}
                    </div>

                    {interview.interviewers && interview.interviewers.length > 0 && (
                      <div className="mt-4 pt-4 border-t">
                        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Interviewers:</p>
                        <div className="space-y-1">
                          {interview.interviewers.map((interviewer, index) => (
                            <p key={index} className="text-sm text-gray-600 dark:text-gray-400">{interviewer}</p>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-4 flex gap-2">
                      <Button size="sm" className="flex-1">
                        <Play className="mr-2 h-4 w-4" />
                        Start Prep
                      </Button>
                      {interview.type === "video" && (
                        <Button size="sm" variant="outline">
                          <Video className="mr-2 h-4 w-4" />
                          Join Call
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Past Interviews */}
          {pastInterviews.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Past Interviews</h2>
              <div className="space-y-4">
                {pastInterviews.map((interview) => (
                  <Card key={interview.id} className="opacity-75">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Building2 className="h-5 w-5 text-gray-500" />
                            <h3 className="font-semibold text-gray-900 dark:text-white">{interview.company}</h3>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
                            <Briefcase className="h-4 w-4" />
                            <span>{interview.position}</span>
                          </div>
                          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                            <span>{new Date(interview.date).toLocaleDateString()}</span>
                            <span>{interview.time}</span>
                          </div>
                        </div>
                        {getStatusBadge(interview.status)}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* AI Prep Assistant */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5" />
                AI Interview Prep
              </CardTitle>
              <CardDescription>
                Get ready for your interviews with AI assistance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full" variant="outline">
                <Video className="mr-2 h-4 w-4" />
                Practice Mock Interview
              </Button>
              <Button className="w-full" variant="outline">
                <Briefcase className="mr-2 h-4 w-4" />
                Company Research
              </Button>
              <Button className="w-full" variant="outline">
                <AlertCircle className="mr-2 h-4 w-4" />
                Common Questions
              </Button>
              <Button className="w-full" variant="outline">
                <CheckCircle className="mr-2 h-4 w-4" />
                Tips & Best Practices
              </Button>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-lg">Quick Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Test your tech 15 minutes before</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Prepare STAR method examples</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Research the company culture</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Have questions ready to ask</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
