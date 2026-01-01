import { useState } from "react";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAuth } from "@/hooks/use-auth";
import {
  Send,
  Search,
  MoreVertical,
  Phone,
  Video,
  ArrowLeft,
  Check,
  CheckCheck,
} from "lucide-react";

interface Conversation {
  id: string;
  name: string;
  image: string;
  lastMessage: string;
  time: string;
  unread: number;
  isOnline: boolean;
}

interface Message {
  id: string;
  content: string;
  senderId: string;
  timestamp: string;
  isRead: boolean;
}

const conversations: Conversation[] = [
  {
    id: "1",
    name: "Dr. Sarah Chen",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    lastMessage: "Great progress today! Keep practicing those derivatives.",
    time: "2m ago",
    unread: 2,
    isOnline: true,
  },
  {
    id: "2",
    name: "Marie Dubois",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    lastMessage: "See you tomorrow for our French lesson!",
    time: "1h ago",
    unread: 0,
    isOnline: false,
  },
  {
    id: "3",
    name: "James Wilson",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    lastMessage: "I'll send you some physics problems to practice.",
    time: "3h ago",
    unread: 0,
    isOnline: true,
  },
  {
    id: "4",
    name: "Priya Sharma",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    lastMessage: "Your coding skills are improving rapidly!",
    time: "1d ago",
    unread: 0,
    isOnline: false,
  },
];

const messageHistory: Record<string, Message[]> = {
  "1": [
    { id: "m1", content: "Hi Dr. Chen! I had a question about today's homework.", senderId: "student", timestamp: "2:30 PM", isRead: true },
    { id: "m2", content: "Of course! What's giving you trouble?", senderId: "mentor", timestamp: "2:32 PM", isRead: true },
    { id: "m3", content: "I'm stuck on problem 5, the integration by parts one.", senderId: "student", timestamp: "2:33 PM", isRead: true },
    { id: "m4", content: "Ah yes, that's a tricky one. Let me explain the approach...", senderId: "mentor", timestamp: "2:35 PM", isRead: true },
    { id: "m5", content: "Remember: for integration by parts, we use the LIATE rule to choose u. In this case, the logarithm should be your u.", senderId: "mentor", timestamp: "2:36 PM", isRead: true },
    { id: "m6", content: "Oh that makes sense! Let me try it again.", senderId: "student", timestamp: "2:40 PM", isRead: true },
    { id: "m7", content: "Great progress today! Keep practicing those derivatives.", senderId: "mentor", timestamp: "3:00 PM", isRead: false },
    { id: "m8", content: "Also, don't forget we have our session tomorrow at 3 PM!", senderId: "mentor", timestamp: "3:01 PM", isRead: false },
  ],
};

const quickReplies = [
  "Thank you!",
  "I understand now",
  "Can you explain more?",
  "See you tomorrow!",
];

export default function Messages() {
  const { user } = useAuth();
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [showMobileChat, setShowMobileChat] = useState(false);

  const currentMessages = selectedConversation ? messageHistory[selectedConversation.id] || [] : [];

  const filteredConversations = conversations.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    setMessageInput("");
  };

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    setShowMobileChat(true);
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <Header />

      <div className="flex-1 flex overflow-hidden">
        {/* Conversation List */}
        <div
          className={`w-full md:w-80 lg:w-96 border-r flex flex-col ${
            showMobileChat ? "hidden md:flex" : "flex"
          }`}
        >
          {/* Search Header */}
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search conversations..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-conversations"
              />
            </div>
          </div>

          {/* Conversations */}
          <ScrollArea className="flex-1">
            <div className="divide-y">
              {filteredConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  className={`w-full p-4 flex items-start gap-3 text-left hover-elevate transition-colors ${
                    selectedConversation?.id === conversation.id ? "bg-muted" : ""
                  }`}
                  onClick={() => handleSelectConversation(conversation)}
                  data-testid={`conversation-${conversation.id}`}
                >
                  <div className="relative shrink-0">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={conversation.image} />
                      <AvatarFallback>{getInitials(conversation.name)}</AvatarFallback>
                    </Avatar>
                    {conversation.isOnline && (
                      <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-status-online ring-2 ring-background" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-medium truncate">{conversation.name}</h3>
                      <span className="text-xs text-muted-foreground shrink-0">
                        {conversation.time}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {conversation.lastMessage}
                    </p>
                  </div>
                  {conversation.unread > 0 && (
                    <Badge className="shrink-0">{conversation.unread}</Badge>
                  )}
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Chat Area */}
        <div
          className={`flex-1 flex flex-col ${
            !showMobileChat ? "hidden md:flex" : "flex"
          }`}
        >
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  onClick={() => setShowMobileChat(false)}
                  data-testid="button-back-to-list"
                >
                  <ArrowLeft className="h-5 w-5" />
                </Button>
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={selectedConversation.image} />
                    <AvatarFallback>{getInitials(selectedConversation.name)}</AvatarFallback>
                  </Avatar>
                  {selectedConversation.isOnline && (
                    <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-status-online ring-2 ring-background" />
                  )}
                </div>
                <div className="flex-1">
                  <h2 className="font-semibold" data-testid="text-chat-name">
                    {selectedConversation.name}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {selectedConversation.isOnline ? "Online" : "Offline"}
                  </p>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" data-testid="button-video-call">
                    <Video className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" data-testid="button-voice-call">
                    <Phone className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" data-testid="button-more-options">
                    <MoreVertical className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4 max-w-3xl mx-auto">
                  {currentMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.senderId === "student" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg px-4 py-2 ${
                          message.senderId === "student"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                        data-testid={`message-${message.id}`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <div
                          className={`flex items-center gap-1 justify-end mt-1 ${
                            message.senderId === "student"
                              ? "text-primary-foreground/70"
                              : "text-muted-foreground"
                          }`}
                        >
                          <span className="text-xs">{message.timestamp}</span>
                          {message.senderId === "student" && (
                            message.isRead ? (
                              <CheckCheck className="h-3 w-3" />
                            ) : (
                              <Check className="h-3 w-3" />
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Quick Replies */}
              <div className="px-4 py-2 border-t">
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {quickReplies.map((reply) => (
                    <Button
                      key={reply}
                      variant="outline"
                      size="sm"
                      onClick={() => setMessageInput(reply)}
                      className="whitespace-nowrap shrink-0"
                    >
                      {reply}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Message Input */}
              <div className="p-4 border-t">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex gap-2"
                >
                  <Input
                    placeholder="Type a message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    className="flex-1"
                    data-testid="input-message"
                  />
                  <Button type="submit" size="icon" data-testid="button-send">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <p>Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
