"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { 
  Bell, 
  Briefcase,
  MessageSquare,
  Calendar,
  CheckCircle,
  AlertCircle,
  Info,
  Trash2,
  Settings as SettingsIcon
} from "lucide-react"

interface Notification {
  id: string
  type: "job" | "message" | "interview" | "application" | "system"
  title: string
  message: string
  timestamp: string
  read: boolean
  actionUrl?: string
}

export default function NotificationsPage() {
  const [showSettings, setShowSettings] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "interview",
      title: "Interview Scheduled",
      message: "Your interview with Tech Solutions Inc for Senior Developer position is scheduled for Oct 15, 2025 at 10:00 AM",
      timestamp: "2 hours ago",
      read: false,
      actionUrl: "/candidate/interviews-agent"
    },
    {
      id: "2",
      type: "job",
      title: "New Job Match",
      message: "5 new jobs match your profile and preferences. Check them out!",
      timestamp: "5 hours ago",
      read: false,
      actionUrl: "/candidate/dashboard"
    },
    {
      id: "3",
      type: "message",
      title: "New Message",
      message: "Sarah Johnson from Innovation Labs sent you a message",
      timestamp: "1 day ago",
      read: false,
      actionUrl: "/candidate/messages"
    },
    {
      id: "4",
      type: "application",
      title: "Application Status Update",
      message: "Your application for Product Manager at Digital Ventures has been reviewed",
      timestamp: "2 days ago",
      read: true,
      actionUrl: "/candidate/dashboard"
    },
    {
      id: "5",
      type: "system",
      title: "Profile Viewed",
      message: "Your profile was viewed by 3 recruiters this week",
      timestamp: "3 days ago",
      read: true
    }
  ])

  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    jobMatches: true,
    applicationUpdates: true,
    messages: true,
    interviews: true,
    profileViews: false,
    weeklyDigest: true
  })

  const getIcon = (type: string) => {
    switch (type) {
      case "job":
        return <Briefcase className="h-5 w-5 text-blue-600" />
      case "message":
        return <MessageSquare className="h-5 w-5 text-green-600" />
      case "interview":
        return <Calendar className="h-5 w-5 text-purple-600" />
      case "application":
        return <CheckCircle className="h-5 w-5 text-orange-600" />
      case "system":
        return <Info className="h-5 w-5 text-gray-600" />
      default:
        return <Bell className="h-5 w-5 text-gray-600" />
    }
  }

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <div className="h-10 w-10 bg-gradient-to-br from-yellow-600 to-orange-600 rounded-lg flex items-center justify-center relative">
                <Bell className="h-6 w-6 text-white" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Notifications</h1>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Stay updated with your job search activities
            </p>
          </div>
          <div className="flex gap-2">
            {unreadCount > 0 && (
              <Button variant="outline" onClick={markAllAsRead}>
                Mark All as Read
              </Button>
            )}
            <Button 
              variant="outline" 
              onClick={() => setShowSettings(!showSettings)}
            >
              <SettingsIcon className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notifications.length}</div>
            <p className="text-xs text-muted-foreground">All notifications</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unread</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unreadCount}</div>
            <p className="text-xs text-muted-foreground">Needs attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Job Matches</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {notifications.filter(n => n.type === "job").length}
            </div>
            <p className="text-xs text-muted-foreground">New opportunities</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Messages</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {notifications.filter(n => n.type === "message").length}
            </div>
            <p className="text-xs text-muted-foreground">From recruiters</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Notifications List */}
        <div className="lg:col-span-2 space-y-4">
          {notifications.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  No notifications
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  You're all caught up! Check back later for updates.
                </p>
              </CardContent>
            </Card>
          ) : (
            notifications.map((notification) => (
              <Card 
                key={notification.id}
                className={`transition-all hover:shadow-md ${
                  !notification.read ? "border-l-4 border-l-blue-600 bg-blue-50/50 dark:bg-blue-900/10" : ""
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      {getIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                            {notification.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {notification.message}
                          </p>
                        </div>
                        {!notification.read && (
                          <Badge variant="default" className="ml-2">New</Badge>
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-gray-500 dark:text-gray-500">
                          {notification.timestamp}
                        </span>
                        <div className="flex gap-2">
                          {notification.actionUrl && (
                            <Button size="sm" variant="outline">
                              View
                            </Button>
                          )}
                          {!notification.read && (
                            <Button 
                              size="sm" 
                              variant="ghost"
                              onClick={() => markAsRead(notification.id)}
                            >
                              Mark as Read
                            </Button>
                          )}
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => deleteNotification(notification.id)}
                          >
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Settings Panel */}
        <div>
          {showSettings ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <SettingsIcon className="h-5 w-5" />
                  Notification Settings
                </CardTitle>
                <CardDescription>
                  Manage your notification preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-4 text-sm">Delivery Methods</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="email" className="text-sm">Email Notifications</Label>
                      <Switch
                        id="email"
                        checked={settings.emailNotifications}
                        onCheckedChange={(checked) => 
                          setSettings({...settings, emailNotifications: checked})
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="push" className="text-sm">Push Notifications</Label>
                      <Switch
                        id="push"
                        checked={settings.pushNotifications}
                        onCheckedChange={(checked) => 
                          setSettings({...settings, pushNotifications: checked})
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h3 className="font-semibold mb-4 text-sm">Notification Types</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="jobs" className="text-sm">Job Matches</Label>
                      <Switch
                        id="jobs"
                        checked={settings.jobMatches}
                        onCheckedChange={(checked) => 
                          setSettings({...settings, jobMatches: checked})
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="apps" className="text-sm">Application Updates</Label>
                      <Switch
                        id="apps"
                        checked={settings.applicationUpdates}
                        onCheckedChange={(checked) => 
                          setSettings({...settings, applicationUpdates: checked})
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="msgs" className="text-sm">Messages</Label>
                      <Switch
                        id="msgs"
                        checked={settings.messages}
                        onCheckedChange={(checked) => 
                          setSettings({...settings, messages: checked})
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="interviews" className="text-sm">Interviews</Label>
                      <Switch
                        id="interviews"
                        checked={settings.interviews}
                        onCheckedChange={(checked) => 
                          setSettings({...settings, interviews: checked})
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="views" className="text-sm">Profile Views</Label>
                      <Switch
                        id="views"
                        checked={settings.profileViews}
                        onCheckedChange={(checked) => 
                          setSettings({...settings, profileViews: checked})
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="digest" className="text-sm">Weekly Digest</Label>
                      <Switch
                        id="digest"
                        checked={settings.weeklyDigest}
                        onCheckedChange={(checked) => 
                          setSettings({...settings, weeklyDigest: checked})
                        }
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Briefcase className="mr-2 h-4 w-4" />
                  View Job Matches
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Check Messages
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="mr-2 h-4 w-4" />
                  View Interviews
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Track Applications
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
