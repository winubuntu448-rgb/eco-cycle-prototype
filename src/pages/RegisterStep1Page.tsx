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
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F5C45]/10 px-3.5 py-1 text-xs font-bold text-[#0F5C45]">
          <UserPlus className="h-3.5 w-3.5" />
          التسجيل — الخطوة 1 من 2
        </span>
        <h1 className="mt-3 font-[Cairo] text-3xl font-extrabold text-[#14261F]">إنشاء حساب</h1>
        <p className="mt-2 text-sm text-[#14261F]/70">
          أدخل معلوماتك الأساسية واختر نوع التسجيل للمتابعة.
        </p>
      </div>

      {registeredAccount && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#7AC143]/50 bg-white px-4 py-3 text-xs font-semibold text-[#0F5C45]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7AC143]" />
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
        className="space-y-6 rounded-3xl border border-[#0F5C45]/10 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#14261F]">
              الاسم <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-[#14261F]/40" />
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="أدخل الاسم"
                className="w-full rounded-xl border border-[#0F5C45]/20 bg-[#F6F3EA]/40 py-2.5 pr-10 pl-3.5 text-sm outline-none transition focus:border-[#0F5C45] focus:bg-white focus:ring-2 focus:ring-[#7AC143]/30"
              />
            </div>
            {errors.firstName && <p className="mt-1 text-xs text-rose-600">{errors.firstName}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#14261F]">
              اللقب <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-[#14261F]/40" />
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="أدخل اللقب"
                className="w-full rounded-xl border border-[#0F5C45]/20 bg-[#F6F3EA]/40 py-2.5 pr-10 pl-3.5 text-sm outline-none transition focus:border-[#0F5C45] focus:bg-white focus:ring-2 focus:ring-[#7AC143]/30"
              />
            </div>
            {errors.lastName && <p className="mt-1 text-xs text-rose-600">{errors.lastName}</p>}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-bold text-[#14261F]">
            رقم الهاتف <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Phone className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-[#14261F]/40" />
            <input
              type="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="05 XX XX XX XX"
              className="w-full rounded-xl border border-[#0F5C45]/20 bg-[#F6F3EA]/40 py-2.5 pr-10 pl-3.5 text-right text-sm outline-none transition focus:border-[#0F5C45] focus:bg-white focus:ring-2 focus:ring-[#7AC143]/30"
            />
          </div>
          {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-[#14261F]">
            اختر نوع التسجيل <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setType('citizen')}
              className={`flex items-start gap-3.5 rounded-2xl border-2 p-4 text-right transition ${
                type === 'citizen'
                  ? 'border-[#0F5C45] bg-[#0F5C45]/5 shadow-xs'
                  : 'border-[#0F5C45]/15 bg-white hover:border-[#7AC143]'
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  type === 'citizen'
                    ? 'bg-[#0F5C45] text-white'
                    : 'bg-[#F6F3EA] text-[#0F5C45]'
                }`}
              >
                <User className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-base font-bold text-[#14261F]">مواطن</span>
                <span className="mt-0.5 block text-xs text-[#14261F]/65">
                  للمشاركة الفردية، فرز النفايات المنزلية، واختيار وسيلة النقل.
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setType('institution')}
              className={`flex items-start gap-3.5 rounded-2xl border-2 p-4 text-right transition ${
                type === 'institution'
                  ? 'border-[#0F5C45] bg-[#0F5C45]/5 shadow-xs'
                  : 'border-[#0F5C45]/15 bg-white hover:border-[#7AC143]'
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  type === 'institution'
                    ? 'bg-[#0F5C45] text-white'
                    : 'bg-[#F6F3EA] text-[#0F5C45]'
                }`}
              >
                <Building2 className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-base font-bold text-[#14261F]">مؤسسة</span>
                <span className="mt-0.5 block text-xs text-[#14261F]/65">
                  للشركات والمحلات والإدارات (تعامل فردي أو عقد اتفاقية).
                </span>
              </div>
            </button>
          </div>
          {errors.type && <p className="mt-2 text-xs text-rose-600">{errors.type}</p>}
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E9A23B] px-6 py-3.5 text-sm font-extrabold text-[#14261F] shadow-sm transition hover:brightness-95"
        >
          <span>متابعة</span>
          <ArrowLeft className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
