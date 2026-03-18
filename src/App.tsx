import { useState, useEffect } from 'react';

type Language = 'ar' | 'en' | 'ku';

interface Translations {
  greeting: string;
  announcement: string;
  downloadInstruction: string;
  mainApp: string;
  offlinePrinter: string;
  note: string;
  noteContent: string;
  warning: string;
  warningContent: string;
  reassurance: string;
  reassuranceContent: string;
  updateDetails: string;
  updateDetailsText: string;
  support: string;
  wishYou: string;
}

const translations: Record<Language, Translations> = {
  ar: {
    greeting: 'تحية طيبة،',
    announcement: 'نود إعلامكم بتوفر تحديث جديد لتطبيق Dentro، ويتطلب هذا التحديث إعادة تثبيت التطبيق باستخدام النسخة الجديدة.',
    downloadInstruction: 'يرجى تحميل التطبيق وإعادة تثبيته من خلال الروابط التالية:',
    mainApp: 'التطبيق الأساسي',
    offlinePrinter: 'تطبيق الطباعة بدون انترنت',
    note: 'ملاحظة هامة',
    noteContent: 'يمكنكم تسجيل الدخول بعد التثبيت باستخدام نفس بيانات تسجيل الدخول السابقة دون أي تغيير.',
    warning: 'تنبيه',
    warningContent: 'سيتم إيقاف عمل النسخة القديمة من التطبيق، لذلك يُرجى تثبيت النسخة الجديدة لضمان استمرار الاستخدام بشكل طبيعي.',
    reassurance: 'اطمئنوا',
    reassuranceContent: 'جميع بيانات المستخدمين محفوظة بالكامل ولم يحدث أي فقدان للبيانات.',
    updateDetails: 'تفاصيل التحديث',
    updateDetailsText: 'للاطلاع على تفاصيل التحديث الجديد:',
    support: 'في حال احتجتم أي مساعدة أثناء عملية التثبيت، يسعدنا دعمكم في أي وقت.',
    wishYou: 'نتمنى لكم تجربة موفقة'
  },
  en: {
    greeting: 'Greetings,',
    announcement: 'We would like to inform you that a new update for Dentro is available, and this update requires reinstalling the application using the new version.',
    downloadInstruction: 'Please download and reinstall the application from the following links:',
    mainApp: 'Main Application',
    offlinePrinter: 'Offline Printing App',
    note: 'Important Note',
    noteContent: 'You can log in after installation using the same previous login credentials without any changes.',
    warning: 'Warning',
    warningContent: 'The old version of the application will be discontinued, so please install the new version to ensure continued normal use.',
    reassurance: 'Rest Assured',
    reassuranceContent: 'All user data is fully preserved and no data loss has occurred.',
    updateDetails: 'Update Details',
    updateDetailsText: 'To view the new update details:',
    support: 'If you need any assistance during the installation process, we are happy to support you at any time.',
    wishYou: 'We wish you a successful experience'
  },
  ku: {
    greeting: 'سڵاو،',
    announcement: 'دەمانەوێ ئاگاداری بکەینەوە کە نوێکردنەوەیەکی نوێ بۆ بەرنامەی Dentro بەردەستە، ئەم نوێکردنەوەیە پێویستی بە دووبارە دامەزراندنی بەرنامەکە هەیە بە بەکارهێنانی وەشانی نوێ.',
    downloadInstruction: 'تکایە بەرنامەکە دابەزێنن و دووبارە دایبمەزرێنن لە ڕێگەی ئەم لینکانەی خوارەوە:',
    mainApp: 'بەرنامەی سەرەکی',
    offlinePrinter: 'بەرنامەی چاپ بەبێ ئینتەرنێت',
    note: 'تێبینی گرنگ',
    noteContent: 'دەتوانن پاش دامەزراندن بچنە ژوورەوە بە بەکارهێنانی هەمان زانیاری چوونەژوورەوەی پێشوو بەبێ هیچ گۆڕانکارییەک.',
    warning: 'ئاگاداری',
    warningContent: 'وەشانی کۆنی بەرنامەکە لەکاردەخرێت، بۆیە تکایە وەشانی نوێ دابمەزرێنە بۆ دڵنیابوون لە بەردەوامبوونی بەکارهێنانی ئاسایی.',
    reassurance: 'دڵنیابن',
    reassuranceContent: 'هەموو داتاکانی بەکارهێنەران بە تەواوی پاراستراون و هیچ لەدەستچوونێکی داتا ڕوویداوە.',
    updateDetails: 'وردەکاریی نوێکردنەوەکان',
    updateDetailsText: 'بۆ بینینی وردەکاریی نوێکردنەوەی نوێ:',
    support: 'ئەگەر پێویستتان بە هیچ یارمەتییەک هەبوو لە کاتی پرۆسەی دامەزراندندا، دڵخۆشین بە پشتیوانیتان لە هەر کاتێکدا.',
    wishYou: 'هیوادارین ئەزموونێکی سەرکەوتوو بۆتان بێت'
  }
};

