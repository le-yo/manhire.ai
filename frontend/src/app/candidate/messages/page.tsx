"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { 
  MessageSquare, 
  Send,
  Search,
  Building2,
  Clock,
  CheckCheck
} from "lucide-react"

interface Message {
  id: string
  sender: string
  company: string
  subject: string
  preview: string
  timestamp: string
  unread: boolean
  avatar: string
}

interface ChatMessage {
  id: string
  sender: "user" | "other"
  content: string
  timestamp: string
}

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<Message | null>(null)
  const [messageText, setMessageText] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const conversations: Message[] = [
    {
      id: "1",
      sender: "Sarah Johnson",
      company: "Tech Solutions Inc",
      subject: "Interview Invitation - Senior Developer",
      preview: "Hi! We'd love to schedule an interview with you for the Senior Developer position...",
      timestamp: "2 hours ago",
      unread: true,
      avatar: "SJ"
    },
    {
      id: "2",
      sender: "Mike Chen",
      company: "Innovation Labs",
      subject: "Application Status Update",
      preview: "Thank you for your application. We're currently reviewing candidates and...",
      timestamp: "1 day ago",
      unread: true,
      avatar: "MC"
    },
    {
      id: "3",
      sender: "Emma Williams",
      company: "Digital Ventures",
      subject: "Follow-up on Interview",
      preview: "It was great speaking with you yesterday. I wanted to follow up on...",
      timestamp: "3 days ago",
      unread: false,
      avatar: "EW"
    },
    {
      id: "4",
      sender: "John Doe",
      company: "StartUp Hub",
      subject: "Job Opportunity",
      preview: "We came across your profile and think you'd be a great fit for our team...",
      timestamp: "1 week ago",
      unread: false,
      avatar: "JD"
    }
  ]

  const chatMessages: ChatMessage[] = selectedConversation ? [
    {
      id: "1",
      sender: "other",
      content: "Hi! We'd love to schedule an interview with you for the Senior Developer position. Are you available next week?",
      timestamp: "10:30 AM"
    },
    {
      id: "2",
      sender: "user",
      content: "Hello! Thank you for reaching out. Yes, I'm available next week. What days work best for you?",
      timestamp: "10:45 AM"
    },
    {
      id: "3",
      sender: "other",
      content: "Great! How about Tuesday at 2 PM or Wednesday at 10 AM?",
      timestamp: "11:00 AM"
    },
    {
      id: "4",
      sender: "user",
      content: "Tuesday at 2 PM works perfectly for me. Should I prepare anything specific?",
      timestamp: "11:15 AM"
    }
  ] : []

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // Handle sending message
      setMessageText("")
    }
  }

  const filteredConversations = conversations.filter(conv =>
    conv.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.subject.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const unreadCount = conversations.filter(c => c.unread).length

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Messages</h1>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Communicate with employers and recruiters
            </p>
          </div>
          {unreadCount > 0 && (
            <Badge variant="destructive" className="h-6">
              {unreadCount} unread
            </Badge>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-250px)]">
        {/* Conversations List */}
        <Card className="lg:col-span-1 overflow-hidden">
          <CardContent className="p-0 h-full flex flex-col">
            {/* Search */}
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search conversations..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Conversations */}
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation)}
                  className={`p-4 border-b cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-gray-800 ${
                    selectedConversation?.id === conversation.id
                      ? "bg-blue-50 dark:bg-blue-900/20 border-l-4 border-l-blue-600"
                      : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-blue-600 text-white">
                        {conversation.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium truncate ${conversation.unread ? "text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-400"}`}>
                            {conversation.sender}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-500 flex items-center gap-1">
                            <Building2 className="h-3 w-3" />
                            {conversation.company}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <p className="text-xs text-gray-500 dark:text-gray-500 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {conversation.timestamp}
                          </p>
                          {conversation.unread && (
                            <div className="h-2 w-2 bg-blue-600 rounded-full" />
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 font-medium mb-1 truncate">
                        {conversation.subject}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 truncate">
                        {conversation.preview}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="lg:col-span-2 overflow-hidden">
          <CardContent className="p-0 h-full flex flex-col">
            {selectedConversation ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b bg-gray-50 dark:bg-gray-800">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-blue-600 text-white">
                        {selectedConversation.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {selectedConversation.sender}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                        <Building2 className="h-3 w-3" />
                        {selectedConversation.company}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {chatMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-lg p-3 ${
                          message.sender === "user"
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <div className={`flex items-center gap-1 mt-1 text-xs ${
                          message.sender === "user" ? "text-blue-100" : "text-gray-500 dark:text-gray-400"
                        }`}>
                          <span>{message.timestamp}</span>
                          {message.sender === "user" && (
                            <CheckCheck className="h-3 w-3" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t bg-gray-50 dark:bg-gray-800">
                  <div className="flex items-center gap-2">
                    <Input
                      placeholder="Type your message..."
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                      className="flex-1"
                    />
                    <Button onClick={handleSendMessage} disabled={!messageText.trim()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-500 dark:text-gray-400">
                <div className="text-center">
                  <MessageSquare className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">Select a conversation</p>
                  <p className="text-sm">Choose a conversation from the list to start messaging</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
