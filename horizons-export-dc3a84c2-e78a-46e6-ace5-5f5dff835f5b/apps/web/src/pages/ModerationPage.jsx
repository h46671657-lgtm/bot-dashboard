
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Switch } from '@/components/ui/switch.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Shield, Save, AlertTriangle, Link2Off, MessageSquare as MessageSquareOff } from 'lucide-react';
import { toast } from 'sonner';

const ModerationPage = () => {
  const [antiSpam, setAntiSpam] = useState(true);
  const [antiLink, setAntiLink] = useState(false);
  const [badWordFilter, setBadWordFilter] = useState(true);
  const [customWords, setCustomWords] = useState('spam, scam, phishing');
  const [isSaving, setIsSaving] = useState(false);

  // Mock current settings - TODO: Replace with API call
  // API endpoint: GET /api/settings/moderation
  const currentSettings = {
    antiSpam,
    antiLink,
    badWordFilter,
    customWords: customWords.split(',').map(w => w.trim()).filter(Boolean),
  };

  const handleSave = async () => {
    setIsSaving(true);

    // TODO: Replace with actual API call
    // API endpoint: POST /api/settings/moderation
    // Body: { antiSpam, antiLink, badWordFilter, customWords: customWords.split(',').map(w => w.trim()) }
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      toast.success('Moderation settings saved');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Moderation - Discord Bot Dashboard</title>
        <meta name="description" content="Configure moderation settings for your Discord server" />
      </Helmet>

      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-foreground mb-2">Moderation</h1>
          <p className="text-muted-foreground text-lg">
            Configure automated moderation features to keep your server safe
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Settings Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Anti-Spam */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="text-card-foreground flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-primary" />
                  Anti-spam protection
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Automatically detect and prevent spam messages
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border">
                  <div className="space-y-1">
                    <Label htmlFor="anti-spam" className="text-base font-medium text-card-foreground">
                      Enable anti-spam
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Detect repeated messages and excessive mentions
                    </p>
                  </div>
                  <Switch
                    id="anti-spam"
                    checked={antiSpam}
                    onCheckedChange={setAntiSpam}
                    className="data-[state=checked]:bg-primary"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Anti-Link */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="text-card-foreground flex items-center gap-2">
                  <Link2Off className="h-5 w-5 text-primary" />
                  Anti-link protection
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Block unauthorized links and invites
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border">
                  <div className="space-y-1">
                    <Label htmlFor="anti-link" className="text-base font-medium text-card-foreground">
                      Enable anti-link
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically remove Discord invites and suspicious links
                    </p>
                  </div>
                  <Switch
                    id="anti-link"
                    checked={antiLink}
                    onCheckedChange={setAntiLink}
                    className="data-[state=checked]:bg-primary"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Bad Word Filter */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="text-card-foreground flex items-center gap-2">
                  <MessageSquareOff className="h-5 w-5 text-primary" />
                  Bad word filter
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Filter inappropriate language and custom banned words
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border">
                  <div className="space-y-1">
                    <Label htmlFor="bad-word-filter" className="text-base font-medium text-card-foreground">
                      Enable bad word filter
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically detect and remove inappropriate content
                    </p>
                  </div>
                  <Switch
                    id="bad-word-filter"
                    checked={badWordFilter}
                    onCheckedChange={setBadWordFilter}
                    className="data-[state=checked]:bg-primary"
                  />
                </div>

                {badWordFilter && (
                  <div className="space-y-2">
                    <Label htmlFor="custom-words" className="text-card-foreground">
                      Custom banned words
                    </Label>
                    <Input
                      id="custom-words"
                      placeholder="word1, word2, word3"
                      value={customWords}
                      onChange={(e) => setCustomWords(e.target.value)}
                      className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                    />
                    <p className="text-xs text-muted-foreground">
                      Separate words with commas. These will be added to the default filter list.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Save Button */}
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 active:scale-[0.98]"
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
          </motion.div>

          {/* Current Settings Display */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="text-card-foreground flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Active protections
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Current moderation status
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 border border-border">
                    <span className="text-sm text-muted-foreground">Anti-spam</span>
                    <span className={`text-sm font-medium ${currentSettings.antiSpam ? 'text-primary' : 'text-muted-foreground'}`}>
                      {currentSettings.antiSpam ? 'Active' : 'Inactive'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 border border-border">
                    <span className="text-sm text-muted-foreground">Anti-link</span>
                    <span className={`text-sm font-medium ${currentSettings.antiLink ? 'text-primary' : 'text-muted-foreground'}`}>
                      {currentSettings.antiLink ? 'Active' : 'Inactive'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 border border-border">
                    <span className="text-sm text-muted-foreground">Bad word filter</span>
                    <span className={`text-sm font-medium ${currentSettings.badWordFilter ? 'text-primary' : 'text-muted-foreground'}`}>
                      {currentSettings.badWordFilter ? 'Active' : 'Inactive'}
                    </span>
                  </div>

                  {currentSettings.badWordFilter && currentSettings.customWords.length > 0 && (
                    <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                      <p className="text-sm font-medium text-card-foreground mb-2">Custom words</p>
                      <div className="flex flex-wrap gap-2">
                        {currentSettings.customWords.map((word, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 text-xs rounded-lg bg-primary/10 text-primary border border-primary/20"
                          >
                            {word}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ModerationPage;
