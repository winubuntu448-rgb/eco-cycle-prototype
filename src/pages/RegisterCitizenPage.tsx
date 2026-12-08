import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bike,
  Camera,
  Car,
  CheckCircle2,
  Footprints,
  Truck,
  UserCheck,
} from 'lucide-react';
import { LocationPicker } from '../components/LocationPicker';
import { useAppState } from '../context/AppStateContext';
import { TRANSPORT_OPTIONS } from '../data/content';
import type { LocationData, TransportMethod } from '../types/app';

const TRANSPORT_ICONS: Record<TransportMethod, typeof Car> = {
  bicycle: Bike,
  motorcycle: Bike,
  car: Car,
  small_truck: Truck,
  large_truck: Truck,
  none: Footprints,
};

export function RegisterCitizenPage() {
  const navigate = useNavigate();
  const { pendingStep1, saveRegisteredAccount } = useAppState();

  const [location, setLocation] = useState<LocationData>({
    mode: 'manual',
    wilaya: '',
    commune: '',
    neighborhood: '',
  });
  const [transport, setTransport] = useState<TransportMethod | ''>('');
  const [errors, setErrors] = useState<{
    wilaya?: string;
    commune?: string;
    neighborhood?: string;
    transport?: string;
  }>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const step1 = pendingStep1 ?? {
    firstName: 'مستخدم',
    lastName: 'تجريبي',
    phone: '0550000000',
    type: 'citizen' as const,
  };

  const validate = () => {
    const nextErrors: typeof errors = {};
    if (!location.wilaya.trim()) nextErrors.wilaya = 'يرجى إدخال الولاية.';
    if (!location.commune.trim()) nextErrors.commune = 'يرجى إدخال البلدية.';
    if (!location.neighborhood.trim()) nextErrors.neighborhood = 'يرجى إدخال الحي.';
    if (!transport) nextErrors.transport = 'يرجى اختيار وسيلة النقل المعتمدة.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !transport) return;

    saveRegisteredAccount({
      ...step1,
      type: 'citizen',
      location: {
        ...location,
        wilaya: location.wilaya.trim(),
        commune: location.commune.trim(),
        neighborhood: location.neighborhood.trim(),
      },
      transport,
      registeredAt: new Date().toISOString(),
    });
    setIsCompleted(true);
  };

  if (isCompleted) {
    const selectedTransport = TRANSPORT_OPTIONS.find((t) => t.id === transport)?.label;
    return (
      <div className="animate-scale-in mx-auto max-w-xl rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold text-slate-900">تم تسجيل حساب المواطن بنجاح</h2>
        <p className="mt-2 text-sm text-slate-600">
          مرحباً بك {step1.firstName} {step1.lastName}، تم حفظ بياناتك محلياً وأصبح حسابك جاهزاً
          لتجربة إرجاع المواد.
        </p>

        <div className="mt-6 space-y-2 rounded-2xl bg-emerald-50/70 p-4 text-right text-xs text-slate-700">
          <p>
            <strong className="text-emerald-900">الموقع:</strong> {location.wilaya} —{' '}
            {location.commune} ({location.neighborhood})
          </p>
          <p>
            <strong className="text-emerald-900">وسيلة النقل:</strong> {selectedTransport}
          </p>
          <p>
            <strong className="text-emerald-900">رقم الهاتف:</strong> {step1.phone}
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
            <UserCheck className="h-3.5 w-3.5" />
            الخطوة 2 من 2 — بيانات المواطن
          </span>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            التسجيل كمواطن
          </h1>
          {pendingStep1 && (
            <p className="mt-1 text-sm text-slate-500">
              المتقدم: {pendingStep1.firstName} {pendingStep1.lastName} ({pendingStep1.phone})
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
        <LocationPicker
          value={location}
          onChange={setLocation}
          errors={{
            wilaya: errors.wilaya,
            commune: errors.commune,
            neighborhood: errors.neighborhood,
          }}
        />

        <div className="space-y-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              وسيلة النقل المعتمدة <span className="text-rose-500">*</span>
            </h3>
            <p className="text-xs text-slate-500">
              اختر الوسيلة التي تستخدمها لنقل أو تسليم المواد القابلة للتدوير
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TRANSPORT_OPTIONS.map((opt) => {
              const Icon = TRANSPORT_ICONS[opt.id];
              const active = transport === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTransport(opt.id)}
                  className={`flex flex-col items-start gap-2 rounded-2xl border-2 p-4 text-right transition ${
                    active
                      ? 'border-emerald-600 bg-emerald-50/70 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-emerald-300'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      active ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-sm font-bold text-slate-900">{opt.label}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                      {opt.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          {errors.transport && <p className="text-xs text-rose-600">{errors.transport}</p>}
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
