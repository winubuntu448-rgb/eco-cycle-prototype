import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  BookOpen,
  Building2,
  Camera,
  Home,
  Leaf,
  Menu,
  Pencil,
  Sparkles,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { Modal } from './Modal';

const NAV_ITEMS = [
  { to: '/', label: 'الرئيسية', icon: Home },
  { to: '/register', label: 'التسجيل', icon: UserPlus },
  { to: '/guidelines', label: 'الإرشادات', icon: BookOpen },
  { to: '/rewards', label: 'التحفيز', icon: Sparkles },
  { to: '/return', label: 'إرجاع المواد', icon: Camera },
];

export function Navbar() {
  const { branding, updateBranding, registeredAccount, clearRegisteredAccount } = useAppState();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [brandModalOpen, setBrandModalOpen] = useState(false);
  const [nameInput, setNameInput] = useState(branding.name);
  const [taglineInput, setTaglineInput] = useState(branding.tagline);

  const openBrandModal = () => {
    setNameInput(branding.name);
    setTaglineInput(branding.tagline);
    setBrandModalOpen(true);
  };

  const handleSaveBrand = (e: React.FormEvent) => {
    e.preventDefault();
    updateBranding({ name: nameInput, tagline: taglineInput });
    setBrandModalOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo & Editable Project Name */}
          <div className="flex items-center gap-2.5">
            <Link to="/" className="group flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-green-500 text-white shadow-md shadow-emerald-600/20 transition group-hover:scale-105">
                <Leaf className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-lg font-extrabold tracking-tight text-slate-900">
                  {branding.name}
                </span>
                <span className="hidden text-[11px] font-medium text-emerald-700 sm:block">
                  نموذج الاقتصاد الدائري التفاعلي
                </span>
              </div>
            </Link>
            <button
              type="button"
              onClick={openBrandModal}
              title="تعديل اسم المشروع والشعار التعريفي"
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-emerald-50 hover:text-emerald-700"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="التنقل الرئيسي">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20'
                      : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-800'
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
              <div className="hidden items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 sm:flex">
                {registeredAccount.type === 'citizen' ? (
                  <UserCheck className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Building2 className="h-4 w-4 text-emerald-600" />
                )}
                <span>
                  {registeredAccount.type === 'citizen'
                    ? `${registeredAccount.firstName} ${registeredAccount.lastName}`
                    : registeredAccount.institutionName}
                </span>
                <button
                  type="button"
                  onClick={clearRegisteredAccount}
                  className="mr-1 rounded-md px-1.5 py-0.5 text-[11px] text-emerald-700 hover:bg-emerald-200/70"
                  title="تسجيل حساب جديد"
                >
                  تغيير
                </button>
              </div>
            ) : (
              <Link
                to="/register"
                className="hidden rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100 sm:inline-flex"
              >
                ابدأ التسجيل
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="rounded-xl p-2 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700 lg:hidden"
              aria-label="قائمة التنقل"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-emerald-100 bg-white px-4 py-3 lg:hidden">
            <nav className="flex flex-col gap-1.5">
              {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
            {registeredAccount && (
              <div className="mt-3 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800">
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
                  className="text-emerald-700 underline"
                >
                  تغيير
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      <Modal
        open={brandModalOpen}
        onClose={() => setBrandModalOpen(false)}
        title="تخصيص اسم المشروع للعرض"
        subtitle="يمكنك تعديل اسم المشروع والعبارة التعريفية بما يتناسب مع العرض أمام لجنة التقييم."
      >
        <form onSubmit={handleSaveBrand} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">اسم المشروع</label>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
              placeholder="مثال: تدوير+"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              العبارة التعريفية
            </label>
            <textarea
              rows={2}
              value={taglineInput}
              onChange={(e) => setTaglineInput(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setBrandModalOpen(false)}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-bold text-white hover:bg-emerald-700"
            >
              حفظ التعديلات
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
