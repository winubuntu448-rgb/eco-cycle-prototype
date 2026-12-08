import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

export function Footer() {
  const { branding } = useAppState();

  return (
    <footer className="mt-16 border-t border-emerald-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-right lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <Leaf className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-bold text-slate-900">{branding.name}</p>
            <p className="text-xs text-slate-500">نموذج تجريبي تفاعلي للعرض أمام لجنة التقييم</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-600">
          <Link to="/" className="hover:text-emerald-700">
            الرئيسية
          </Link>
          <Link to="/register" className="hover:text-emerald-700">
            التسجيل
          </Link>
          <Link to="/guidelines" className="hover:text-emerald-700">
            الإرشادات
          </Link>
          <Link to="/rewards" className="hover:text-emerald-700">
            التحفيز
          </Link>
          <Link to="/return" className="hover:text-emerald-700">
            إرجاع المواد
          </Link>
        </div>
      </div>
    </footer>
  );
}
