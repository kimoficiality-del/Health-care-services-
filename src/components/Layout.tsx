import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useFirebase } from './FirebaseProvider';
import { Button } from '@/components/ui/button';
import { 
  Heart, 
  MessageCircle, 
  Menu, 
  X, 
  User, 
  Settings, 
  LogOut, 
  Bell,
  Stethoscope,
  BookOpen,
  Users,
  ShieldAlert
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion, AnimatePresence } from 'motion/react';
import ChatBot from './ChatBot';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, profile } = useFirebase();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: Heart },
    { name: 'Education', path: '/about', icon: BookOpen },
    { name: 'Stories', path: '/stories', icon: User },
    { name: 'Community', path: '/community', icon: Users },
    { name: 'Health Blog', path: '/blog', icon: Stethoscope },
    { name: 'Emergency', path: '/emergency', icon: ShieldAlert },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Navigation */}
      <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-brand-purple flex items-center justify-center text-white shadow-lg shadow-purple-200 group-hover:scale-105 transition-transform">
              <Heart className="w-6 h-6 fill-current" />
            </div>
            <span className="font-display text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-purple to-brand-blue">
              WarriorHub
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.path}
                variant={location.pathname === item.path ? 'secondary' : 'ghost'}
                asChild
                className="rounded-full"
              >
                <Link to={item.path}>
                  <item.icon className="w-4 h-4 mr-2" />
                  {item.name}
                </Link>
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Button variant="ghost" size="icon" className="rounded-full relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-brand-red rounded-full ring-2 ring-white"></span>
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar>
                        <AvatarImage src={profile?.avatarUrl} />
                        <AvatarFallback>{user.displayName?.charAt(0) || 'W'}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{profile?.displayName}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/dashboard">
                        <Settings className="mr-2 h-4 w-4" />
                        <span>My Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => {}}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <Button asChild className="rounded-full bg-brand-purple hover:bg-purple-700">
                <Link to="/auth">Sign In</Link>
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-full"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  variant={location.pathname === item.path ? 'secondary' : 'ghost'}
                  asChild
                  className="justify-start w-full"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Link to={item.path}>
                    <item.icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </Link>
                </Button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-purple flex items-center justify-center text-white">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <span className="font-display text-white text-lg font-bold">
                WarriorHub
              </span>
            </div>
            <p className="text-sm">
              Empowering the sickle cell community through technology, education, and support.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/about" className="hover:text-white transition-colors">Education Center</Link></li>
              <li><Link to="/emergency" className="hover:text-white transition-colors">Emergency Care</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Health Tips</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Community</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/stories" className="hover:text-white transition-colors">Warrior Stories</Link></li>
              <li><Link to="/community" className="hover:text-white transition-colors">Support Groups</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Volunteer</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Connect</h4>
            <p className="text-sm mb-4">Subscribe to our newsletter for updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-slate-800 border-none rounded-lg px-3 py-2 text-sm w-full focus:ring-2 focus:ring-brand-purple outline-none" 
              />
              <Button size="sm" className="bg-brand-purple hover:bg-purple-700">Join</Button>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 pt-12 mt-12 border-t border-slate-800 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Sickle Cell Warrior Hub. All rights reserved. Built with hope.</p>
        </div>
      </footer>

      {/* Floating Assistant */}
      <ChatBot />
    </div>
  );
};

export default Layout;
