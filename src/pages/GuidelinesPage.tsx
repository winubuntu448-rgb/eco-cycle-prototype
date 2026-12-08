import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Layers,
  Minimize2,
  Sprout,
  XCircle,
} from 'lucide-react';
import { Modal } from '../components/Modal';
import { GUIDELINE_POSTS } from '../data/content';
import type { GuidelinePost } from '../types/app';

const ICON_MAP = {
  Minimize2,
  Layers,
  Sprout,
  AlertTriangle,
};

const COLOR_STYLES: Record<string, { badge: string; iconBg: string; borderHover: string }> = {
  emerald: {
    badge: 'bg-[#0F5C45]/10 text-[#0F5C45]',
    iconBg: 'bg-[#0F5C45] text-white',
    borderHover: 'hover:border-[#0F5C45]',
  },
  teal: {
    badge: 'bg-[#7AC143]/20 text-[#0F5C45]',
    iconBg: 'bg-[#7AC143] text-[#14261F]',
    borderHover: 'hover:border-[#7AC143]',
  },
  green: {
    badge: 'bg-[#0F5C45]/10 text-[#0F5C45]',
    iconBg: 'bg-[#0F5C45] text-white',
    borderHover: 'hover:border-[#0F5C45]',
  },
  amber: {
    badge: 'bg-[#E9A23B]/20 text-[#14261F]',
    iconBg: 'bg-[#E9A23B] text-[#14261F]',
    borderHover: 'hover:border-[#E9A23B]',
  },
};

export function GuidelinesPage() {
  const [selectedPost, setSelectedPost] = useState<GuidelinePost | null>(null);

  return (
    <div className="animate-fade-up space-y-8">
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-emerald-100 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-800">
            <BookOpen className="h-3.5 w-3.5" />
            التوعية البيئية
          </span>
          <h1 className="mt-2.5 text-3xl font-extrabold text-slate-900">
            إرشادات الاستهلاك والمعالجة
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            دليل عملي تفاعلي يساعد المواطن والمؤسسة على تقليل النفايات وفرزها ومعالجتها بأمان.
            اضغط على أي بطاقة لعرض التفاصيل الكاملة.
          </p>
        </div>

        <Link
          to="/return"
          className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-[#E9A23B] px-5 py-3 text-sm font-extrabold text-[#14261F] shadow-sm hover:brightness-95"
        >
          <span>جرّب إرجاع المواد</span>
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {GUIDELINE_POSTS.map((post) => {
          const Icon = ICON_MAP[post.iconName];
          const styles = COLOR_STYLES[post.accentColor] ?? COLOR_STYLES.emerald;

          return (
            <button
              key={post.id}
              type="button"
              onClick={() => setSelectedPost(post)}
              className={`group flex flex-col justify-between rounded-3xl border border-slate-100 bg-white p-6 text-right shadow-xs transition hover:-translate-y-1 hover:shadow-md ${styles.borderHover}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-xs ${styles.iconBg}`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${styles.badge}`}>
                    {post.badge}
                  </span>
                </div>

                <h2 className="mt-5 text-xl font-extrabold text-slate-900 group-hover:text-emerald-700">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.shortDesc}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-emerald-700">
                <span>عرض الإرشادات التفصيلية ({post.tips.length} نصائح)</span>
                <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" />
              </div>
            </button>
          );
        })}
      </div>

      <Modal
        open={Boolean(selectedPost)}
        onClose={() => setSelectedPost(null)}
        title={selectedPost?.title ?? ''}
        subtitle={selectedPost?.shortDesc}
      >
        {selectedPost && (
          <div className="space-y-6">
            <div>
              <h4 className="mb-3 text-sm font-bold text-slate-900">خطوات وإرشادات عملية:</h4>
              <ul className="space-y-2.5">
                {selectedPost.tips.map((tip, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-2xl bg-emerald-50/60 p-3.5 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4">
                <h5 className="mb-2 flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ممارسات يُنصح بها
                </h5>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {selectedPost.doList.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-4">
                <h5 className="mb-2 flex items-center gap-1.5 text-xs font-bold text-rose-800">
                  <XCircle className="h-4 w-4 text-rose-600" />
                  تجنب هذه الأخطاء
                </h5>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {selectedPost.dontList.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
              >
                فهمت، إغلاق
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
