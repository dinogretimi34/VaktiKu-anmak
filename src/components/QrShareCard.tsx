import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Copy, Check, Download, Printer, Link2, Smartphone } from 'lucide-react';
import { downloadSingleIndexHtml } from '../utils/singleFileExport';
import { DailyWisdom, McqQuestion, WrittenQuestion } from '../types';

interface QrShareCardProps {
  isTeacher?: boolean;
  mcqs: McqQuestion[];
  written: WrittenQuestion[];
  wisdomPool: DailyWisdom[];
}

export const QrShareCard: React.FC<QrShareCardProps> = ({
  isTeacher = false,
  mcqs,
  written,
  wisdomPool,
}) => {
  const defaultBaseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://namaz-atolyesi.example.com';

  const [targetUrl, setTargetUrl] = useState(defaultBaseUrl);
  const [quickStudentMode, setQuickStudentMode] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [exportedHtml, setExportedHtml] = useState(false);

  const effectiveUrl = quickStudentMode
    ? `${targetUrl}${targetUrl.includes('?') ? '&' : '?'}giris=ogrenci`
    : targetUrl;

  useEffect(() => {
    let active = true;
    const qrApi =
      (QRCode as unknown as { default?: typeof QRCode }).default ?? QRCode;
    if (typeof qrApi?.toDataURL !== 'function') {
      setQrDataUrl('');
      return;
    }
    qrApi
      .toDataURL(effectiveUrl || defaultBaseUrl, {
        width: 320,
        margin: 2,
        color: {
          dark: '#0F172A',
          light: '#FFFFFF',
        },
        errorCorrectionLevel: 'M',
      })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [effectiveUrl, defaultBaseUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(effectiveUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleDownloadQrPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = '5-sinif-namaz-qr-kod.png';
    link.click();
  };

  const handleDownloadStandalone = () => {
    downloadSingleIndexHtml({ mcqs, written, wisdomPool });
    setExportedHtml(true);
    setTimeout(() => setExportedHtml(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-stone-200 pb-4">
        <h2 className="text-2xl font-semibold text-slate-900">
          QR Kod ile Giriş ve Paylaşım
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Öğrenciler veya misafirler telefon kamerasından QR kodu okutarak doğrudan giriş yapabilir.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
          <div className="bg-white border border-stone-200 rounded-xl p-4">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="5. Sınıf Namaz Atölyesi Giriş QR Kodu"
                className="w-56 h-56 sm:w-64 sm:h-64 object-contain"
              />
            ) : (
              <div className="w-56 h-56 flex items-center justify-center text-sm text-slate-500">
                QR kod oluşturuluyor...
              </div>
            )}
          </div>
          <p className="mt-4 text-sm font-semibold text-slate-900">
            5. Sınıf Namaz Atölyesi
          </p>
          <p className="mt-1 text-xs text-slate-500 max-w-xs break-all">
            {effectiveUrl}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={handleDownloadQrPng}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-900 text-white text-sm font-medium hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              QR Görseli İndir
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-stone-300 bg-white text-slate-800 text-sm font-medium hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer no-print"
            >
              <Printer className="w-4 h-4" />
              Sınıf Afişi Yazdır
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Smartphone className="w-5 h-5 text-teal-800 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Bağlantı Ayarları
                </h3>
                <p className="text-sm text-slate-600">
                  Uygulamanın güncel adresi otomatik alınır. Paylaşım bağlantınız farklıysa aşağıdan düzenleyebilirsiniz.
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="qr-target-url"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Giriş Bağlantısı (URL)
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Link2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="qr-target-url"
                    type="url"
                    value={targetUrl}
                    onChange={(e) => setTargetUrl(e.target.value)}
                    className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-xl border border-stone-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-800"
                    placeholder="https://..."
                  />
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-stone-300 bg-stone-50 text-slate-800 text-sm font-medium hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-700" />
                      Kopyalandı
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Bağlantıyı Kopyala
                    </>
                  )}
                </button>
              </div>
            </div>

            <label className="flex items-start gap-3 p-3.5 rounded-xl border border-stone-200 bg-[#FAF9F6] cursor-pointer">
              <input
                type="checkbox"
                checked={quickStudentMode}
                onChange={(e) => setQuickStudentMode(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-stone-300 text-teal-800 focus:ring-teal-800"
              />
              <span className="text-sm text-slate-700">
                <strong className="font-semibold text-slate-900">
                  Öğrenci giriş bilgilerini ön doldur
                </strong>
                <span className="block text-xs text-slate-500 mt-0.5">
                  QR kodu okutan kişiye örnek öğrenci kullanıcı adı ve şifresi otomatik önerilir.
                </span>
              </span>
            </label>
          </div>

          <div className="border-t border-stone-200 pt-5 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">
              Tek Dosya (index.html) Olarak İndir
            </h3>
            <p className="text-sm text-slate-600">
              {isTeacher
                ? 'Hazırladığınız güncel sorular ve günlük ayet-hadis havuzu dahil tüm uygulamayı tek bir bağımsız index.html dosyası olarak indirip öğrencilerle paylaşabilirsiniz.'
                : 'Uygulamayı internet gerektirmeden telefon veya bilgisayarda açmak için tek bir index.html dosyası olarak indirebilirsiniz.'}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDownloadStandalone}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {exportedHtml
                  ? 'index.html İndirildi'
                  : 'Tek Dosya index.html İndir'}
              </button>
              <span className="text-xs text-slate-500">
                Telefon ve masaüstü tarayıcılarıyla tam uyumlu
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
