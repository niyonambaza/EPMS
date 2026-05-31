import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  CreditCard, 
  BarChart3, 
  LogOut, 
  User,
  Menu,
  X,
  Cpu
} from 'lucide-react';

const NavLink = ({ to, children, icon: Icon, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 group ${
        isActive
          ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 shadow-sm shadow-blue-500/5'
          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 border border-transparent'
      }`}
    >
      <Icon className={`w-4 h-4 transition-transform group-hover:scale-105 ${isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span>{children}</span>
    </Link>
  );
};

const Navbar = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    { to: "/", label: "Dashboard", icon: LayoutDashboard },
    { to: "/departments", label: "Departments", icon: Building2 },
    { to: "/employees", label: "Employees", icon: Users },
    { to: "/salaries", label: "Payroll", icon: CreditCard },
    { to: "/reports", label: "Reports", icon: BarChart3 },
  ];

  return (
    <nav className="bg-slate-950 border-b border-slate-900 sticky top-0 z-50 backdrop-blur-md bg-opacity-95 text-slate-100 antialiased">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand/Logo Layout */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-600/20">
              <Cpu className="w-5 h-5" />
            </div>
            <span className="text-white text-xl font-black tracking-wider font-mono">
              EP<span className="text-emerald-400">MS</span>
            </span>
          </div>

          {/* Core Desktop Navigation Matrix */}
          <div className="hidden lg:flex items-center space-x-1.5">
            {navigationItems.map((item) => (
              <NavLink key={item.to} to={item.to} icon={item.icon}>
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* User Profile Tier & Access Logouts (Desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2.5 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl">
              <div className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <User className="w-3.5 h-3.5" />
              </div>
              <span className="text-slate-300 text-xs font-semibold tracking-wide font-mono">
                {user?.username || 'ADMIN'}
              </span>
            </div>

            <button
              onClick={onLogout}
              className="flex items-center gap-2 bg-slate-900 hover:bg-rose-950/30 text-slate-400 hover:text-rose-400 border border-slate-800 hover:border-rose-900/50 p-2 lg:px-4 lg:py-2 rounded-xl transition duration-150 text-sm font-semibold cursor-pointer"
              title="Terminate Session"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden xl:inline">Logout</span>
            </button>
          </div>

          {/* Mobile Screen Toggle Action */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Slideout Mobile Interface Wrapper Drawer */}
      {isOpen && (
        <div className="lg:hidden border-b border-slate-900 bg-slate-950 px-4 pt-2 pb-4 space-y-3 animate-in slide-in-from-top-2 duration-150">
          <div className="space-y-1">
            {navigationItems.map((item) => (
              <NavLink 
                key={item.to} 
                to={item.to} 
                icon={item.icon}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          
          <hr className="border-slate-900" />
          
          {/* Profile metadata info section (Mobile drawer footer) */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2.5 px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl">
              <User className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-300 text-xs font-bold font-mono">
                {user?.username || 'ADMIN'}
              </span>
            </div>

            <button
              onClick={() => {
                setIsOpen(false);
                onLogout();
              }}
              className="flex items-center gap-2 bg-rose-950/40 border border-rose-900/50 text-rose-400 font-bold px-4 py-2 rounded-xl transition text-sm cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;