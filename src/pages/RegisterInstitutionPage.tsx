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
      <div className="animate-scale-in mx-auto max-w-xl rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
          تم تسجيل المؤسسة بنجاح
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          تم تسجيل مؤسسة <strong className="text-slate-900">{institutionName}</strong> بنجاح وحفظ
          البيانات في النظام التجريبي.
        </p>

        <div className="mt-6 space-y-2 rounded-2xl bg-emerald-50/70 p-4 text-right text-xs text-slate-700">
          <p>
            <strong className="text-emerald-900">مجال النشاط:</strong> {activityField}
          </p>
          <p>
            <strong className="text-emerald-900">نوع الخدمة:</strong>{' '}
            {serviceType === 'individual' ? 'تعامل فردي' : 'عقد اتفاقية'}
          </p>
          <p>
            <strong className="text-emerald-900">الموقع:</strong> {location.wilaya} —{' '}
            {location.commune} ({location.neighborhood})
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/return"
            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700"
          >
            <Camera className="h-4 w-4" />
            <span>الانتقال إلى إرجاع المواد</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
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
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-800">
            <Building2 className="h-3.5 w-3.5" />
            الخطوة 2 من 2 — بيانات المؤسسة
          </span>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            التسجيل كمؤسسة
          </h1>
          {pendingStep1 && (
            <p className="mt-1 text-sm text-slate-500">
              المسؤول: {pendingStep1.firstName} {pendingStep1.lastName} ({pendingStep1.phone})
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => navigate('/register')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowRight className="h-4 w-4" />
          <span>رجوع للخطوة السابقة</span>
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8"
      >
        {/* Institution Details */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900">بيانات المؤسسة</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                اسم المؤسسة <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Building2 className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={institutionName}
                  onChange={(e) => setInstitutionName(e.target.value)}
                  placeholder="مثال: مؤسسة النور التجارية"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/40 py-2.5 pr-10 pl-3.5 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-200"
                />
              </div>
              {errors.institutionName && (
                <p className="mt-1 text-xs text-rose-600">{errors.institutionName}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                مجال النشاط <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Briefcase className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={activityField}
                  onChange={(e) => setActivityField(e.target.value)}
                  placeholder="مثال: تجارة، صناعة غذائية، فندقة..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/40 py-2.5 pr-10 pl-3.5 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-200"
                />
              </div>
              {errors.activityField && (
                <p className="mt-1 text-xs text-rose-600">{errors.activityField}</p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              رقم السجل التجاري (اختياري)
            </label>
            <input
              type="text"
              value={commercialRegister}
              onChange={(e) => setCommercialRegister(e.target.value)}
              placeholder="مثال: 16/00-1234567B20"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-200"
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
            <h3 className="text-base font-bold text-slate-900">
              نوع الخدمة <span className="text-rose-500">*</span>
            </h3>
            <p className="text-xs text-slate-500">اختر صيغة التعامل المناسبة لمؤسستك</p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setServiceType('individual')}
              className={`flex items-start gap-3.5 rounded-2xl border-2 p-4 text-right transition ${
                serviceType === 'individual'
                  ? 'border-emerald-600 bg-emerald-50/80 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-emerald-300'
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  serviceType === 'individual'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-base font-bold text-slate-900">تعامل فردي</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                  طلبات إرجاع عند الحاجة دون التزام دوري مسبق.
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setServiceType('contract')}
              className={`flex items-start gap-3.5 rounded-2xl border-2 p-4 text-right transition ${
                serviceType === 'contract'
                  ? 'border-emerald-600 bg-emerald-50/80 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-emerald-300'
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  serviceType === 'contract'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                <Handshake className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-base font-bold text-slate-900">عقد اتفاقية</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                  شراكة دورية مجدولة لجمع وفرز مخلفات المؤسسة بانتظام.
                </span>
              </div>
            </button>
          </div>
          {errors.serviceType && <p className="text-xs text-rose-600">{errors.serviceType}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700"
        >
          تسجيل
        </button>
      </form>
    </div>
  );
}
