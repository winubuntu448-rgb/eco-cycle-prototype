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
    <div className="space-y-4 rounded-2xl border border-[#0F5C45]/15 bg-[#F6F3EA]/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F5C45]/10 text-[#0F5C45]">
            <MapPin className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-base font-bold text-[#14261F]">الموقع</h3>
            <p className="text-xs text-[#14261F]/65">
              تحديد آلي (GPS) أو كتابة العنوان يدوياً (الولاية، البلدية، الحي)
            </p>
          </div>
        </div>

        <div className="flex rounded-xl bg-white p-1 shadow-xs ring-1 ring-[#0F5C45]/15">
          <button
            type="button"
            onClick={() => onChange({ ...value, mode: 'gps' })}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              value.mode === 'gps'
                ? 'bg-[#0F5C45] text-white shadow-xs'
                : 'text-[#14261F]/70 hover:text-[#0F5C45]'
            }`}
          >
            تحديد آلي (GPS)
          </button>
          <button
            type="button"
            onClick={() => onChange({ ...value, mode: 'manual' })}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              value.mode === 'manual'
                ? 'bg-[#0F5C45] text-white shadow-xs'
                : 'text-[#14261F]/70 hover:text-[#0F5C45]'
            }`}
          >
            إدخال يدوي
          </button>
        </div>
      </div>

      {value.mode === 'gps' && (
        <div className="rounded-xl border border-[#7AC143]/40 bg-white p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5 text-sm text-[#14261F]">
              <Compass className="h-5 w-5 shrink-0 text-[#0F5C45]" />
              <span>
                {value.latitude && value.longitude
                  ? `تم التقاط موقعك بنجاح: ${value.latitude}، ${value.longitude}`
                  : 'اضغط على الزر لتحديد موقعك تلقائياً عبر المتصفح'}
              </span>
            </div>
            <button
              type="button"
              onClick={handleRequestGps}
              disabled={gpsLoading}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0F5C45] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#0c4b38] disabled:opacity-60"
            >
              {gpsLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  جاري تحديد الموقع...
                </>
              ) : (
                <>
                  <Navigation className="h-4 w-4" />
                  تحديد موقعي تلقائياً
                </>
              )}
            </button>
          </div>

          {value.latitude && value.longitude && (
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#7AC143]/15 px-3 py-2 text-xs font-semibold text-[#0F5C45]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F5C45]" />
              <span>{value.gpsAddressNote} — يمكنك مراجعة أو تعديل الحقول أدناه.</span>
            </div>
          )}

          {gpsError && (
            <p className="mt-3 rounded-lg bg-[#E9A23B]/15 px-3 py-2 text-xs font-medium text-[#14261F] ring-1 ring-[#E9A23B]/40">
              {gpsError}
            </p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#14261F]">
            الولاية <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            list="wilayas-list"
            value={value.wilaya}
            onChange={(e) => onChange({ ...value, wilaya: e.target.value })}
            placeholder="مثال: ورقلة"
            className="w-full rounded-xl border border-[#0F5C45]/20 bg-white px-3.5 py-2.5 text-sm text-[#14261F] outline-none transition focus:border-[#0F5C45] focus:ring-2 focus:ring-[#7AC143]/30"
          />
          <datalist id="wilayas-list">
            {WILAYAS_SAMPLE.map((w) => (
              <option key={w} value={w} />
            ))}
          </datalist>
          {errors?.wilaya && <p className="mt-1 text-xs text-rose-600">{errors.wilaya}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[#14261F]">
            البلدية <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={value.commune}
            onChange={(e) => onChange({ ...value, commune: e.target.value })}
            placeholder="مثال: ورقلة"
            className="w-full rounded-xl border border-[#0F5C45]/20 bg-white px-3.5 py-2.5 text-sm text-[#14261F] outline-none transition focus:border-[#0F5C45] focus:ring-2 focus:ring-[#7AC143]/30"
          />
          {errors?.commune && <p className="mt-1 text-xs text-rose-600">{errors.commune}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[#14261F]">
            الحي <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={value.neighborhood}
            onChange={(e) => onChange({ ...value, neighborhood: e.target.value })}
            placeholder="مثال: حي النصر"
            className="w-full rounded-xl border border-[#0F5C45]/20 bg-white px-3.5 py-2.5 text-sm text-[#14261F] outline-none transition focus:border-[#0F5C45] focus:ring-2 focus:ring-[#7AC143]/30"
          />
          {errors?.neighborhood && (
            <p className="mt-1 text-xs text-rose-600">{errors.neighborhood}</p>
          )}
        </div>
      </div>
    </div>
  );
}
