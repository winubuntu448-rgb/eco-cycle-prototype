import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, CheckCircle2, Phone, User, UserPlus } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import type { RegistrationType } from '../types/app';

export function RegisterStep1Page() {
  const navigate = useNavigate();
  const { pendingStep1, setPendingStep1, registeredAccount } = useAppState();

  const [firstName, setFirstName] = useState(pendingStep1?.firstName ?? '');
  const [lastName, setLastName] = useState(pendingStep1?.lastName ?? '');
  const [phone, setPhone] = useState(pendingStep1?.phone ?? '');
  const [type, setType] = useState<RegistrationType | ''>(pendingStep1?.type ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!firstName.trim()) nextErrors.firstName = 'يرجى إدخال الاسم.';
    if (!lastName.trim()) nextErrors.lastName = 'يرجى إدخال اللقب.';

    const cleanPhone = phone.replace(/\s+/g, '');
    if (!cleanPhone) {
      nextErrors.phone = 'يرجى إدخال رقم الهاتف.';
    } else if (!/^[0-9+]{8,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'يرجى إدخال رقم هاتف صحيح (8 إلى 15 رقماً).';
    }

    if (!type) {
      nextErrors.type = 'يرجى اختيار نوع التسجيل (مواطن أو مؤسسة).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !type) return;

    setPendingStep1({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: phone.trim(),
      type,
    });

    if (type === 'citizen') {
      navigate('/register/citizen');
    } else {
      navigate('/register/institution');
    }
  };

  return (
    <div className="animate-fade-up mx-auto max-w-2xl space-y-6">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-800">
          <UserPlus className="h-3.5 w-3.5" />
          الخطوة 1 من 2 — البيانات الأساسية
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900">التسجيل في المنصة</h1>
        <p className="mt-2 text-sm text-slate-600">
          أدخل معلوماتك الأساسية واختر نوع الحساب للانتقال إلى النموذج المخصص.
        </p>
      </div>

      {registeredAccount && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>
              يوجد حساب مسجل حالياً باسم{' '}
              {registeredAccount.type === 'citizen'
                ? `${registeredAccount.firstName} ${registeredAccount.lastName}`
                : registeredAccount.institutionName}
              . يمكنك التسجيل بحساب جديد في أي وقت.
            </span>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              الاسم <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="مثال: أمين"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/40 py-2.5 pr-10 pl-3.5 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-200"
              />
            </div>
            {errors.firstName && <p className="mt-1 text-xs text-rose-600">{errors.firstName}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              اللقب <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="مثال: بن علي"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/40 py-2.5 pr-10 pl-3.5 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-200"
              />
            </div>
            {errors.lastName && <p className="mt-1 text-xs text-rose-600">{errors.lastName}</p>}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-700">
            رقم الهاتف <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Phone className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-400" />
            <input
              type="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0550 12 34 56"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/40 py-2.5 pr-10 pl-3.5 text-right text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-200"
            />
          </div>
          {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            نوع التسجيل <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setType('citizen')}
              className={`flex items-start gap-3.5 rounded-2xl border-2 p-4 text-right transition ${
                type === 'citizen'
                  ? 'border-emerald-600 bg-emerald-50/80 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-emerald-300'
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  type === 'citizen'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                <User className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-base font-bold text-slate-900">مواطن</span>
                <span className="mt-0.5 block text-xs text-slate-500">
                  للمشاركة الفردية، فرز النفايات المنزلية، واختيار وسيلة النقل.
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setType('institution')}
              className={`flex items-start gap-3.5 rounded-2xl border-2 p-4 text-right transition ${
                type === 'institution'
                  ? 'border-emerald-600 bg-emerald-50/80 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-emerald-300'
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  type === 'institution'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                <Building2 className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-base font-bold text-slate-900">مؤسسة</span>
                <span className="mt-0.5 block text-xs text-slate-500">
                  للشركات والمحلات والإدارات (تعامل فردي أو عقد اتفاقية).
                </span>
              </div>
            </button>
          </div>
          {errors.type && <p className="mt-2 text-xs text-rose-600">{errors.type}</p>}
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700"
        >
          <span>متابعة التسجيل</span>
          <ArrowLeft className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
