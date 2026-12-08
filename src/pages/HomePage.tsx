import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Camera,
  CheckCircle2,
  Leaf,
  MapPin,
  Recycle,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

const FEATURES = [
  {
    icon: MapPin,
    title: 'ربط جغرافي ذكي',
    desc: 'تحديد الموقع عبر GPS أو يدوياً لتنسيق عمليات الجمع حسب الولاية والبلدية ووسيلة النقل.',
  },
  {
    icon: Camera,
    title: 'توثيق وتصنيف فوري',
    desc: 'التقاط صورة المادة وتحديد نوعها ومعرفة ما إذا كانت مخلوطة بخطوات عملية سريعة.',
  },
  {
    icon: BookOpen,
    title: 'توعية وإرشاد تفاعلي',
    desc: 'منشورات إرشادية مبسطة للحد من الهدر، فرز النفايات، والتعامل الآمن مع النفايات الخطرة.',
  },
  {
    icon: Sparkles,
    title: 'تحفيز ومكافآت',
    desc: 'تحويل عملية الفرز والإرجاع إلى قيمة اقتصادية ملموسة للمواطنين والمؤسسات.',
  },
];

const APP_SECTIONS = [
  {
    to: '/register',
    step: '01',
    title: 'التسجيل الذكي',
    desc: 'تسجيل مرن للمواطن (مع وسيلة النقل) أو للمؤسسة (تعامل فردي أو عقد اتفاقية).',
    icon: UserPlus,
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    to: '/guidelines',
    step: '02',
    title: 'الإرشادات البيئية',
    desc: 'أربع بطاقات تفاعلية تشرح تقليل الاستهلاك، الفرز، المعالجة، والنفايات الخطرة.',
    icon: BookOpen,
    accent: 'bg-teal-50 text-teal-700 border-teal-200',
  },
  {
    to: '/rewards',
    step: '03',
    title: 'دوّر واربح',
    desc: 'محتوى تحفيزي وقصص نجاح وأفكار تدوير مع تقدير واضح للعوائد المالية.',
    icon: Sparkles,
    accent: 'bg-green-50 text-green-700 border-green-200',
  },
  {
    to: '/return',
    step: '04',
    title: 'إرجاع وتصنيف المواد',
    desc: 'فتح الكاميرا أو رفع صورة، ثم تصنيف المادة وتحديد المواد المخلوطة وحفظ الطلب.',
    icon: Camera,
    accent: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
];

export function HomePage() {
  const { branding, registeredAccount, materialReturns } = useAppState();

  return (
    <div className="animate-fade-up space-y-16 pb-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-10 lg:p-12">
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-100/60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-green-100/60 blur-3xl" />

        <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-800">
              <Recycle className="h-4 w-4 text-emerald-600" />
              <span>نموذج تجريبي تفاعلي — الاقتصاد الدائري وإعادة التدوير</span>
            </div>

            <h1 className="text-3xl leading-tight font-extrabold text-slate-900 sm:text-4xl lg:text-5xl">
              <span className="text-emerald-700">{branding.name}</span>
              <span className="mt-2 block text-2xl font-bold text-slate-800 sm:text-3xl">
                نحو بيئة أنظف واقتصاد دائري منتج
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {branding.tagline}. يربط التطبيق بين المواطنين والمؤسسات عبر تجربة عملية تبدأ من
              التسجيل المخصص وتنتهي بتصوير المواد وتصنيفها وإرجاعها بسهولة.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:-translate-y-0.5 hover:bg-emerald-700"
              >
                <UserPlus className="h-4 w-4" />
                <span>ابدأ التسجيل</span>
              </Link>
              <Link
                to="/return"
                className="inline-flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-3.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-100"
              >
                <Camera className="h-4 w-4" />
                <span>جرّب إرجاع المواد</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>

            {/* Live Demo Status Strip */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                {registeredAccount
                  ? `الحساب النشط: ${
                      registeredAccount.type === 'citizen'
                        ? `${registeredAccount.firstName} ${registeredAccount.lastName}`
                        : registeredAccount.institutionName
                    }`
                  : 'جاهز لتجربة التسجيل المباشر'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>عمليات الإرجاع المسجلة: {materialReturns.length}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-gradient-to-b from-emerald-50/60 to-white p-3 shadow-inner">
              <img
                src="./images/hero-circular.jpg"
                alt="رسم توضيحي للاقتصاد الدائري وإعادة التدوير"
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-wide text-emerald-700">المزايا الأساسية</span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              كيف يحقق المشروع أثره البيئي والاقتصادي؟
            </h2>
          </div>
          <p className="text-sm text-slate-500">تجربة متكاملة مصممة للعرض والتطبيق الميداني</p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive App Sections */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-wide text-emerald-700">شاشات التطبيق</span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              استكشف مسارات النموذج التفاعلي
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <Leaf className="h-4 w-4" />
            اضغط على أي بطاقة للانتقال مباشرة
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {APP_SECTIONS.map(({ to, step, title, desc, icon: Icon, accent }) => (
            <Link
              key={to}
              to={to}
              className="group flex items-start justify-between gap-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${accent}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                      مسار {step}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700">
                      {title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
                </div>
              </div>
              <span className="mt-1 rounded-xl bg-emerald-50 p-2 text-emerald-700 transition group-hover:-translate-x-1 group-hover:bg-emerald-600 group-hover:text-white">
                <ArrowLeft className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
