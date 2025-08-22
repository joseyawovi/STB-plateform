import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/contexts/AuthContext';
import { Bus, User, LogOut, Settings, Calendar, Shield, Users } from 'lucide-react';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [language, setLanguage] = useState('en');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getRoleBadge = (role: string) => {
    const badges = {
      admin: <Badge variant="destructive">Admin</Badge>,
      agent: <Badge variant="secondary">Agent</Badge>,
      operator: <Badge variant="outline">Operator</Badge>,
      user: null
    };
    return badges[role as keyof typeof badges];
  };

  const getDashboardLink = (role: string) => {
    const links = {
      admin: '/admin',
      agent: '/agent',
      operator: '/operator',
      user: '/dashboard'
    };
    return links[role as keyof typeof links];
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Bus className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">EastAfricaBus</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">
              {language === 'en' ? 'Home' : 'Accueil'}
            </Link>
            <Link to="/search" className="text-gray-700 hover:text-blue-600 transition-colors">
              {language === 'en' ? 'Search Buses' : 'Rechercher Bus'}
            </Link>
            {user && (
              <Link 
                to={getDashboardLink(user.role)} 
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                {language === 'en' ? 'Dashboard' : 'Tableau de bord'}
              </Link>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  {language === 'en' ? '🇺🇸 EN' : '🇫🇷 FR'}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setLanguage('en')}>
                  🇺🇸 English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('fr')}>
                  🇫🇷 Français
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>{user.name}</span>
                    {getRoleBadge(user.role)}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={() => navigate(getDashboardLink(user.role))}>
                    <Calendar className="mr-2 h-4 w-4" />
                    {language === 'en' ? 'Dashboard' : 'Tableau de bord'}
                  </DropdownMenuItem>
                  
                  {user.role === 'admin' && (
                    <DropdownMenuItem onClick={() => navigate('/admin')}>
                      <Shield className="mr-2 h-4 w-4" />
                      {language === 'en' ? 'Admin Panel' : 'Panneau admin'}
                    </DropdownMenuItem>
                  )}
                  
                  {user.role === 'agent' && (
                    <DropdownMenuItem onClick={() => navigate('/agent')}>
                      <Users className="mr-2 h-4 w-4" />
                      {language === 'en' ? 'Agent Panel' : 'Panneau agent'}
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    {language === 'en' ? 'Settings' : 'Paramètres'}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    {language === 'en' ? 'Logout' : 'Déconnexion'}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center space-x-2">
                <Button variant="outline" asChild>
                  <Link to="/login">{language === 'en' ? 'Login' : 'Connexion'}</Link>
                </Button>
                <Button asChild>
                  <Link to="/register">{language === 'en' ? 'Register' : 'S\'inscrire'}</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;