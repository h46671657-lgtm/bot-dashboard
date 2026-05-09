
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

const Header = ({ onMenuToggle, isMobileMenuOpen }) => {
  return (
    <header className="glass-card sticky top-0 z-40 border-b border-primary/20">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-foreground hover:bg-primary/10"
            onClick={onMenuToggle}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
          <h1 className="text-xl font-bold neon-text">Discord Bot Dashboard</h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
