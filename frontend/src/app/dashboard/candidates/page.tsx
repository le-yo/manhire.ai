"use client"

import { useState } from "react"
import { PageHeader } from "@/components/layout/page-header"
import { ApplicantsTable } from "@/components/dashboard/applicants-table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, TrendingUp, Clock, CheckCircle, Search } from "lucide-react"

export default function CandidatesPage() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const stats = [
    {
      title: "Total Applicants",
      value: "247",
      change: "+12%",
      icon: Users,
      color: "text-blue-600"
    },
    {
      title: "Shortlisted",
      value: "23",
      change: "+5%",
      icon: CheckCircle,
      color: "text-green-600"
    },
    {
      title: "In Review",
      value: "45",
      change: "+8%",
      icon: Clock,
      color: "text-yellow-600"
    },
    {
      title: "Avg. AI Score",
      value: "78%",
      change: "+3%",
      icon: TrendingUp,
      color: "text-purple-600"
    }
  ]

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <PageHeader 
        title="Candidates" 
        description="Review and manage candidate applications"
        showSearch={true}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search candidates..."
      />
      
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">{stat.change}</span> from last month
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Applicants Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
            <CardDescription>
              Candidates who have submitted their applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ApplicantsTable searchQuery={searchQuery} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
