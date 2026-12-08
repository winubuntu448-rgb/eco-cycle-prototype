import { useState } from 'react';
import { CheckCircle2, Compass, Loader2, MapPin, Navigation } from 'lucide-react';
import { WILAYAS_SAMPLE } from '../data/content';
import type { LocationData } from '../types/app';

interface LocationPickerProps {
  value: LocationData;
  onChange: (next: LocationData) => void;
  errors?: {
    wilaya?: string;
    commune?: string;
    neighborhood?: string;
  };
}

export function LocationPicker({ value, onChange, errors }: LocationPickerProps) {
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);

  const handleRequestGps = () => {
    setGpsError(null);
    if (!('geolocation' in navigator)) {
      setGpsError('المتصفح الحالي لا يدعم خدمة تحديد الموقع الجغرافي (GPS). يرجى الإدخال يدوياً.');
      return;
    }

    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = Number(position.coords.latitude.toFixed(5));
        const lng = Number(position.coords.longitude.toFixed(5));
        onChange({
          ...value,
          mode: 'gps',
          latitude: lat,
          longitude: lng,
          gpsAddressNote: `إحداثيات GPS مؤكدة (${lat}, ${lng})`,
          wilaya: value.wilaya || 'الجزائر',
          commune: value.commune || 'الجزائر الوسطى',
          neighborhood: value.neighborhood || 'حي محدد تلقائياً',
        });
        setGpsLoading(false);
      },
      (err) => {
        setGpsLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setGpsError('تم رفض إذن الوصول إلى الموقع. يمكنك تفعيل الإذن أو إدخال الموقع يدوياً أدناه.');
        } else {
          setGpsError('تعذر الحصول على إشارة GPS حالياً. يرجى إدخال الولاية والبلدية والحي يدوياً.');
        }
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 30000 },
    );
  };

  return (
    <div className="space-y-4 rounded-2xl border border-emerald-100 bg-emerald-50/40 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <MapPin className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-base font-bold text-slate-900">تحديد الموقع</h3>
            <p className="text-xs text-slate-500">اختر التحديد التلقائي عبر GPS أو الإدخال اليدوي</p>
          </div>
        </div>

        <div className="flex rounded-xl bg-white p-1 shadow-xs ring-1 ring-slate-200">
          <button
            type="button"
            onClick={() => onChange({ ...value, mode: 'gps' })}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              value.mode === 'gps'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-emerald-700'
            }`}
          >
            تلقائي (GPS)
          </button>
          <button
            type="button"
            onClick={() => onChange({ ...value, mode: 'manual' })}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              value.mode === 'manual'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-emerald-700'
            }`}
          >
            إدخال يدوي
          </button>
        </div>
      </div>

      {value.mode === 'gps' && (
        <div className="rounded-xl border border-emerald-200 bg-white p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5 text-sm text-slate-700">
              <Compass className="h-5 w-5 shrink-0 text-emerald-600" />
              <span>
                {value.latitude && value.longitude
                  ? `تم التقاط موقعك بنجاح: ${value.latitude}، ${value.longitude}`
                  : 'اضغط على الزر لطلب إذن المتصفح وتحديد موقعك تلقائياً'}
              </span>
            </div>
            <button
              type="button"
              onClick={handleRequestGps}
              disabled={gpsLoading}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-700 disabled:opacity-60"
            >
              {gpsLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  جاري تحديد الموقع...
                </>
              ) : (
                <>
                  <Navigation className="h-4 w-4" />
                  تحديد موقعي الآن
                </>
              )}
            </button>
          </div>

          {value.latitude && value.longitude && (
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>{value.gpsAddressNote} — يمكنك مراجعة أو تعديل الحقول أدناه.</span>
            </div>
          )}

          {gpsError && (
            <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800 ring-1 ring-amber-200">
              {gpsError}
            </p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            الولاية <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            list="wilayas-list"
            value={value.wilaya}
            onChange={(e) => onChange({ ...value, wilaya: e.target.value })}
            placeholder="مثال: الجزائر"
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          />
          <datalist id="wilayas-list">
            {WILAYAS_SAMPLE.map((w) => (
              <option key={w} value={w} />
            ))}
          </datalist>
          {errors?.wilaya && <p className="mt-1 text-xs text-rose-600">{errors.wilaya}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            البلدية <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={value.commune}
            onChange={(e) => onChange({ ...value, commune: e.target.value })}
            placeholder="مثال: باب الزوار"
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          />
          {errors?.commune && <p className="mt-1 text-xs text-rose-600">{errors.commune}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            الحي <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={value.neighborhood}
            onChange={(e) => onChange({ ...value, neighborhood: e.target.value })}
            placeholder="مثال: حي 5 جويلية"
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          />
          {errors?.neighborhood && (
            <p className="mt-1 text-xs text-rose-600">{errors.neighborhood}</p>
          )}
        </div>
      </div>
    </div>
  );
}
