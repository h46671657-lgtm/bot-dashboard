
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Textarea } from '@/components/ui/textarea.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx';
import { Send, Hash, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

const SendMessagePage = () => {
  const [selectedServer, setSelectedServer] = useState('');
  const [selectedChannel, setSelectedChannel] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  // Mock data - TODO: Replace with API calls to fetch user's servers
  // API endpoint: GET /api/servers
  const mockServers = [
    { id: '1', name: 'Gaming Hub', icon: '🎮' },
    { id: '2', name: 'Tech Community', icon: '💻' },
    { id: '3', name: 'Art Collective', icon: '🎨' },
    { id: '4', name: 'Music Lounge', icon: '🎵' },
  ];

  // Mock channels - TODO: Replace with API call based on selected server
  // API endpoint: GET /api/servers/:serverId/channels
  const mockChannels = {
    '1': [
      { id: 'c1', name: 'general', type: 'text' },
      { id: 'c2', name: 'announcements', type: 'text' },
      { id: 'c3', name: 'gaming-chat', type: 'text' },
    ],
    '2': [
      { id: 'c4', name: 'general', type: 'text' },
      { id: 'c5', name: 'tech-talk', type: 'text' },
      { id: 'c6', name: 'help', type: 'text' },
    ],
    '3': [
      { id: 'c7', name: 'general', type: 'text' },
      { id: 'c8', name: 'showcase', type: 'text' },
      { id: 'c9', name: 'feedback', type: 'text' },
    ],
    '4': [
      { id: 'c10', name: 'general', type: 'text' },
      { id: 'c11', name: 'music-share', type: 'text' },
      { id: 'c12', name: 'requests', type: 'text' },
    ],
  };

  const channels = selectedServer ? mockChannels[selectedServer] || [] : [];

  // Mock message history - TODO: Replace with API call
  // API endpoint: GET /api/messages/history
  const messageHistory = [
    { id: 1, server: 'Gaming Hub', channel: 'general', content: 'Welcome to the server!', timestamp: '2026-05-09 14:23' },
    { id: 2, server: 'Tech Community', channel: 'announcements', content: 'New update available!', timestamp: '2026-05-09 13:45' },
    { id: 3, server: 'Art Collective', channel: 'showcase', content: 'Check out today\'s featured artwork!', timestamp: '2026-05-09 12:18' },
  ];

  const handleServerChange = (value) => {
    setSelectedServer(value);
    setSelectedChannel(''); // Reset channel when server changes
  };

  const handleSendMessage = async () => {
    if (!selectedServer || !selectedChannel || !message.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSending(true);

    // TODO: Replace with actual API call
    // API endpoint: POST /api/messages/send
    // Body: { serverId, channelId, content }
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      toast.success('Message sent successfully');
      setMessage('');
    } catch (error) {
      toast.error('Failed to send message');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Send message - Discord Bot Dashboard</title>
        <meta name="description" content="Send messages to your Discord servers through the bot" />
      </Helmet>

      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-foreground mb-2">Send message</h1>
          <p className="text-muted-foreground text-lg">
            Send messages to any channel in your servers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Message Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="text-card-foreground">Compose message</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Select a server and channel to send your message
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Server Selection */}
                <div className="space-y-2">
                  <Label htmlFor="server" className="text-card-foreground">Server</Label>
                  <Select value={selectedServer} onValueChange={handleServerChange}>
                    <SelectTrigger id="server" className="bg-input border-border text-foreground">
                      <SelectValue placeholder="Select a server" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockServers.map((server) => (
                        <SelectItem key={server.id} value={server.id}>
                          <span className="flex items-center gap-2">
                            <span>{server.icon}</span>
                            <span>{server.name}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Channel Selection */}
                <div className="space-y-2">
                  <Label htmlFor="channel" className="text-card-foreground">Channel</Label>
                  <Select 
                    value={selectedChannel} 
                    onValueChange={setSelectedChannel}
                    disabled={!selectedServer}
                  >
                    <SelectTrigger id="channel" className="bg-input border-border text-foreground">
                      <SelectValue placeholder="Select a channel" />
                    </SelectTrigger>
                    <SelectContent>
                      {channels.map((channel) => (
                        <SelectItem key={channel.id} value={channel.id}>
                          <span className="flex items-center gap-2">
                            <Hash className="h-4 w-4" />
                            <span>{channel.name}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Message Input */}
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-card-foreground">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Type your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={6}
                    className="bg-input border-border text-foreground placeholder:text-muted-foreground resize-none"
                  />
                  <p className="text-xs text-muted-foreground">
                    {message.length} / 2000 characters
                  </p>
                </div>

                {/* Send Button */}
                <Button
                  onClick={handleSendMessage}
                  disabled={isSending || !selectedServer || !selectedChannel || !message.trim()}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 active:scale-[0.98]"
                >
                  {isSending ? (
                    <>
                      <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-solid border-current border-r-transparent" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Send message
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Message History */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="text-card-foreground flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Recent messages
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Your last sent messages
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {messageHistory.map((msg) => (
                    <div
                      key={msg.id}
                      className="p-4 rounded-xl bg-secondary/50 border border-border space-y-2"
                    >
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-medium text-card-foreground">{msg.server}</span>
                        <span>•</span>
                        <Hash className="h-3 w-3" />
                        <span>{msg.channel}</span>
                      </div>
                      <p className="text-sm text-card-foreground">{msg.content}</p>
                      <p className="text-xs text-muted-foreground">{msg.timestamp}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default SendMessagePage;
