
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Send, 
  UserCog, 
  Shield, 
  Terminal, 
  ScrollText,
  LogOut,
  X
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar.jsx';
import { Separator } from '@/components/ui/separator.jsx';

const Sidebar = ({ isMobileMenuOpen, onClose }) => {
  const { user, logout } = useAuth();

  const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/send-message', icon: Send, label: 'Send message' },
    { to: '/auto-role', icon: UserCog, label: 'Auto-role' },
    { to: '/moderation', icon: Shield, label: 'Moderation' },
    { to: '/commands', icon: Terminal, label: 'Commands' },
    { to: '/logs', icon: ScrollText, label: 'Logs' },
  ];

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen w-64 
          bg-sidebar-background border-r border-sidebar-border
          transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Mobile close button */}
          <div className="flex items-center justify-between p-4 lg:hidden">
            <h2 className="text-lg font-semibold text-sidebar-foreground">Menu</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-sidebar-foreground hover:bg-sidebar-accent"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Logo/Brand */}
          <div className="hidden lg:flex items-center gap-3 p-6">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Terminal className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-sidebar-foreground">Bot Panel</h2>
              <p className="text-xs text-sidebar-foreground/60">Management</p>
            </div>
          </div>

          <Separator className="bg-sidebar-border" />

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-primary font-medium border border-sidebar-primary/20'
                      : 'text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon className={`h-5 w-5 ${isActive ? 'text-sidebar-primary' : ''}`} />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <Separator className="bg-sidebar-border" />

          {/* User Profile */}
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-sidebar-accent/50">
              <Avatar className="h-10 w-10 rounded-xl">
                <AvatarImage src={user?.avatar} alt={user?.username} />
                <AvatarFallback className="rounded-xl bg-primary/10 text-primary">
                  {user?.username?.charAt(0).toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  {user?.username || 'User'}
                </p>
                <p className="text-xs text-sidebar-foreground/60 truncate">
                  #{user?.discriminator || '0000'}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full justify-start gap-2 border-destructive/50 text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
