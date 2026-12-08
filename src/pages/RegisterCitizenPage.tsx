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
      <div className="animate-scale-in mx-auto max-w-xl rounded-3xl border border-[#7AC143]/50 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#7AC143]/20 text-[#0F5C45]">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h2 className="mt-4 font-[Cairo] text-2xl font-extrabold text-[#14261F]">
          تم تسجيل بيانات المواطن بنجاح
        </h2>
        <p className="mt-2 text-sm text-[#14261F]/70">
          مرحباً بك {step1.firstName} {step1.lastName} في جميلة سيكل — تم حفظ بياناتك وأصبح حسابك
          جاهزاً لطلبات الاسترجاع.
        </p>

        <div className="mt-6 space-y-2 rounded-2xl bg-[#F6F3EA] p-4 text-right text-xs text-[#14261F]">
          <p>
            <strong className="text-[#0F5C45]">الموقع:</strong> {location.wilaya} —{' '}
            {location.commune} ({location.neighborhood})
          </p>
          <p>
            <strong className="text-[#0F5C45]">وسيلة النقل:</strong> {selectedTransport}
          </p>
          <p>
            <strong className="text-[#0F5C45]">رقم الهاتف:</strong> {step1.phone}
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
            <UserCheck className="h-3.5 w-3.5" />
            الخطوة 2 من 2 — بيانات المواطن
          </span>
          <h1 className="mt-2 font-[Cairo] text-2xl font-extrabold text-[#14261F] sm:text-3xl">
            بيانات المواطن
          </h1>
          {pendingStep1 && (
            <p className="mt-1 text-sm text-[#14261F]/65">
              المتقدم: {pendingStep1.firstName} {pendingStep1.lastName} ({pendingStep1.phone})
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
            <h3 className="text-base font-bold text-[#14261F]">
              وسيلة النقل المعتمدة <span className="text-rose-500">*</span>
            </h3>
            <p className="text-xs text-[#14261F]/65">اختر نوع المركبة المناسبة</p>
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
                      ? 'border-[#0F5C45] bg-[#0F5C45]/5 shadow-xs'
                      : 'border-[#0F5C45]/15 bg-white hover:border-[#7AC143]'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      active ? 'bg-[#0F5C45] text-white' : 'bg-[#F6F3EA] text-[#0F5C45]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-sm font-bold text-[#14261F]">{opt.label}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-[#14261F]/65">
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
          className="w-full rounded-2xl bg-[#E9A23B] px-6 py-3.5 text-sm font-extrabold text-[#14261F] shadow-sm transition hover:brightness-95"
        >
          تسجيل
        </button>
      </form>
    </div>
  );
}
