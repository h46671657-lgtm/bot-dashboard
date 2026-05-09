
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Switch } from '@/components/ui/switch.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { Terminal, Save, Zap, UserX, Ban, Trash2, Smile, Music } from 'lucide-react';
import { toast } from 'sonner';

const CommandsPage = () => {
  // Mock data - TODO: Replace with API call
  // API endpoint: GET /api/commands
  const [commands, setCommands] = useState([
    {
      id: 'ping',
      name: 'ping',
      description: 'Check bot latency and response time',
      usage: '/ping',
      category: 'Utility',
      enabled: true,
      icon: Zap,
    },
    {
      id: 'kick',
      name: 'kick',
      description: 'Kick a member from the server',
      usage: '/kick @user [reason]',
      category: 'Moderation',
      enabled: true,
      icon: UserX,
    },
    {
      id: 'ban',
      name: 'ban',
      description: 'Ban a member from the server',
      usage: '/ban @user [reason]',
      category: 'Moderation',
      enabled: true,
      icon: Ban,
    },
    {
      id: 'purge',
      name: 'purge',
      description: 'Delete multiple messages at once',
      usage: '/purge [amount]',
      category: 'Moderation',
      enabled: false,
      icon: Trash2,
    },
    {
      id: 'welcome',
      name: 'welcome',
      description: 'Send a welcome message to new members',
      usage: '/welcome @user',
      category: 'Utility',
      enabled: true,
      icon: Smile,
    },
    {
      id: 'music',
      name: 'music',
      description: 'Play music in voice channels',
      usage: '/music play [song]',
      category: 'Entertainment',
      enabled: false,
      icon: Music,
    },
  ]);

  const [isSaving, setIsSaving] = useState(false);

  const toggleCommand = (commandId) => {
    setCommands(commands.map(cmd => 
      cmd.id === commandId ? { ...cmd, enabled: !cmd.enabled } : cmd
    ));
  };

  const handleSave = async () => {
    setIsSaving(true);

    // TODO: Replace with actual API call
    // API endpoint: POST /api/commands/update
    // Body: { commands: commands.map(cmd => ({ id: cmd.id, enabled: cmd.enabled })) }
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      toast.success('Command settings saved');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Moderation':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'Utility':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'Entertainment':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const categories = [...new Set(commands.map(cmd => cmd.category))];

  return (
    <>
      <Helmet>
        <title>Commands - Discord Bot Dashboard</title>
        <meta name="description" content="Manage and configure bot commands" />
      </Helmet>

      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-foreground mb-2">Commands</h1>
          <p className="text-muted-foreground text-lg">
            Enable or disable bot commands for your server
          </p>
        </motion.div>

        {/* Command Grid */}
        <div className="space-y-8">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <h2 className="text-2xl font-semibold text-foreground mb-4">{category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {commands
                  .filter(cmd => cmd.category === category)
                  .map((command, index) => (
                    <motion.div
                      key={command.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: categoryIndex * 0.1 + index * 0.05 }}
                    >
                      <Card className="glass-card glass-card-hover border-primary/20">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                                command.enabled ? 'bg-primary/10' : 'bg-muted'
                              }`}>
                                <command.icon className={`h-5 w-5 ${
                                  command.enabled ? 'text-primary' : 'text-muted-foreground'
                                }`} />
                              </div>
                              <div>
                                <CardTitle className="text-card-foreground">/{command.name}</CardTitle>
                                <Badge className={`mt-1 ${getCategoryColor(command.category)}`}>
                                  {command.category}
                                </Badge>
                              </div>
                            </div>
                            <Switch
                              checked={command.enabled}
                              onCheckedChange={() => toggleCommand(command.id)}
                              className="data-[state=checked]:bg-primary"
                            />
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-sm text-muted-foreground">
                            {command.description}
                          </p>
                          <div className="p-3 rounded-xl bg-secondary/50 border border-border">
                            <p className="text-xs text-muted-foreground mb-1">Usage</p>
                            <code className="text-sm text-primary font-mono">
                              {command.usage}
                            </code>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Save Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="glass-card border-primary/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-1">
                    Save your changes
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {commands.filter(cmd => cmd.enabled).length} of {commands.length} commands enabled
                  </p>
                </div>
                <Button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 active:scale-[0.98]"
                >
                  {isSaving ? (
                    <>
                      <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-solid border-current border-r-transparent" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save settings
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  );
};

export default CommandsPage;
