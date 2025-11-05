import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LayoutDashboard, Package, LogOut, Moon, Sun } from 'lucide-react';

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      allowedRoles: ['manager'],
    },
    {
      path: '/products',
      label: 'Products',
      icon: Package,
      allowedRoles: ['manager', 'storekeeper'],
    },
  ];

  const canAccessRoute = (allowedRoles: string[]) => {
    return user && allowedRoles.includes(user.role);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-lg border-b border-purple-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <img src="/FFFFFF-1.png" alt="Slooze" className="h-10 w-auto drop-shadow-lg" />
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Slooze
              </span>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="relative p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </button>

              {user && (
                <div className="flex items-center gap-3">
                  <div className="text-right bg-gradient-to-r from-purple-100 to-pink-100 dark:from-gray-800 dark:to-gray-700 px-4 py-2 rounded-xl">
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      {user.name}
                    </p>
                    <p className="text-xs font-medium text-purple-600 dark:text-purple-400 capitalize">
                      ✨ {user.role}
                    </p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar */}
        {user && (
          <aside className="w-64 bg-white/60 dark:bg-gray-900/60 backdrop-blur-lg min-h-[calc(100vh-4rem)] shadow-xl border-r border-purple-100 dark:border-gray-800">
            <nav className="p-4 space-y-3">
              {navItems.map((item) => {
                const isAllowed = canAccessRoute(item.allowedRoles);
                const Icon = item.icon;

                if (!isAllowed) {
                  return (
                    <div
                      key={item.path}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 dark:text-gray-600 cursor-not-allowed opacity-50 bg-gray-100 dark:bg-gray-800"
                      title="You don't have access to this page"
                    >
                      <Icon size={20} />
                      <span className="font-medium">{item.label}</span>
                      <span className="ml-auto text-xs">🔒</span>
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 transform ${
                        isActive
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100 dark:hover:from-gray-800 dark:hover:to-gray-700 hover:scale-105'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon size={20} />
                        <span className="font-semibold">{item.label}</span>
                        {isActive && <span className="ml-auto">✨</span>}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
