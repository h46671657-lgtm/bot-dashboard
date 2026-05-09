
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { Switch } from '@/components/ui/switch.jsx';
import { Activity, Server, Wifi, Clock, TrendingUp, Users, MessageSquare, Shield } from 'lucide-react';

const DashboardPage = () => {
  const { user } = useAuth();
  const [botStatus, setBotStatus] = useState(true);

  // Mock data - TODO: Replace with API calls
  const stats = {
    serverCount: 47,
    ping: 23,
    uptime: '7d 14h 32m',
    totalUsers: 12847,
    messagesProcessed: 284921,
    commandsExecuted: 8472,
  };

  const recentActivity = [
    { id: 1, type: 'command', user: 'Maya Chen', action: 'Used /ping command', time: '2 minutes ago', server: 'Gaming Hub' },
    { id: 2, type: 'moderation', user: 'Raj Patel', action: 'Kicked user for spam', time: '8 minutes ago', server: 'Tech Community' },
    { id: 3, type: 'message', user: 'Lucia Torres', action: 'Sent welcome message', time: '14 minutes ago', server: 'Art Collective' },
    { id: 4, type: 'role', user: 'Kwame Asante', action: 'Auto-role assigned', time: '23 minutes ago', server: 'Music Lounge' },
    { id: 5, type: 'command', user: 'Anika Bergström', action: 'Used /ban command', time: '31 minutes ago', server: 'Gaming Hub' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      <Helmet>
        <title>Dashboard - Discord Bot Dashboard</title>
        <meta name="description" content="Monitor your Discord bot status, server count, and recent activity" />
      </Helmet>

      <div className="space-y-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Welcome back, {user?.username}
          </h1>
          <p className="text-muted-foreground text-lg">
            Here's what's happening with your bot today
          </p>
        </motion.div>

        {/* Status Panels */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {/* Bot Status */}
          <motion.div variants={itemVariants}>
            <Card className="glass-card glass-card-hover border-primary/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">Bot status</CardTitle>
                <Activity className={`h-5 w-5 ${botStatus ? 'text-primary' : 'text-muted-foreground'}`} />
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-card-foreground">
                      {botStatus ? 'Online' : 'Offline'}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Toggle for demo
                    </p>
                  </div>
                  <Switch
                    checked={botStatus}
                    onCheckedChange={setBotStatus}
                    className="data-[state=checked]:bg-primary"
                  />
                </div>
                {botStatus && (
                  <Badge className="mt-3 bg-primary/10 text-primary border-primary/20">
                    All systems operational
                  </Badge>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Server Count */}
          <motion.div variants={itemVariants}>
            <Card className="glass-card glass-card-hover border-primary/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">Server count</CardTitle>
                <Server className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-card-foreground">{stats.serverCount}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-primary font-medium">+3</span> from last week
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span className="text-xs text-primary font-medium">6.8% growth</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Ping */}
          <motion.div variants={itemVariants}>
            <Card className="glass-card glass-card-hover border-primary/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">Ping</CardTitle>
                <Wifi className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-card-foreground">{stats.ping}ms</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Average latency
                </p>
                <Badge className="mt-3 bg-primary/10 text-primary border-primary/20">
                  Excellent
                </Badge>
              </CardContent>
            </Card>
          </motion.div>

          {/* Uptime */}
          <motion.div variants={itemVariants}>
            <Card className="glass-card glass-card-hover border-primary/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">Uptime</CardTitle>
                <Clock className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-card-foreground">{stats.uptime}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Since last restart
                </p>
                <div className="mt-3 text-xs text-muted-foreground">
                  99.7% this month
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Additional Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <motion.div variants={itemVariants}>
            <Card className="glass-card border-primary/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">Total users</CardTitle>
                <Users className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-card-foreground">{stats.totalUsers.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Across all servers</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="glass-card border-primary/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">Messages processed</CardTitle>
                <MessageSquare className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-card-foreground">{stats.messagesProcessed.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Last 30 days</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="glass-card border-primary/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">Commands executed</CardTitle>
                <Shield className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-card-foreground">{stats.commandsExecuted.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Last 30 days</p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="glass-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-card-foreground">Recent activity</CardTitle>
              <CardDescription className="text-muted-foreground">Latest actions from your bot</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50 border border-border hover:bg-secondary/70 transition-all duration-200"
                  >
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      activity.type === 'command' ? 'bg-primary/10 text-primary' :
                      activity.type === 'moderation' ? 'bg-destructive/10 text-destructive' :
                      activity.type === 'message' ? 'bg-blue-500/10 text-blue-400' :
                      'bg-green-500/10 text-green-400'
                    }`}>
                      {activity.type === 'command' && <Activity className="h-5 w-5" />}
                      {activity.type === 'moderation' && <Shield className="h-5 w-5" />}
                      {activity.type === 'message' && <MessageSquare className="h-5 w-5" />}
                      {activity.type === 'role' && <Users className="h-5 w-5" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-card-foreground">{activity.action}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        by {activity.user} in {activity.server}
                      </p>
                    </div>
                    <div className="text-xs text-muted-foreground flex-shrink-0">
                      {activity.time}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  );
};

export default DashboardPage;
