import { Link } from 'react-router-dom';
import { useAppState } from '../context/AppStateContext';
import { JamilaLogo } from './JamilaLogo';

export function Footer() {
  const { branding } = useAppState();

  return (
    <footer className="mt-16 border-t border-[#0F5C45]/10 bg-[#0F5C45] text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-right lg:px-8">
        <div className="flex items-center gap-3">
          <JamilaLogo variant="dark" size={38} />
          <div>
            <p className="font-[Cairo] text-sm font-extrabold text-white">
              {branding.name} • JAMILA CYCLE
            </p>
            <p className="text-xs text-[#F6F3EA]/80">
              نسترجع اليوم... لبيئة أجمل غداً — انطلاقاً من ولاية ورقلة
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold text-[#F6F3EA]/90">
          <Link to="/" className="hover:text-[#E9A23B]">
            الرئيسية
          </Link>
          <Link to="/register" className="hover:text-[#E9A23B]">
            التسجيل
          </Link>
          <Link to="/guidelines" className="hover:text-[#E9A23B]">
            الإرشادات
          </Link>
          <Link to="/rewards" className="hover:text-[#E9A23B]">
            التحفيز
          </Link>
          <Link to="/return" className="hover:text-[#E9A23B]">
            إرجاع المواد
          </Link>
        </div>
      </div>
    </footer>
  );
}
