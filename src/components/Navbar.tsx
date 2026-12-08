import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  BookOpen,
  Building2,
  Camera,
  Home,
  Menu,
  Sparkles,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { JamilaLogo } from './JamilaLogo';

const NAV_ITEMS = [
  { to: '/', label: 'الرئيسية', icon: Home },
  { to: '/register', label: 'التسجيل', icon: UserPlus },
  { to: '/guidelines', label: 'الإرشادات', icon: BookOpen },
  { to: '/rewards', label: 'التحفيز', icon: Sparkles },
  { to: '/return', label: 'إرجاع المواد', icon: Camera },
];

export function Navbar() {
  const { branding, registeredAccount, clearRegisteredAccount } = useAppState();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#0F5C45]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Official Jamila Cycle Logo */}
        <Link to="/" className="group flex items-center gap-2.5">
          <JamilaLogo variant="light" size={40} />
          <div>
            <span className="block font-[Cairo] text-lg font-extrabold tracking-tight text-[#0F5C45]">
              {branding.name}
            </span>
            <span className="hidden font-[Cairo] text-[10px] font-bold tracking-[0.14em] text-[#14261F]/65 sm:block">
              JAMILA CYCLE • نسترجع اليوم لبيئة أجمل غداً
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="التنقل الرئيسي">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-bold transition ${
                  isActive
                    ? 'bg-[#0F5C45] text-white shadow-sm'
                    : 'text-[#14261F]/75 hover:bg-[#F6F3EA] hover:text-[#0F5C45]'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Account Status & Mobile Menu Button */}
        <div className="flex items-center gap-2">
          {registeredAccount ? (
            <div className="hidden items-center gap-2 rounded-xl border border-[#7AC143]/40 bg-[#F6F3EA] px-3 py-1.5 text-xs font-bold text-[#0F5C45] sm:flex">
              {registeredAccount.type === 'citizen' ? (
                <UserCheck className="h-4 w-4 text-[#0F5C45]" />
              ) : (
                <Building2 className="h-4 w-4 text-[#0F5C45]" />
              )}
              <span>
                {registeredAccount.type === 'citizen'
                  ? `${registeredAccount.firstName} ${registeredAccount.lastName}`
                  : registeredAccount.institutionName}
              </span>
              <button
                type="button"
                onClick={clearRegisteredAccount}
                className="mr-1 rounded-md px-1.5 py-0.5 text-[11px] text-[#0F5C45] hover:bg-[#7AC143]/20"
                title="تسجيل حساب جديد"
              >
                تغيير
              </button>
            </div>
          ) : (
            <Link
              to="/register"
              className="hidden rounded-xl bg-[#E9A23B] px-4 py-2 text-xs font-extrabold text-[#14261F] shadow-xs transition hover:brightness-95 sm:inline-flex"
            >
              إنشاء حساب
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-xl p-2 text-[#14261F] transition hover:bg-[#F6F3EA] lg:hidden"
            aria-label="قائمة التنقل"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#0F5C45]/10 bg-white px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1.5">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                    isActive
                      ? 'bg-[#0F5C45] text-white'
                      : 'text-[#14261F]/80 hover:bg-[#F6F3EA] hover:text-[#0F5C45]'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
          {registeredAccount && (
            <div className="mt-3 flex items-center justify-between rounded-xl border border-[#7AC143]/40 bg-[#F6F3EA] px-3.5 py-2 text-xs font-bold text-[#0F5C45]">
              <span>
                مسجل كـ:{' '}
                {registeredAccount.type === 'citizen'
                  ? `${registeredAccount.firstName} ${registeredAccount.lastName} (مواطن)`
                  : `${registeredAccount.institutionName} (مؤسسة)`}
              </span>
              <button
                type="button"
                onClick={() => {
                  clearRegisteredAccount();
                  setMobileOpen(false);
                }}
                className="text-[#0F5C45] underline"
              >
                تغيير
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
