import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Monitor, 
  GraduationCap, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  Bell,
  User
} from 'lucide-react';
import mainLogo from './assets/logo/mahamayafoundation.png';
import collapseLogo from './assets/logo/collapseLogo.ico';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleLogout = () => {
    // Add your logout logic here (clear tokens, etc.)
    navigate('/');
  };

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      href: '/dashboard',
      color: 'bg-gradient-to-r from-sky-500 to-emerald-500'
    },
    {
      id: 'virtual',
      label: 'Virtual Program',
      icon: Monitor,
      href: '/dashboard/virtual-program',
      color: 'bg-gradient-to-r from-purple-500 to-pink-500'
    },
    {
      id: 'scholar',
      label: 'Scholar Program',
      icon: GraduationCap,
      href: '/dashboard/scholar-program',
      color: 'bg-gradient-to-r from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-indigo-50 shadow-lg transition-all duration-300 ease-in-out relative z-10 border-r border-gray-200`}>
        {/* Logo Header */}
        <div className="flex items-center justify-between p-4 h-16 border-b border-gray-200 bg-white">
          {sidebarOpen ? (
            <img src={mainLogo} alt="Mahamaya Foundation" className="h-10 w-auto" />
          ) : (
            <img src={collapseLogo} alt="Collapsed Logo" className="h-8 w-auto mx-auto" />
          )}
          <button
            onClick={toggleSidebar}
            className="p-1 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
          >
            {sidebarOpen ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-2 space-y-1 mt-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            
            return (
              <Link
                key={item.id}
                to={item.href}
                className={`w-full flex items-center px-3 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? `${item.color} text-white shadow-md`
                    : 'text-indigo-800 hover:bg-indigo-200 hover:text-indigo-900'
                }`}
              >
                <div className={`p-1.5 rounded-md ${
                  isActive ? 'bg-white/20' : 'bg-white'
                }`}>
                  <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-indigo-600'}`} />
                </div>
                
                {sidebarOpen && (
                  <span className={`ml-3 font-medium text-sm ${isActive ? 'text-white' : 'text-gray-800'}`}>
                    {item.label}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className={`absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 ${sidebarOpen ? '' : 'flex justify-center'}`}>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center px-3 py-2.5 rounded-lg text-gray-800 hover:bg-indigo-200 hover:text-indigo-900 transition-colors"
          >
            <LogOut className="h-5 w-5 text-indigo-600" />
            {sidebarOpen && <span className="ml-3 font-medium text-sm">Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation Bar */}
        <header className="bg-white border-b border-gray-200 shadow-sm h-16 flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold text-gray-800">
            {menuItems.find(item => location.pathname === item.href)?.label || 'Dashboard'}
          </h1>
          
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <div className="relative">
              <button className="p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200 relative">
                <Bell className="h-5 w-5 text-gray-600" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              </button>
            </div>
            
            {/* Profile */}
            <div className="w-9 h-9 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white cursor-pointer">
              <User className="h-5 w-5" />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-6 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;