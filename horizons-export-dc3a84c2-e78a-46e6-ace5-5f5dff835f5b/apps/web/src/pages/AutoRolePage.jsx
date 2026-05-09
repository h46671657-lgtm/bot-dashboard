
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Switch } from '@/components/ui/switch.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx';
import { UserCog, Save, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

const AutoRolePage = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [selectedRole, setSelectedRole] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Mock data - TODO: Replace with API call to fetch available roles
  // API endpoint: GET /api/roles
  const mockRoles = [
    { id: '1', name: 'Member', color: '#3498db' },
    { id: '2', name: 'Verified', color: '#2ecc71' },
    { id: '3', name: 'Contributor', color: '#9b59b6' },
    { id: '4', name: 'VIP', color: '#f39c12' },
    { id: '5', name: 'Supporter', color: '#e74c3c' },
  ];

  // Mock current settings - TODO: Replace with API call
  // API endpoint: GET /api/settings/auto-role
  const currentSettings = {
    enabled: isEnabled,
    roleId: selectedRole,
    roleName: mockRoles.find(r => r.id === selectedRole)?.name || 'None',
  };

  const handleSave = async () => {
    if (isEnabled && !selectedRole) {
      toast.error('Please select a role');
      return;
    }

    setIsSaving(true);

    // TODO: Replace with actual API call
    // API endpoint: POST /api/settings/auto-role
    // Body: { enabled: isEnabled, roleId: selectedRole }
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      toast.success('Auto-role settings saved');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Auto-role - Discord Bot Dashboard</title>
        <meta name="description" content="Configure automatic role assignment for new members" />
      </Helmet>

      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-foreground mb-2">Auto-role</h1>
          <p className="text-muted-foreground text-lg">
            Automatically assign roles to new members when they join
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Settings Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="text-card-foreground flex items-center gap-2">
                  <UserCog className="h-5 w-5 text-primary" />
                  Auto-role configuration
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Configure which role to assign to new members automatically
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Enable/Disable Toggle */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border">
                  <div className="space-y-1">
                    <Label htmlFor="auto-role-toggle" className="text-base font-medium text-card-foreground">
                      Enable auto-role
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically assign a role when members join
                    </p>
                  </div>
                  <Switch
                    id="auto-role-toggle"
                    checked={isEnabled}
                    onCheckedChange={setIsEnabled}
                    className="data-[state=checked]:bg-primary"
                  />
                </div>

                {/* Role Selection */}
                <div className="space-y-2">
                  <Label htmlFor="role" className="text-card-foreground">Select role</Label>
                  <Select 
                    value={selectedRole} 
                    onValueChange={setSelectedRole}
                    disabled={!isEnabled}
                  >
                    <SelectTrigger id="role" className="bg-input border-border text-foreground">
                      <SelectValue placeholder="Choose a role to assign" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockRoles.map((role) => (
                        <SelectItem key={role.id} value={role.id}>
                          <span className="flex items-center gap-2">
                            <span 
                              className="h-3 w-3 rounded-full" 
                              style={{ backgroundColor: role.color }}
                            />
                            <span>{role.name}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    This role will be assigned to all new members automatically
                  </p>
                </div>

                {/* Info Box */}
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <h4 className="text-sm font-medium text-card-foreground mb-2">How it works</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• When enabled, new members receive the selected role instantly</li>
                    <li>• The bot must have permission to manage roles</li>
                    <li>• The bot's role must be higher than the auto-assigned role</li>
                    <li>• Changes take effect immediately after saving</li>
                  </ul>
                </div>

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
              </CardContent>
            </Card>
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
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  Current settings
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Active auto-role configuration
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 border border-border">
                    <span className="text-sm text-muted-foreground">Status</span>
                    <span className={`text-sm font-medium ${currentSettings.enabled ? 'text-primary' : 'text-muted-foreground'}`}>
                      {currentSettings.enabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 border border-border">
                    <span className="text-sm text-muted-foreground">Assigned role</span>
                    <span className="text-sm font-medium text-card-foreground">
                      {currentSettings.roleName}
                    </span>
                  </div>

                  {currentSettings.enabled && currentSettings.roleId && (
                    <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <p className="font-medium text-card-foreground mb-1">Active</p>
                          <p className="text-muted-foreground">
                            New members will receive the {currentSettings.roleName} role
                          </p>
                        </div>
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

export default AutoRolePage;
