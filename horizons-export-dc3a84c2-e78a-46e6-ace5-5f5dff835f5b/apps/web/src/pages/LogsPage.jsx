
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { ScrollText, Filter, ChevronLeft, ChevronRight, Activity, Shield, MessageSquare, UserCog } from 'lucide-react';

const LogsPage = () => {
  const [filterType, setFilterType] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data - TODO: Replace with API call
  // API endpoint: GET /api/logs?page=1&limit=10&type=all
  const mockLogs = [
    {
      id: 1,
      timestamp: '2026-05-09 15:42:18',
      user: 'Maya Chen',
      userId: '123456789',
      actionType: 'command',
      action: 'Used /ping command',
      details: 'Response time: 23ms',
      server: 'Gaming Hub',
    },
    {
      id: 2,
      timestamp: '2026-05-09 15:38:45',
      user: 'Raj Patel',
      userId: '234567890',
      actionType: 'moderation',
      action: 'Kicked user',
      details: 'Reason: Spam violation',
      server: 'Tech Community',
    },
    {
      id: 3,
      timestamp: '2026-05-09 15:35:12',
      user: 'Lucia Torres',
      userId: '345678901',
      actionType: 'message',
      action: 'Sent welcome message',
      details: 'Channel: #general',
      server: 'Art Collective',
    },
    {
      id: 4,
      timestamp: '2026-05-09 15:31:28',
      user: 'Kwame Asante',
      userId: '456789012',
      actionType: 'role',
      action: 'Auto-role assigned',
      details: 'Role: Member',
      server: 'Music Lounge',
    },
    {
      id: 5,
      timestamp: '2026-05-09 15:27:54',
      user: 'Anika Bergström',
      userId: '567890123',
      actionType: 'moderation',
      action: 'Banned user',
      details: 'Reason: Repeated violations',
      server: 'Gaming Hub',
    },
    {
      id: 6,
      timestamp: '2026-05-09 15:23:19',
      user: 'Diego Martinez',
      userId: '678901234',
      actionType: 'command',
      action: 'Used /purge command',
      details: 'Deleted 47 messages',
      server: 'Tech Community',
    },
    {
      id: 7,
      timestamp: '2026-05-09 15:18:42',
      user: 'Yuki Tanaka',
      userId: '789012345',
      actionType: 'message',
      action: 'Sent announcement',
      details: 'Channel: #announcements',
      server: 'Art Collective',
    },
    {
      id: 8,
      timestamp: '2026-05-09 15:14:07',
      user: 'Fatima Al-Rashid',
      userId: '890123456',
      actionType: 'role',
      action: 'Role updated',
      details: 'Changed from Member to VIP',
      server: 'Music Lounge',
    },
    {
      id: 9,
      timestamp: '2026-05-09 15:09:33',
      user: 'Lars Nielsen',
      userId: '901234567',
      actionType: 'command',
      action: 'Used /ban command',
      details: 'Target: @spammer123',
      server: 'Gaming Hub',
    },
    {
      id: 10,
      timestamp: '2026-05-09 15:04:58',
      user: 'Priya Sharma',
      userId: '012345678',
      actionType: 'moderation',
      action: 'Removed spam message',
      details: 'Auto-detected spam pattern',
      server: 'Tech Community',
    },
  ];

  const filteredLogs = filterType === 'all' 
    ? mockLogs 
    : mockLogs.filter(log => log.actionType === filterType);

  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentLogs = filteredLogs.slice(startIndex, endIndex);

  const getActionIcon = (type) => {
    switch (type) {
      case 'command':
        return <Activity className="h-4 w-4" />;
      case 'moderation':
        return <Shield className="h-4 w-4" />;
      case 'message':
        return <MessageSquare className="h-4 w-4" />;
      case 'role':
        return <UserCog className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  const getActionBadge = (type) => {
    switch (type) {
      case 'command':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'moderation':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'message':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'role':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <>
      <Helmet>
        <title>Logs - Discord Bot Dashboard</title>
        <meta name="description" content="View bot activity logs and action history" />
      </Helmet>

      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-foreground mb-2">Logs</h1>
          <p className="text-muted-foreground text-lg">
            Track all bot actions and events across your servers
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="glass-card border-primary/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-card-foreground flex items-center gap-2">
                    <Filter className="h-5 w-5 text-primary" />
                    Filter logs
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Filter by action type
                  </CardDescription>
                </div>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-48 bg-input border-border text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All actions</SelectItem>
                    <SelectItem value="command">Commands</SelectItem>
                    <SelectItem value="moderation">Moderation</SelectItem>
                    <SelectItem value="message">Messages</SelectItem>
                    <SelectItem value="role">Roles</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
          </Card>
        </motion.div>

        {/* Logs Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="glass-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-card-foreground flex items-center gap-2">
                <ScrollText className="h-5 w-5 text-primary" />
                Activity log
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Showing {startIndex + 1}-{Math.min(endIndex, filteredLogs.length)} of {filteredLogs.length} entries
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border border-border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-secondary/50 hover:bg-secondary/50">
                      <TableHead className="text-card-foreground">Timestamp</TableHead>
                      <TableHead className="text-card-foreground">User</TableHead>
                      <TableHead className="text-card-foreground">Type</TableHead>
                      <TableHead className="text-card-foreground">Action</TableHead>
                      <TableHead className="text-card-foreground">Details</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {currentLogs.map((log, index) => (
                      <motion.tr
                        key={log.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="border-b border-border hover:bg-secondary/30 transition-colors"
                      >
                        <TableCell className="font-mono text-sm text-muted-foreground">
                          {log.timestamp}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-sm font-medium text-card-foreground">{log.user}</p>
                            <p className="text-xs text-muted-foreground">{log.server}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={`${getActionBadge(log.actionType)} flex items-center gap-1 w-fit`}>
                            {getActionIcon(log.actionType)}
                            <span className="capitalize">{log.actionType}</span>
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-card-foreground">
                          {log.action}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {log.details}
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-6">
                <p className="text-sm text-muted-foreground">
                  Page {currentPage} of {totalPages}
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="border-border text-foreground hover:bg-secondary"
                  >
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="border-border text-foreground hover:bg-secondary"
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  );
};

export default LogsPage;
