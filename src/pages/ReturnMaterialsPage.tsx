import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  Cpu,
  FileBox,
  Layers,
  Package,
  Plus,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Trash2,
  Upload,
  UserCheck,
  Wine,
  Wrench,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { MATERIAL_OPTIONS } from '../data/content';
import type { MaterialReturnRecord, MaterialType } from '../types/app';

type FlowStage = 'capture' | 'classify_step1' | 'classify_step2' | 'classify_step3' | 'success';

const MATERIAL_ICONS: Record<MaterialType, typeof Package> = {
  plastic: Package,
  paper: FileBox,
  glass: Wine,
  metals: Wrench,
  electronics: Cpu,
  other: Layers,
};

export function ReturnMaterialsPage() {
  const { registeredAccount, materialReturns, addMaterialReturn } = useAppState();

  const [stage, setStage] = useState<FlowStage>('capture');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);

  // Camera state
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Classification state (Screen 7)
  const [primaryMaterial, setPrimaryMaterial] = useState<MaterialType | null>(null);
  const [isMixed, setIsMixed] = useState<boolean | null>(null);
  const [mixedMaterials, setMixedMaterials] = useState<MaterialType[]>([]);
  const [customMixedMaterials, setCustomMixedMaterials] = useState<string[]>([]);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customInputText, setCustomInputText] = useState('');
  const [classificationError, setClassificationError] = useState<string | null>(null);
  const [lastSavedRecord, setLastSavedRecord] = useState<MaterialReturnRecord | null>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const handleOpenCamera = async () => {
    setCameraError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError(
        'الكاميرا غير مدعومة في هذا المتصفح أو السياق. يمكنك اختيار صورة من الجهاز مباشرة.',
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      });
    } catch {
      setCameraError(
        'تعذر الوصول إلى الكاميرا (ربما تم رفض الإذن أو لا توجد كاميرا متصلة). يمكنك اختيار صورة من الجهاز.',
      );
    }
  };

  const handleCapturePhoto = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    setPhotoDataUrl(dataUrl);
    stopCamera();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoDataUrl(reader.result);
        stopCamera();
        setCameraError(null);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleProceedToClassification = () => {
    if (!photoDataUrl) {
      setCameraError('يرجى التقاط صورة أو اختيار صورة من الجهاز قبل الانتقال لمرحلة التصنيف.');
      return;
    }
    setClassificationError(null);
    setStage('classify_step1');
  };

  const handleStep1Next = () => {
    if (!primaryMaterial) {
      setClassificationError('يرجى اختيار نوع المادة التي صورتها للمتابعة.');
      return;
    }
    setClassificationError(null);
    setStage('classify_step2');
  };

  const saveReturnRecord = (mixedFlag: boolean, selectedMixed: MaterialType[], customList: string[]) => {
    if (!photoDataUrl || !primaryMaterial) return;
    const basePoints =
      MATERIAL_OPTIONS.find((m) => m.id === primaryMaterial)?.pointsPerUnit ?? 20;
    const earnedPoints = mixedFlag ? Math.round(basePoints * 0.8) : basePoints;

    const record: MaterialReturnRecord = {
      id: `RET-${Date.now().toString().slice(-6)}`,
      photoDataUrl,
      primaryMaterial,
      isMixed: mixedFlag,
      mixedMaterials: mixedFlag ? selectedMixed : [],
      customMixedMaterials: mixedFlag ? customList : [],
      createdAt: new Date().toISOString(),
      submittedBy: registeredAccount
        ? registeredAccount.type === 'citizen'
          ? `${registeredAccount.firstName} ${registeredAccount.lastName}`
          : registeredAccount.institutionName
        : 'زائر تجريبي',
      submittedRole: registeredAccount?.type,
      estimatedPoints: earnedPoints,
    };

    addMaterialReturn(record);
    setLastSavedRecord(record);
    setStage('success');
  };

  const handleSelectMixedOption = (choice: boolean) => {
    setIsMixed(choice);
    setClassificationError(null);
    if (!choice) {
      // إذا اختار المستخدم لا، يتم الانتقال مباشرة إلى تأكيد وحفظ البيانات
      saveReturnRecord(false, [], []);
    } else {
      // إذا اختار نعم، تظهر النافذة الثالثة
      setStage('classify_step3');
    }
  };

  const toggleMixedMaterial = (mat: MaterialType) => {
    setClassificationError(null);
    setMixedMaterials((prev) =>
      prev.includes(mat) ? prev.filter((item) => item !== mat) : [...prev, mat],
    );
  };

  const handleAddCustomMixed = () => {
    const trimmed = customInputText.trim();
    if (!trimmed) return;
    if (!customMixedMaterials.includes(trimmed)) {
      setCustomMixedMaterials((prev) => [...prev, trimmed]);
    }
    setCustomInputText('');
    setShowCustomInput(false);
    setClassificationError(null);
  };

  const handleStep3Confirm = () => {
    if (mixedMaterials.length === 0 && customMixedMaterials.length === 0) {
      setClassificationError('يرجى اختيار مادة واحدة على الأقل مخلوطة بمادتك أو إضافتها.');
      return;
    }
    saveReturnRecord(true, mixedMaterials, customMixedMaterials);
  };

  const resetFlow = () => {
    setPhotoDataUrl(null);
    setPrimaryMaterial(null);
    setIsMixed(null);
    setMixedMaterials([]);
    setCustomMixedMaterials([]);
    setShowCustomInput(false);
    setCustomInputText('');
    setClassificationError(null);
    setLastSavedRecord(null);
    setStage('capture');
  };

  const getMaterialLabel = (id: MaterialType) =>
    MATERIAL_OPTIONS.find((m) => m.id === id)?.label ?? id;

  return (
    <div className="animate-fade-up mx-auto max-w-4xl space-y-8">
      {/* Header & Account Link */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#0F5C45]/10 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F5C45]/10 px-3.5 py-1 text-xs font-bold text-[#0F5C45]">
            <Camera className="h-3.5 w-3.5" />
            {stage === 'capture' ? 'المرحلة 1: التصوير' : 'المرحلة 2: تصنيف المواد'}
          </span>
          <h1 className="mt-2 font-[Cairo] text-2xl font-extrabold text-[#14261F] sm:text-3xl">
            إرجاع المواد
          </h1>
          <p className="mt-1 text-sm text-[#14261F]/70">
            صوّر المواد التي تريد إرجاعها — اضغط لفتح الكاميرا والتقاط الصورة أو اختر صورة من
            جهازك.
          </p>
        </div>

        {registeredAccount ? (
          <div className="flex items-center gap-2.5 rounded-2xl border border-[#7AC143]/50 bg-[#F6F3EA] px-4 py-2.5 text-xs font-bold text-[#0F5C45]">
            <UserCheck className="h-4 w-4 text-[#0F5C45]" />
            <div>
              <span className="block text-[11px] text-[#0F5C45]/75">مرتبط بالحساب المسجل:</span>
              <span>
                {registeredAccount.type === 'citizen'
                  ? `${registeredAccount.firstName} ${registeredAccount.lastName} (مواطن)`
                  : `${registeredAccount.institutionName} (مؤسسة)`}
              </span>
            </div>
          </div>
        ) : (
          <Link
            to="/register"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#E9A23B] px-4 py-2.5 text-xs font-extrabold text-[#14261F] hover:brightness-95"
          >
            <span>سجّل حسابك لربط النقاط</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {/* Screen 6: Photo Capture */}
      {stage === 'capture' && (
        <div className="space-y-6 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 p-4 text-center">
            {cameraActive ? (
              <div className="w-full space-y-4">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="mx-auto max-h-[380px] w-full rounded-2xl bg-slate-900 object-cover"
                />
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleCapturePhoto}
                    className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-emerald-700"
                  >
                    <Camera className="h-4 w-4" />
                    <span>التقاط الصورة الآن</span>
                  </button>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    إيقاف الكاميرا
                  </button>
                </div>
              </div>
            ) : photoDataUrl ? (
              <div className="w-full space-y-4">
                <img
                  src={photoDataUrl}
                  alt="معاينة المادة المصورة"
                  className="mx-auto max-h-[360px] rounded-2xl border border-emerald-200 object-contain shadow-sm"
                />
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    تم تجهيز الصورة بنجاح
                  </span>
                  <button
                    type="button"
                    onClick={() => setPhotoDataUrl(null)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>إزالة وإعادة التصوير</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-w-md space-y-3 py-8">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <Camera className="h-8 w-8" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">منطقة التقاط صورة المادة</h2>
                <p className="text-xs leading-relaxed text-slate-500">
                  استخدم كاميرا الجهاز لالتقاط صورة واضحة للمادة المراد إرجاعها، أو اختر صورة جاهزة
                  من جهازك.
                </p>
              </div>
            )}
          </div>

          {cameraError && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs font-medium text-amber-900">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>{cameraError}</span>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleOpenCamera}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700"
              >
                <Camera className="h-4 w-4" />
                <span>فتح الكاميرا</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-800 hover:bg-emerald-100"
              >
                <Upload className="h-4 w-4" />
                <span>اختيار صورة من الجهاز</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleProceedToClassification}
              disabled={!photoDataUrl}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
            >
              <span>الانتقال إلى مرحلة تصنيف المواد</span>
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Screen 7 - Window 1: Material Type */}
      {stage === 'classify_step1' && (
        <div className="animate-scale-in space-y-6 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              {photoDataUrl && (
                <img
                  src={photoDataUrl}
                  alt="المادة المصورة"
                  className="h-14 w-14 rounded-xl border border-emerald-200 object-cover"
                />
              )}
              <div>
                <span className="text-xs font-bold text-emerald-700">النافذة 1 من 3</span>
                <h2 className="text-xl font-extrabold text-slate-900">
                  ما نوع المادة التي صورتها؟
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStage('capture')}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <ArrowRight className="h-3.5 w-3.5" />
              <span>تغيير الصورة</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MATERIAL_OPTIONS.map((mat) => {
              const Icon = MATERIAL_ICONS[mat.id];
              const active = primaryMaterial === mat.id;
              return (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => {
                    setPrimaryMaterial(mat.id);
                    setClassificationError(null);
                  }}
                  className={`flex flex-col items-start gap-2.5 rounded-2xl border-2 p-4 text-right transition ${
                    active
                      ? 'border-emerald-600 bg-emerald-50/70 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-emerald-300'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        active ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                      +{mat.pointsPerUnit} نقطة
                    </span>
                  </div>
                  <div>
                    <span className="block text-base font-bold text-slate-900">{mat.label}</span>
                    <span className="mt-0.5 block text-xs text-slate-500">{mat.description}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {classificationError && (
            <p className="text-xs font-semibold text-rose-600">{classificationError}</p>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleStep1Next}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-8 py-3 text-sm font-bold text-white shadow-md hover:bg-emerald-700"
            >
              <span>التالي</span>
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Screen 7 - Window 2: Is Material Mixed? */}
      {stage === 'classify_step2' && (
        <div className="animate-scale-in space-y-6 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold text-emerald-700">النافذة 2 من 3</span>
              <h2 className="text-xl font-extrabold text-slate-900">
                هل المادة مخلوطة بمواد أخرى؟
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                المادة الأساسية المختارة:{' '}
                <strong className="text-emerald-700">
                  {primaryMaterial ? getMaterialLabel(primaryMaterial) : ''}
                </strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStage('classify_step1')}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <ArrowRight className="h-3.5 w-3.5" />
              <span>السابق</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleSelectMixedOption(true)}
              className={`group flex flex-col items-center justify-center gap-3 rounded-3xl border-2 p-8 text-center transition hover:border-emerald-500 hover:bg-emerald-50/50 ${
                isMixed === true
                  ? 'border-emerald-600 bg-emerald-50'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 transition group-hover:scale-105">
                <Layers className="h-7 w-7" />
              </span>
              <div>
                <span className="block text-xl font-extrabold text-slate-900">نعم</span>
                <span className="mt-1 block text-xs text-slate-500">
                  المادة مخلوطة بمواد أخرى (سيتم تحديد المواد المخلوطة في الخطوة التالية)
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleSelectMixedOption(false)}
              className={`group flex flex-col items-center justify-center gap-3 rounded-3xl border-2 p-8 text-center transition hover:border-emerald-500 hover:bg-emerald-50/50 ${
                isMixed === false
                  ? 'border-emerald-600 bg-emerald-50'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 transition group-hover:scale-105">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <div>
                <span className="block text-xl font-extrabold text-slate-900">لا</span>
                <span className="mt-1 block text-xs text-slate-500">
                  المادة مفروزة ونقية — تأكيد وحفظ البيانات مباشرة
                </span>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Screen 7 - Window 3: Mixed Materials Selection */}
      {stage === 'classify_step3' && (
        <div className="animate-scale-in space-y-6 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold text-emerald-700">النافذة 3 من 3</span>
              <h2 className="text-xl font-extrabold text-slate-900">اختر المادة المخلوطة بمادتك</h2>
              <p className="mt-1 text-xs text-slate-500">
                يمكنك اختيار أكثر من مادة مخلوطة أو إضافة مادة أخرى يدوياً.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStage('classify_step2')}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <ArrowRight className="h-3.5 w-3.5" />
              <span>السابق</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {MATERIAL_OPTIONS.map((mat) => {
              const selected = mixedMaterials.includes(mat.id);
              const Icon = MATERIAL_ICONS[mat.id];
              return (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => toggleMixedMaterial(mat.id)}
                  className={`flex items-center justify-between gap-2 rounded-2xl border-2 p-3.5 text-right transition ${
                    selected
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className={`h-5 w-5 shrink-0 ${
                        selected ? 'text-emerald-600' : 'text-slate-400'
                      }`}
                    />
                    <span className="text-sm font-bold">{mat.label}</span>
                  </div>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                      selected
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {selected && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Custom Mixed Materials List + "+ إضافة مادة أخرى" */}
          <div className="space-y-3">
            {customMixedMaterials.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {customMixedMaterials.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800"
                  >
                    <span>{item}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setCustomMixedMaterials((prev) => prev.filter((x) => x !== item))
                      }
                      className="text-emerald-600 hover:text-rose-600"
                      aria-label={`حذف ${item}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}

            {showCustomInput ? (
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-3">
                <input
                  type="text"
                  value={customInputText}
                  onChange={(e) => setCustomInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddCustomMixed();
                    }
                  }}
                  placeholder="اكتب اسم المادة المخلوطة (مثال: خشب، قماش...)"
                  className="min-w-[200px] flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-emerald-500"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={handleAddCustomMixed}
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  إضافة
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowCustomInput(false);
                    setCustomInputText('');
                  }}
                  className="rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  إلغاء
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowCustomInput(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-emerald-400 bg-emerald-50/40 px-4 py-2 text-xs font-bold text-emerald-800 transition hover:bg-emerald-100"
              >
                <Plus className="h-4 w-4" />
                <span>إضافة مادة أخرى</span>
              </button>
            )}
          </div>

          {classificationError && (
            <p className="text-xs font-semibold text-rose-600">{classificationError}</p>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleStep3Confirm}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-8 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>تأكيد وحفظ</span>
            </button>
          </div>
        </div>
      )}

      {/* Success Message */}
      {stage === 'success' && lastSavedRecord && (
        <div className="animate-scale-in rounded-3xl border border-emerald-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h2 className="mt-4 font-[Cairo] text-2xl font-extrabold text-[#14261F]">
            تم تسجيل طلبك، شكراً لمساهمتك!
          </h2>
          <p className="mt-1.5 text-sm text-[#14261F]/70">
            موادك صارت نقاطاً — رقم العملية:{' '}
            <strong className="text-[#0F5C45]">{lastSavedRecord.id}</strong> — تم إضافة{' '}
            <strong className="text-[#0F5C45]">+{lastSavedRecord.estimatedPoints} نقطة</strong> إلى
            رصيدك.
          </p>

          <div className="mx-auto mt-6 flex max-w-lg flex-col items-center gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 text-right sm:flex-row">
            <img
              src={lastSavedRecord.photoDataUrl}
              alt="صورة المادة المحفوظة"
              className="h-24 w-24 shrink-0 rounded-xl border border-emerald-200 object-cover"
            />
            <div className="w-full space-y-1.5 text-xs text-slate-700">
              <p>
                <strong className="text-slate-900">نوع المادة:</strong>{' '}
                {getMaterialLabel(lastSavedRecord.primaryMaterial)}
              </p>
              <p>
                <strong className="text-slate-900">حالة الخلط:</strong>{' '}
                {lastSavedRecord.isMixed ? 'مخلوطة بمواد أخرى' : 'غير مخلوطة (مفروزة)'}
              </p>
              {lastSavedRecord.isMixed && (
                <p>
                  <strong className="text-slate-900">المواد المخلوطة:</strong>{' '}
                  {[
                    ...lastSavedRecord.mixedMaterials.map(getMaterialLabel),
                    ...lastSavedRecord.customMixedMaterials,
                  ].join('، ')}
                </p>
              )}
              <p>
                <strong className="text-slate-900">صاحب العملية:</strong>{' '}
                {lastSavedRecord.submittedBy}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetFlow}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700"
            >
              <RefreshCw className="h-4 w-4" />
              <span>إرجاع مادة جديدة</span>
            </button>
            <Link
              to="/rewards"
              className="inline-flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-800 hover:bg-emerald-100"
            >
              <Sparkles className="h-4 w-4" />
              <span>عرض المكافآت</span>
            </Link>
          </div>
        </div>
      )}

      {/* Recent Saved Returns History */}
      {materialReturns.length > 0 && (
        <div className="space-y-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900">
              سجل عمليات الإرجاع المحفوظة ({materialReturns.length})
            </h3>
            <span className="text-xs text-slate-500">محفوظة محلياً في المتصفح</span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {materialReturns.slice(0, 4).map((rec) => (
              <div
                key={rec.id}
                className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3"
              >
                <img
                  src={rec.photoDataUrl}
                  alt={getMaterialLabel(rec.primaryMaterial)}
                  className="h-14 w-14 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">
                      {getMaterialLabel(rec.primaryMaterial)}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      +{rec.estimatedPoints} نقطة
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-slate-500">
                    {rec.isMixed
                      ? `مخلوطة مع: ${[
                          ...rec.mixedMaterials.map(getMaterialLabel),
                          ...rec.customMixedMaterials,
                        ].join('، ')}`
                      : 'مادة نقية غير مخلوطة'}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-400">
                    {rec.id} • {rec.submittedBy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
