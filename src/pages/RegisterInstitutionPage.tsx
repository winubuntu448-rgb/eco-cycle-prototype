import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Camera,
  CheckCircle2,
  FileText,
  Handshake,
} from 'lucide-react';
import { LocationPicker } from '../components/LocationPicker';
import { useAppState } from '../context/AppStateContext';
import type { LocationData, ServiceType } from '../types/app';

export function RegisterInstitutionPage() {
  const navigate = useNavigate();
  const { pendingStep1, saveRegisteredAccount } = useAppState();

  const [institutionName, setInstitutionName] = useState('');
  const [activityField, setActivityField] = useState('');
  const [commercialRegister, setCommercialRegister] = useState('');
  const [location, setLocation] = useState<LocationData>({
    mode: 'manual',
    wilaya: '',
    commune: '',
    neighborhood: '',
  });
  const [serviceType, setServiceType] = useState<ServiceType | ''>('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const step1 = pendingStep1 ?? {
    firstName: 'ممثل',
    lastName: 'المؤسسة',
    phone: '0550000000',
    type: 'institution' as const,
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!institutionName.trim()) nextErrors.institutionName = 'يرجى إدخال اسم المؤسسة.';
    if (!activityField.trim()) nextErrors.activityField = 'يرجى تحديد مجال نشاط المؤسسة.';
    if (!location.wilaya.trim()) nextErrors.wilaya = 'يرجى إدخال الولاية.';
    if (!location.commune.trim()) nextErrors.commune = 'يرجى إدخال البلدية.';
    if (!location.neighborhood.trim()) nextErrors.neighborhood = 'يرجى إدخال الحي أو العنوان.';
    if (!serviceType) nextErrors.serviceType = 'يرجى اختيار نوع الخدمة.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !serviceType) return;

    saveRegisteredAccount({
      ...step1,
      type: 'institution',
      institutionName: institutionName.trim(),
      activityField: activityField.trim(),
      commercialRegister: commercialRegister.trim() || undefined,
      location: {
        ...location,
        wilaya: location.wilaya.trim(),
        commune: location.commune.trim(),
        neighborhood: location.neighborhood.trim(),
      },
      serviceType,
      registeredAt: new Date().toISOString(),
    });
    setIsCompleted(true);
  };

  if (isCompleted) {
    return (
      <div className="animate-scale-in mx-auto max-w-xl rounded-3xl border border-[#7AC143]/50 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#7AC143]/20 text-[#0F5C45]">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h2 className="mt-4 font-[Cairo] text-2xl font-extrabold text-[#14261F]">
          تم تسجيل بيانات المؤسسة بنجاح
        </h2>
        <p className="mt-2 text-sm text-[#14261F]/70">
          تم تسجيل مؤسسة <strong className="text-[#14261F]">{institutionName}</strong> بنجاح في
          جميلة سيكل.
        </p>

        <div className="mt-6 space-y-2 rounded-2xl bg-[#F6F3EA] p-4 text-right text-xs text-[#14261F]">
          <p>
            <strong className="text-[#0F5C45]">مجال النشاط:</strong> {activityField}
          </p>
          <p>
            <strong className="text-[#0F5C45]">نوع الخدمة:</strong>{' '}
            {serviceType === 'individual' ? 'تعامل فردي' : 'عقد اتفاقية'}
          </p>
          <p>
            <strong className="text-[#0F5C45]">الموقع:</strong> {location.wilaya} —{' '}
            {location.commune} ({location.neighborhood})
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/return"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#E9A23B] px-6 py-3 text-sm font-extrabold text-[#14261F] shadow-sm hover:brightness-95"
          >
            <Camera className="h-4 w-4" />
            <span>الانتقال إلى إرجاع المواد</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-2xl border border-[#0F5C45]/20 px-5 py-3 text-sm font-bold text-[#0F5C45] hover:bg-[#F6F3EA]"
          >
            العودة للرئيسية
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-up mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F5C45]/10 px-3.5 py-1 text-xs font-bold text-[#0F5C45]">
            <Building2 className="h-3.5 w-3.5" />
            الخطوة 2 من 2 — بيانات المؤسسة
          </span>
          <h1 className="mt-2 font-[Cairo] text-2xl font-extrabold text-[#14261F] sm:text-3xl">
            بيانات المؤسسة
          </h1>
          {pendingStep1 && (
            <p className="mt-1 text-sm text-[#14261F]/65">
              المسؤول: {pendingStep1.firstName} {pendingStep1.lastName} ({pendingStep1.phone})
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => navigate('/register')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F5C45]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#0F5C45] hover:bg-[#F6F3EA]"
        >
          <ArrowRight className="h-4 w-4" />
          <span>رجوع للخطوة السابقة</span>
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6 rounded-3xl border border-[#0F5C45]/10 bg-white p-6 shadow-sm sm:p-8"
      >
        {/* Institution Details */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-[#14261F]">بيانات المؤسسة</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14261F]">
                اسم المؤسسة <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Building2 className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-[#14261F]/40" />
                <input
                  type="text"
                  value={institutionName}
                  onChange={(e) => setInstitutionName(e.target.value)}
                  placeholder="مثال: مؤسسة النور التجارية"
                  className="w-full rounded-xl border border-[#0F5C45]/20 bg-[#F6F3EA]/40 py-2.5 pr-10 pl-3.5 text-sm outline-none transition focus:border-[#0F5C45] focus:bg-white focus:ring-2 focus:ring-[#7AC143]/30"
                />
              </div>
              {errors.institutionName && (
                <p className="mt-1 text-xs text-rose-600">{errors.institutionName}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14261F]">
                مجال النشاط <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Briefcase className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-[#14261F]/40" />
                <input
                  type="text"
                  value={activityField}
                  onChange={(e) => setActivityField(e.target.value)}
                  placeholder="مثال: تجارة، صناعة غذائية، فندقة..."
                  className="w-full rounded-xl border border-[#0F5C45]/20 bg-[#F6F3EA]/40 py-2.5 pr-10 pl-3.5 text-sm outline-none transition focus:border-[#0F5C45] focus:bg-white focus:ring-2 focus:ring-[#7AC143]/30"
                />
              </div>
              {errors.activityField && (
                <p className="mt-1 text-xs text-rose-600">{errors.activityField}</p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#14261F]">
              رقم السجل التجاري (اختياري)
            </label>
            <input
              type="text"
              value={commercialRegister}
              onChange={(e) => setCommercialRegister(e.target.value)}
              placeholder="مثال: 30/00-1234567B20"
              className="w-full rounded-xl border border-[#0F5C45]/20 bg-[#F6F3EA]/40 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#0F5C45] focus:bg-white focus:ring-2 focus:ring-[#7AC143]/30"
            />
          </div>
        </div>

        <LocationPicker
          value={location}
          onChange={setLocation}
          errors={{
            wilaya: errors.wilaya,
            commune: errors.commune,
            neighborhood: errors.neighborhood,
          }}
        />

        {/* Service Type */}
        <div className="space-y-3">
          <div>
            <h3 className="text-base font-bold text-[#14261F]">
              نوع الخدمة <span className="text-rose-500">*</span>
            </h3>
            <p className="text-xs text-[#14261F]/65">اختر نوع الخدمة المناسبة لمؤسستك</p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setServiceType('individual')}
              className={`flex items-start gap-3.5 rounded-2xl border-2 p-4 text-right transition ${
                serviceType === 'individual'
                  ? 'border-[#0F5C45] bg-[#0F5C45]/5 shadow-xs'
                  : 'border-[#0F5C45]/15 bg-white hover:border-[#7AC143]'
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  serviceType === 'individual'
                    ? 'bg-[#0F5C45] text-white'
                    : 'bg-[#F6F3EA] text-[#0F5C45]'
                }`}
              >
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-base font-bold text-[#14261F]">تعامل فردي</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-[#14261F]/65">
                  طلبات إرجاع عند الحاجة دون التزام دوري مسبق.
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setServiceType('contract')}
              className={`flex items-start gap-3.5 rounded-2xl border-2 p-4 text-right transition ${
                serviceType === 'contract'
                  ? 'border-[#0F5C45] bg-[#0F5C45]/5 shadow-xs'
                  : 'border-[#0F5C45]/15 bg-white hover:border-[#7AC143]'
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  serviceType === 'contract'
                    ? 'bg-[#0F5C45] text-white'
                    : 'bg-[#F6F3EA] text-[#0F5C45]'
                }`}
              >
                <Handshake className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-base font-bold text-[#14261F]">عقد اتفاقية</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-[#14261F]/65">
                  جمع منتظم بعقد واضح لفرز واسترجاع مخلفات المؤسسة بانتظام.
                </span>
              </div>
            </button>
          </div>
          {errors.serviceType && <p className="text-xs text-rose-600">{errors.serviceType}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl bg-[#E9A23B] px-6 py-3.5 text-sm font-extrabold text-[#14261F] shadow-sm transition hover:brightness-95"
        >
          تسجيل
        </button>
      </form>
    </div>
  );
}
