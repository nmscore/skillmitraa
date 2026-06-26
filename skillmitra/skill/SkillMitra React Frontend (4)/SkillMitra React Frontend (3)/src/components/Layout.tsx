import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Home, Briefcase, FileText, User, LogOut, LogIn, LayoutDashboard, MessageSquare, Calendar, CreditCard, Bell, Star, Settings, HelpCircle, Sparkles, UserPlus } from 'lucide-react';
import { isAuthenticated, logout, getUserName } from '../utils/auth';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isAuth = isAuthenticated();
  const userName = getUserName();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const allNavItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, protected: true },
    { path: '/offers', label: 'Offers', icon: Briefcase },
    { path: '/requests', label: 'Requests', icon: FileText },
    { path: '/matching', label: 'Matching', icon: Sparkles, protected: true },
    { path: '/messages', label: 'Messages', icon: MessageSquare, protected: true },
    { path: '/booking', label: 'Bookings', icon: Calendar, protected: true },
    { path: '/payment', label: 'Payments', icon: CreditCard, protected: true },
    { path: '/profile', label: 'Profile', icon: User, protected: true },
  ];

  const guestMenuItems = [
    { path: '/offers', label: 'Browse Offers', icon: Briefcase, protected: false },
    { path: '/requests', label: 'View Requests', icon: FileText, protected: false },
    { path: '/about', label: 'About Us', icon: HelpCircle, protected: false },
  ];

  return (
    <div className="min-h-screen flex flex-col relative" style={{ background: 'linear-gradient(to bottom right, #f8fafc, #eff6ff, #f0fdfa)' }}>
      {/* Professional Design */}
      <header className="border-b-4 border-orange-500 sticky top-0 z-50 shadow-xl" style={{ background: 'linear-gradient(to right, #1d4ed8, #2563eb, #0d9488)' }}>
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="text-4xl font-black text-white hover:scale-110 transition-transform whitespace-nowrap drop-shadow-2xl flex items-center gap-2">
              <span className="text-5xl">✨</span>
              <span>SkillMitra</span>
              <span className="text-5xl">✨</span>
            </Link>
            <div className="hidden xl:flex items-center gap-1 flex-1 justify-center overflow-x-auto">
              {(isAuth ? allNavItems : guestMenuItems).map((item) => {
                if (item.protected && !isAuth) return null;
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path}>
                    <Button variant="ghost" size="sm" className={`gap-2 transition-all whitespace-nowrap font-bold ${isActive ? 'bg-yellow-400 text-purple-900 hover:bg-yellow-300 shadow-xl scale-110' : 'text-white hover:bg-white/20 hover:scale-105'}`}>
                      <Icon className="h-5 w-5 flex-shrink-0" />
                      <span className="text-sm">{item.label}</span>
                    </Button>
                  </Link>
                );
              })}
            </div>
            <div className="flex items-center gap-2">
              {isAuth ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="gap-2 text-white hover:bg-white/20 border-2 border-yellow-400 hover:border-yellow-300">
                      <div className="size-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-purple-900 font-bold text-lg shadow-2xl ring-4 ring-white/50">
                        {userName?.charAt(0).toUpperCase() || 'U'}
                      </div>
                      <span className="hidden sm:inline text-sm font-bold">{userName}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-300">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate('/profile')}>
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/messages')}>
                      <Bell className="mr-2 h-4 w-4" />
                      Notifications
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/messages')}>
                      <Star className="mr-2 h-4 w-4" />
                      Reviews
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/profile')}>
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/profile')}>
                      <HelpCircle className="mr-2 h-4 w-4" />
                      Help & Support
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600 dark:text-red-400">
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="flex gap-2">
                  <Link to="/login">
                    <Button variant="outline" size="sm" className="gap-2 border-4 border-yellow-400 bg-white text-purple-700 hover:bg-yellow-400 hover:text-purple-900 font-bold shadow-xl hover:shadow-2xl hover:scale-110 transition-all">
                      <LogIn className="h-5 w-5" />
                      <span className="text-base">Sign In</span>
                    </Button>
                  </Link>
                  <Link to="/signup">
                    <Button size="sm" className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 hover:from-yellow-300 hover:via-orange-300 hover:to-pink-400 text-purple-900 gap-2 shadow-2xl hover:shadow-yellow-400/50 hover:scale-110 transition-all font-extrabold border-4 border-white text-base px-6">
                      <UserPlus className="h-5 w-5" />
                      <span>Sign Up FREE! 🎉</span>
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
          <div className="xl:hidden flex gap-2 overflow-x-auto mt-3 pb-2 scrollbar-hide">
            {(isAuth ? allNavItems : guestMenuItems).map((item) => {
              if (item.protected && !isAuth) return null;
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link key={item.path} to={item.path}>
                  <Button variant="ghost" size="sm" className={`gap-2 whitespace-nowrap transition-all flex-shrink-0 font-bold ${isActive ? 'bg-yellow-400 text-purple-900 shadow-xl' : 'text-white hover:bg-white/20'}`}>
                    <Icon className="h-5 w-5" />
                    <span className="text-sm">{item.label}</span>
                  </Button>
                </Link>
              );
            })}
          </div>
        </nav>
      </header>
      <main className="flex-1 relative z-10">{children}</main>
      <footer className="bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 border-t-8 border-yellow-400 py-8 mt-auto shadow-2xl relative z-10">
        <div className="container mx-auto px-4 text-center text-white">
          <p className="text-lg font-bold drop-shadow-lg">✨ © 2024 SkillMitra - Connecting Skills, Empowering Communities! 🚀</p>
        </div>
      </footer>
    </div>
  );
}
