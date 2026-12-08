import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Camera,
  CheckCircle2,
  MapPin,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { JamilaLogo } from '../components/JamilaLogo';

const BRAND_VALUES = [
  { title: 'الاستدامة', desc: 'حماية الموارد والبيئة' },
  { title: 'الابتكار', desc: 'حلول رقمية وميدانية' },
  { title: 'الثقة', desc: 'متابعة وشفافية' },
  { title: 'سهولة الوصول', desc: 'خدمة من مكانك' },
  { title: 'المشاركة', desc: 'نقاط تحفيزية' },
  { title: 'الاقتصاد الدائري', desc: 'النفايات مورد' },
  { title: 'النظافة الحضرية', desc: 'أحياء أجمل' },
  { title: 'فرص العمل', desc: 'جمع وفرز ونقل' },
];

const APP_SECTIONS = [
  {
    to: '/register',
    step: '01',
    title: 'إنشاء حساب (مواطن / مؤسسة)',
    desc: 'تسجيل مرن للمواطن مع تحديد الموقع ووسيلة النقل، أو للمؤسسة بنظام التعامل الفردي أو عقد الاتفاقية.',
    icon: UserPlus,
  },
  {
    to: '/guidelines',
    step: '02',
    title: 'إرشادات الاستهلاك والمعالجة',
    desc: 'أربع بطاقات تفاعلية تشرح تقليل الاستهلاك، فرز النفايات، المعالجة، والتعامل الآمن مع النفايات الخطرة.',
    icon: BookOpen,
  },
  {
    to: '/rewards',
    step: '03',
    title: 'دوّر واربح',
    desc: 'محتوى تحفيزي: حوّل نفاياتك إلى دخل، أفكار من التدوير، قصص نجاح، وحاسبة تقديرية للربح.',
    icon: Sparkles,
  },
  {
    to: '/return',
    step: '04',
    title: 'إرجاع المواد وتصنيفها',
    desc: 'التقاط صورة المادة بالكاميرا أو الجهاز، ثم تصنيفها عبر 3 نوافذ متتابعة تشمل المواد المخلوطة.',
    icon: Camera,
  },
];

export function HomePage() {
  const { branding, registeredAccount, materialReturns } = useAppState();

  return (
    <div className="animate-fade-up space-y-14 pb-8">
      {/* Official Brand Hero Section (#0F5C45 + #7AC143 + #E9A23B) */}
      <section className="relative overflow-hidden rounded-3xl bg-[#0F5C45] p-6 text-white shadow-lg sm:p-10 lg:p-12">
        <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#7AC143]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#E9A23B]/15 blur-3xl" />

        <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <JamilaLogo variant="dark" size={52} showText />
              <span className="rounded-full bg-[#E9A23B] px-3.5 py-1 text-xs font-extrabold text-[#14261F]">
                انطلاقاً من ولاية ورقلة
              </span>
            </div>

            <h1 className="font-[Cairo] text-3xl leading-tight font-black text-white sm:text-4xl lg:text-5xl">
              رتّب، اطلب، ونحن نجمع
              <span className="mt-2 block text-xl font-bold text-[#7AC143] sm:text-2xl">
                نسترجع اليوم... لبيئة أجمل غداً
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#F6F3EA]/90 sm:text-lg">
              <strong className="text-white">{branding.name} (JAMILA CYCLE)</strong> منصة رقمية
              لجمع وتثمين المواد القابلة لإعادة التدوير، تربط المواطنين والمؤسسات بالمجمّعين ومراكز
              الفرز والمشترين الصناعيين.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#E9A23B] px-6 py-3.5 text-sm font-extrabold text-[#14261F] shadow-lg transition hover:-translate-y-0.5 hover:brightness-95"
              >
                <UserPlus className="h-4 w-4" />
                <span>إنشاء حساب</span>
              </Link>
              <Link
                to="/return"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                <Camera className="h-4 w-4 text-[#7AC143]" />
                <span>جرّب إرجاع المواد</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-semibold text-[#F6F3EA]/80">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#E9A23B]" />
                {registeredAccount
                  ? `الحساب النشط: ${
                      registeredAccount.type === 'citizen'
                        ? `${registeredAccount.firstName} ${registeredAccount.lastName}`
                        : registeredAccount.institutionName
                    }`
                  : 'جاهز لتجربة التسجيل الفوري'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#7AC143]" />
                <span>طلبات الاسترجاع المسجلة: {materialReturns.length}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-white p-3 shadow-2xl">
              <img
                src="./images/hero-circular.jpg"
                alt="جميلة سيكل — الاقتصاد الدائري وإعادة التدوير"
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Essence & Values (from Charte Graphique p.02) */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold text-[#0F5C45]">جوهر العلامة وقيمها</span>
            <h2 className="mt-1 font-[Cairo] text-2xl font-extrabold text-[#14261F] sm:text-3xl">
              قيم جميلة سيكل في خدمة المجتمع والبيئة
            </h2>
          </div>
          <p className="text-sm text-[#14261F]/65">موادك صارت نقاطاً — جمع منتظم بعقد واضح</p>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {BRAND_VALUES.map((val) => (
            <div
              key={val.title}
              className="rounded-2xl border border-[#7AC143]/50 bg-white p-4 text-center shadow-xs transition hover:-translate-y-0.5 hover:border-[#0F5C45]"
            >
              <h3 className="font-[Cairo] text-base font-extrabold text-[#0F5C45]">{val.title}</h3>
              <p className="mt-1 text-xs text-[#14261F]/70">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive App Screens */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold text-[#0F5C45]">شاشات النموذج التفاعلي</span>
            <h2 className="mt-1 font-[Cairo] text-2xl font-extrabold text-[#14261F] sm:text-3xl">
              استكشف مسارات التطبيق السبعة
            </h2>
          </div>
          <span className="text-xs font-bold text-[#0F5C45]">اضغط على أي مسار للتجربة المباشرة</span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {APP_SECTIONS.map(({ to, step, title, desc, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="group flex items-start justify-between gap-4 rounded-3xl border border-[#0F5C45]/10 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#7AC143] hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0F5C45] text-white shadow-xs transition group-hover:bg-[#7AC143] group-hover:text-[#14261F]">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[#F6F3EA] px-2 py-0.5 text-[11px] font-bold text-[#0F5C45]">
                      مسار {step}
                    </span>
                    <h3 className="font-[Cairo] text-lg font-extrabold text-[#14261F] group-hover:text-[#0F5C45]">
                      {title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#14261F]/70">{desc}</p>
                </div>
              </div>
              <span className="mt-1 rounded-xl bg-[#F6F3EA] p-2 text-[#0F5C45] transition group-hover:-translate-x-1 group-hover:bg-[#E9A23B] group-hover:text-[#14261F]">
                <ArrowLeft className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