const languageNames: Record<Language, string> = {
  ar: 'العربية',
  en: 'English',
  ku: 'کوردی'
};

function App() {
  const [language, setLanguage] = useState<Language>('ar');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const t = translations[language];
  const isRTL = language === 'ar' || language === 'ku';

  return (
    <div 
      className={`min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 ${isRTL ? 'font-cairo' : 'font-inter'}`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-full blur-[100px]" />
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBtLTEgMGExIDEgMCAxIDAgMiAwIDEgMSAwIDEgMCAtMiAwIiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')] opacity-40" />
      </div>

      <div className={`relative z-10 min-h-screen flex flex-col transition-all duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
        {/* Header */}
        <header className="w-full py-4 sm:py-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Language Switcher - Always on top, centered */}
            <div className="flex justify-center mb-6 md:mb-8">
              <div className="flex items-center gap-1 bg-white/5 backdrop-blur-xl rounded-full p-1 border border-white/10">
                {(Object.keys(languageNames) as Language[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                      language === lang
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {languageNames[lang]}
                  </button>
                ))}
              </div>
            </div>

            {/* Logo and Brand */}
            <div className="flex flex-col items-center">
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl blur-xl opacity-30 animate-pulse" />
                <img 
                  src="https://res.cloudinary.com/dvcaqoy2a/image/upload/v1765499260/Dentro-app-logo_fpqnjq.svg"
                  alt="Dentro Logo"
                  className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 object-contain drop-shadow-2xl"
                />
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                Dentro
              </h1>
              <p className="text-sm sm:text-base text-slate-400 mt-1">Dental Clinic Management</p>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-start justify-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="w-full max-w-2xl">
            {/* Important Update Banner */}
            <div className={`mb-6 transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-red-500/20 border border-amber-500/30 p-4 sm:p-5">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-red-500/5" />
                <div className="relative flex items-center justify-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <span className="text-lg sm:text-xl font-bold text-amber-200">
                    {language === 'ar' ? 'تحديث مهم' : language === 'en' ? 'Important Update' : 'نوێکردنەوەی گرنگ'}
                  </span>
                </div>
              </div>
            </div>

            {/* Main Card */}
            <div className={`transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div className="relative overflow-hidden rounded-3xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 shadow-2xl">
                {/* Card Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5" />
                
                <div className="relative p-5 sm:p-8 lg:p-10 space-y-6">
                  {/* Greeting */}
                  <div className="text-center">
                    <p className="text-xl sm:text-2xl text-cyan-400 font-semibold">{t.greeting}</p>
                  </div>
                  
                  {/* Announcement */}
                  <p className="text-slate-300 leading-relaxed text-base sm:text-lg text-center">{t.announcement}</p>
                  
                  {/* Download Section */}
                  <div className="pt-2">
                    <p className="text-slate-400 font-medium text-center mb-4">{t.downloadInstruction}</p>

                    {/* App Links */}
                    <div className="grid gap-3 sm:gap-4">
                      {/* Main App */}
                      <a 
                        href="https://dentro-app.koovic.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 p-4 sm:p-5 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 transition-all duration-300" />
                        <div className="relative flex items-center gap-3 sm:gap-4">
                          <div className="flex-shrink-0 w-11 h-11 sm:w-14 sm:h-14 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:scale-105 transition-transform duration-300">
                            <svg className="w-5 h-5 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">{t.mainApp}</h3>
                            <p className="text-xs sm:text-sm text-slate-400 font-mono truncate">dentro-app.koovic.com</p>
                          </div>
                          <div className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-cyan-500/20 rounded-full flex items-center justify-center group-hover:bg-cyan-500 transition-all duration-300 ${isRTL ? 'rotate-180' : ''}`}>
                            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                          </div>
                        </div>
                      </a>

                      {/* Offline Printer */}
                      <a 
                        href="https://offline-dentro-printer.koovic.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20 p-4 sm:p-5 hover:border-emerald-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 to-green-500/0 group-hover:from-emerald-500/5 group-hover:to-green-500/5 transition-all duration-300" />
                        <div className="relative flex items-center gap-3 sm:gap-4">
                          <div className="flex-shrink-0 w-11 h-11 sm:w-14 sm:h-14 bg-gradient-to-br from-emerald-400 to-green-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform duration-300">
                            <svg className="w-5 h-5 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                            </svg>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">{t.offlinePrinter}</h3>
                            <p className="text-xs sm:text-sm text-slate-400 font-mono truncate">offline-dentro-printer.koovic.com</p>
                          </div>
                          <div className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-emerald-500/20 rounded-full flex items-center justify-center group-hover:bg-emerald-500 transition-all duration-300 ${isRTL ? 'rotate-180' : ''}`}>
                            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>

                  {/* Info Cards Grid */}
                  <div className="grid gap-3 sm:gap-4 pt-2">
                    {/* Warning Card */}
                    <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/20 p-4 sm:p-5">
                      <div className="flex gap-3 sm:gap-4">
                        <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-red-400 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center">
                          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-red-300 text-sm sm:text-base">{t.warning}</h4>
                          <p className="text-red-200/80 mt-1 leading-relaxed text-sm sm:text-base">{t.warningContent}</p>
                        </div>
                      </div>
                    </div>

                    {/* Note Card */}
                    <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 p-4 sm:p-5">
                      <div className="flex gap-3 sm:gap-4">
                        <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-lg sm:rounded-xl flex items-center justify-center">
                          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-amber-300 text-sm sm:text-base">{t.note}</h4>
                          <p className="text-amber-200/80 mt-1 leading-relaxed text-sm sm:text-base">{t.noteContent}</p>
                        </div>
                      </div>
                    </div>

                    {/* Reassurance Card */}
                    <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20 p-4 sm:p-5">
                      <div className="flex gap-3 sm:gap-4">
                        <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg sm:rounded-xl flex items-center justify-center">
                          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-emerald-300 text-sm sm:text-base">{t.reassurance}</h4>
                          <p className="text-emerald-200/80 mt-1 leading-relaxed text-sm sm:text-base">{t.reassuranceContent}</p>
                        </div>
                      </div>
                    </div>

                    {/* Update Details Card */}
                    <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20 p-4 sm:p-5">
                      <div className="flex gap-3 sm:gap-4">
                        <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-lg sm:rounded-xl flex items-center justify-center">
                          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-blue-300 text-sm sm:text-base">{t.updateDetails}</h4>
                          <p className="text-blue-200/80 mt-1 text-sm sm:text-base">{t.updateDetailsText}</p>
                          <a 
                            href="https://dentro-updates.koovic.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 mt-2 text-blue-400 hover:text-blue-300 font-semibold transition-colors group"
                          >
                            <span className="font-mono text-xs sm:text-sm">dentro-updates.koovic.com</span>
                            <svg className={`w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform ${isRTL ? 'rotate-180 group-hover:-translate-x-0.5' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Support Message */}
                  <div className="text-center pt-4 sm:pt-6 space-y-3 sm:space-y-4 border-t border-white/5">
                    <p className="text-slate-400 leading-relaxed text-sm sm:text-base">{t.support}</p>
                    <p className="text-lg sm:text-xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      {t.wishYou}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
