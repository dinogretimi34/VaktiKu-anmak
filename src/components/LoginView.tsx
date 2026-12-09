import React, { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, Lock, QrCode, User, UserPlus } from 'lucide-react';
import heroMosqueImg from '../assets/images/namaz_hero_mosque_1796822438276.jpg';
import { getTodaysWisdom } from '../data/namazCurriculum';
import { DailyWisdom, UserAccount } from '../types';

interface LoginViewProps {
  wisdomPool: DailyWisdom[];
  onLogin: (username: string, password: string) => string | null;
  onRegisterStudent: (payload: {
    fullName: string;
    className: string;
    username: string;
    password: string;
  }) => string | null;
  onOpenQuickQr: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  wisdomPool,
  onLogin,
  onRegisterStudent,
  onOpenQuickQr,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState('5-A');
  const [error, setError] = useState<string | null>(null);

  const { wisdom } = getTodaysWisdom(wisdomPool, 0);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('giris') === 'ogrenci') {
        setUsername('ogrenci');
        setPassword('1234');
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (mode === 'login') {
      const err = onLogin(username.trim(), password.trim());
      if (err) setError(err);
    } else {
      if (!fullName.trim() || !username.trim() || !password.trim()) {
        setError('Lütfen tüm alanları doldurun.');
        return;
      }
      const err = onRegisterStudent({
        fullName: fullName.trim(),
        className: className.trim() || '5-A',
        username: username.trim().toLowerCase(),
        password: password.trim(),
      });
      if (err) setError(err);
    }
  };

  const quickFill = (role: UserAccount['role']) => {
    setMode('login');
    setError(null);
    if (role === 'student') {
      setUsername('ogrenci');
      setPassword('1234');
    } else {
      setUsername('ogretmen');
      setPassword('1234');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col justify-between">
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <span className="font-display text-lg font-bold tracking-tight text-teal-900 whitespace-nowrap shrink-0">
            5. Sınıf Namaz Atölyesi
          </span>
          <button
            type="button"
            onClick={onOpenQuickQr}
            className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-xs sm:text-sm font-medium text-slate-800 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <QrCode className="w-4 h-4 text-teal-800" />
            QR Kod ile Paylaş
          </button>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Hero Column */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl overflow-hidden flex flex-col justify-between">
            <div className="relative h-56 sm:h-72 w-full bg-teal-950 overflow-hidden">
              <img
                src={heroMosqueImg}
                alt="5. Sınıf Namaz Atölyesi cami avlusu illüstrasyonu"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent flex items-end p-6 sm:p-8">
                <div>
                  <p className="text-xs font-medium text-amber-200">
                    Din Kültürü ve Ahlak Bilgisi · 5. Sınıf
                  </p>
                  <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white text-balance">
                    Namaz İbadetini Öğren, Pekiştir ve Yazılıya Hazırlan
                  </h1>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-700">
                <div className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-3">
                  <strong className="block text-slate-900 font-semibold">
                    Konu Tekrarı
                  </strong>
                  <span className="text-slate-500">5 bölüm ve tablolar</span>
                </div>
                <div className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-3">
                  <strong className="block text-slate-900 font-semibold">
                    Ön & Son Test
                  </strong>
                  <span className="text-slate-500">Gelişim karşılaştırması</span>
                </div>
                <div className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-3">
                  <strong className="block text-slate-900 font-semibold">
                    Yazılı Provası
                  </strong>
                  <span className="text-slate-500">D/Y, boşluk ve klasik</span>
                </div>
                <div className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-3">
                  <strong className="block text-slate-900 font-semibold">
                    3 Eğitici Oyun
                  </strong>
                  <span className="text-slate-500">Eşleştirme ve yarışma</span>
                </div>
              </div>

              <div className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-4">
                <p className="text-xs font-semibold text-teal-800">
                  Bugünün Ayetinden Kısa Bir Hatırlatma
                </p>
                <p className="mt-1 text-sm text-slate-800 font-medium">
                  “{wisdom.ayahText}”
                </p>
                <p className="mt-1 text-xs text-slate-500">{wisdom.ayahSource}</p>
              </div>
            </div>
          </div>

          {/* Right Auth Column */}
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="inline-flex w-full p-1 rounded-xl bg-stone-100 border border-stone-200">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError(null);
                  }}
                  className={`flex-1 min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    mode === 'login'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Giriş Yap
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setError(null);
                  }}
                  className={`flex-1 min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    mode === 'register'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Öğrenci Kaydı
                </button>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-slate-900">
                  {mode === 'login'
                    ? 'Öğrenci veya Öğretmen Girişi'
                    : 'Yeni Öğrenci Hesabı Oluştur'}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {mode === 'login'
                    ? 'Kullanıcı adı ve şifrenle kendi paneline geç.'
                    : 'Sınıfınla birlikte ilerlemeni kaydetmek için hesap aç.'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'register' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="reg-name"
                        className="block text-xs font-medium text-slate-700 mb-1"
                      >
                        Ad Soyad
                      </label>
                      <input
                        id="reg-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ör. Yusuf Aydın"
                        className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-800"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="reg-class"
                        className="block text-xs font-medium text-slate-700 mb-1"
                      >
                        Sınıf
                      </label>
                      <input
                        id="reg-class"
                        type="text"
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                        placeholder="5-A"
                        className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-800"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="login-username"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Kullanıcı Adı
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="login-username"
                      type="text"
                      autoComplete="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="ogrenci veya ogretmen"
                      className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-800"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Şifre
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="login-password"
                      type="password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••"
                      className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-800"
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-teal-900 text-white text-sm font-semibold hover:bg-teal-800 transition-colors cursor-pointer"
                >
                  {mode === 'login' ? (
                    <>
                      <BookOpen className="w-4 h-4" />
                      Giriş Yap
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4" />
                      Kaydı Tamamla ve Başla
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="mt-6 pt-5 border-t border-stone-200 space-y-2.5">
              <p className="text-xs font-medium text-slate-500">
                Hızlı Deneme Hesapları (Şifre: <span className="font-mono">1234</span>)
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => quickFill('student')}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-stone-300 bg-[#FAF9F6] text-xs font-semibold text-slate-800 hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-teal-800" />
                  Örnek Öğrenci
                </button>
                <button
                  type="button"
                  onClick={() => quickFill('teacher')}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-stone-300 bg-[#FAF9F6] text-xs font-semibold text-slate-800 hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-amber-800" />
                  Örnek Öğretmen
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-stone-200 bg-white py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>5. Sınıf Din Kültürü ve Ahlak Bilgisi · Namaz Ünitesi</span>
          <span>Telefon, tablet ve masaüstü uyumlu çalışma portalı</span>
        </div>
      </footer>
    </div>
  );
};
