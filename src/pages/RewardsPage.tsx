import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  Calculator,
  Coins,
  Lightbulb,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { Modal } from '../components/Modal';
import { MATERIAL_OPTIONS, MOTIVATIONAL_POSTS } from '../data/content';
import type { MaterialType, MotivationalPost } from '../types/app';

function CardIllustration({ type }: { type: MotivationalPost['illustrationType'] }) {
  if (type === 'income') {
    return (
      <svg viewBox="0 0 220 110" className="h-28 w-full" aria-hidden="true">
        <rect x="10" y="14" width="200" height="82" rx="18" fill="#ecfdf5" />
        <circle cx="65" cy="55" r="26" fill="#10b981" opacity="0.2" />
        <circle cx="65" cy="55" r="18" fill="#059669" />
        <path d="M60 55h10M65 50v10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="105" y="34" width="84" height="12" rx="6" fill="#a7f3d0" />
        <rect x="105" y="54" width="60" height="10" rx="5" fill="#6ee7b7" />
        <path d="M168 74l10-12 8 6 12-16" stroke="#047857" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === 'ideas') {
    return (
      <svg viewBox="0 0 220 110" className="h-28 w-full" aria-hidden="true">
        <rect x="10" y="14" width="200" height="82" rx="18" fill="#f0fdf4" />
        <circle cx="110" cy="48" r="22" fill="#bbf7d0" />
        <circle cx="110" cy="48" r="13" fill="#16a34a" />
        <path d="M104 68h12M106 74h8" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="54" cy="40" r="8" fill="#86efac" />
        <circle cx="166" cy="44" r="10" fill="#86efac" />
        <circle cx="155" cy="75" r="6" fill="#4ade80" />
      </svg>
    );
  }
  if (type === 'stories') {
    return (
      <svg viewBox="0 0 220 110" className="h-28 w-full" aria-hidden="true">
        <rect x="10" y="14" width="200" height="82" rx="18" fill="#f0fdfa" />
        <circle cx="72" cy="50" r="15" fill="#14b8a6" />
        <circle cx="110" cy="44" r="18" fill="#0d9488" />
        <circle cx="148" cy="50" r="15" fill="#2dd4bf" />
        <rect x="52" y="70" width="116" height="12" rx="6" fill="#99f6e4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 110" className="h-28 w-full" aria-hidden="true">
      <rect x="10" y="14" width="200" height="82" rx="18" fill="#ecfdf5" />
      <rect x="42" y="58" width="22" height="24" rx="5" fill="#6ee7b7" />
      <rect x="74" y="46" width="22" height="36" rx="5" fill="#34d399" />
      <rect x="106" y="34" width="22" height="48" rx="5" fill="#10b981" />
      <rect x="138" y="24" width="22" height="58" rx="5" fill="#059669" />
      <circle cx="176" cy="34" r="11" fill="#047857" />
    </svg>
  );
}

const CARD_ICONS = {
  income: Coins,
  ideas: Lightbulb,
  stories: Award,
  calculator: Calculator,
};

export function RewardsPage() {
  const [selectedPost, setSelectedPost] = useState<MotivationalPost | null>(null);
  const [calcMaterial, setCalcMaterial] = useState<MaterialType>('plastic');
  const [calcKg, setCalcKg] = useState<number>(10);

  const selectedMaterialObj =
    MATERIAL_OPTIONS.find((m) => m.id === calcMaterial) ?? MATERIAL_OPTIONS[0];
  const estimatedDzd = Math.round(calcKg * selectedMaterialObj.estimatedDzdPerKg);
  const estimatedPoints = Math.round(calcKg * selectedMaterialObj.pointsPerUnit);

  return (
    <div className="animate-fade-up space-y-8">
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-emerald-100 bg-gradient-to-l from-emerald-50 via-white to-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-800">
            <Sparkles className="h-3.5 w-3.5" />
            التحفيز والمكافآت
          </span>
          <h1 className="mt-2.5 text-3xl font-extrabold text-slate-900">دوّر واربح</h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            اكتشف كيف تتحول المواد المفروزة إلى دخل إضافي وفرص إبداعية وقصص نجاح مجتمعية.
          </p>
        </div>

        <Link
          to="/return"
          className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-[#E9A23B] px-5 py-3 text-sm font-extrabold text-[#14261F] shadow-sm hover:brightness-95"
        >
          <span>ابدأ الإرجاع الآن</span>
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {MOTIVATIONAL_POSTS.map((post) => {
          const Icon = CARD_ICONS[post.illustrationType];
          return (
            <button
              key={post.id}
              type="button"
              onClick={() => setSelectedPost(post)}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 text-right shadow-xs transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
            >
              <div className="space-y-4">
                <CardIllustration type={post.illustrationType} />

                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                    <Icon className="h-3.5 w-3.5 text-emerald-600" />
                    {post.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {post.highlightMetric}
                  </span>
                </div>

                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 group-hover:text-emerald-700">
                    {post.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{post.subtitle}</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-emerald-700">
                <span>اكتشف التفاصيل</span>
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
        subtitle={selectedPost?.subtitle}
      >
        {selectedPost && (
          <div className="space-y-5">
            <CardIllustration type={selectedPost.illustrationType} />

            <p className="text-sm leading-relaxed text-slate-700">{selectedPost.summary}</p>

            <ul className="space-y-2">
              {selectedPost.details.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-2xl bg-emerald-50/60 p-3 text-sm text-slate-700"
                >
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {selectedPost.exampleItems && (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {selectedPost.exampleItems.map((ex) => (
                  <div
                    key={ex.label}
                    className="rounded-2xl border border-emerald-100 bg-white p-3 text-center shadow-xs"
                  >
                    <span className="block text-xs text-slate-500">{ex.label}</span>
                    <span className="mt-1 block text-sm font-extrabold text-emerald-700">
                      {ex.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Interactive Earnings Estimator for "كم تربح؟" */}
            {selectedPost.id === 'calculator' && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
                <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-emerald-900">
                  <Calculator className="h-4 w-4 text-emerald-600" />
                  حاسبة تقديرية سريعة
                </h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      نوع المادة
                    </label>
                    <select
                      value={calcMaterial}
                      onChange={(e) => setCalcMaterial(e.target.value as MaterialType)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
                    >
                      {MATERIAL_OPTIONS.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      الكمية التقريبية (كغ): {calcKg} كغ
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={100}
                      value={calcKg}
                      onChange={(e) => setCalcKg(Number(e.target.value))}
                      className="mt-2 w-full accent-emerald-600"
                    />
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-900">
                  <span>العائد التقديري: {estimatedDzd} دج</span>
                  <span className="text-emerald-700">+{estimatedPoints} نقطة مكافأة</span>
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <Link
                to="/return"
                onClick={() => setSelectedPost(null)}
                className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
              >
                إرجاع مادة الآن
              </Link>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                إغلاق
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
