import React from 'react';

const IndustriesSection = () => {
  return (
    <section id="industries" className="section-padding bg-background relative overflow-hidden min-h-screen md:min-h-[900px] flex items-center py-16 md:py-0">
      {/* Background Decorations - Hidden on Mobile */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        {/* Large diagonal wave matching the card flow */}
        <svg
          className="absolute left-0 bottom-0 w-full h-full opacity-30"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-200 900 L1600 -100"
            stroke="url(#gradient-line)"
            strokeWidth="400"
            strokeLinecap="round"
            className="opacity-10"
          />
          <defs>
            <linearGradient id="gradient-line" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="50%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#f8fafc" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Mobile Layout - Vertical Stack */}
      <div className="md:hidden relative z-10 w-full px-4">
        <div className="mb-12 text-center">
          <p className="text-orange-500 font-medium italic text-lg mb-2">
            AI-driven innovation for growth.
          </p>
          <h2 className="text-3xl font-bold text-slate-900">
            Industries We Empower
          </h2>
        </div>

        <div className="space-y-6">
          {/* Mobile Card 1 */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
            <div className="flex justify-center mb-6"><InsuranceIcon /></div>
            <h3 className="text-2xl font-bold text-slate-900 text-center mb-3">Insurance</h3>
            <p className="text-slate-500 text-center text-sm leading-relaxed">
              Automate claims processing with accurate document validation.
            </p>
          </div>

          {/* Mobile Card 2 */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
            <div className="flex justify-center mb-6"><LendingIcon /></div>
            <h3 className="text-2xl font-bold text-slate-900 text-center mb-3">Lending</h3>
            <p className="text-slate-500 text-center text-sm leading-relaxed">
              Ensure faster loan approvals with fraud detection and instant verification.
            </p>
          </div>

          {/* Mobile Card 3 */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
            <div className="flex justify-center mb-6"><HealthcareIcon /></div>
            <h3 className="text-2xl font-bold text-slate-900 text-center mb-3">Healthcare</h3>
            <p className="text-slate-500 text-center text-sm leading-relaxed">
              Streamline patient record management and ensure compliance with HIPAA standards.
            </p>
          </div>
        </div>
      </div>

      {/* Desktop Layout - Diagonal Absolute Positioning */}
      <div className="hidden md:block container-main relative z-10 w-full max-w-7xl mx-auto h-[800px]">
        {/* Header - Top Left */}
        <div className="absolute top-0 left-0 max-w-md animate-fade-up z-30">
          <p className="text-orange-500 font-medium italic text-lg mb-2">
            AI-driven innovation for growth.
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Industries We Empower
          </h2>
        </div>

        {/* 1. Insurance - FAR BOTTOM LEFT */}
        <div className="absolute left-[-5%] bottom-[-10%] w-full max-w-[360px] animate-fade-up duration-700">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
            <div className="flex justify-center mb-6"><InsuranceIcon /></div>
            <h3 className="text-2xl font-bold text-slate-900 text-center mb-3">Insurance</h3>
            <p className="text-slate-500 text-center text-sm leading-relaxed">
              Automate claims processing with accurate document validation.
            </p>
          </div>
        </div>

        {/* 2. Lending - EXACT CENTER */}
        <div className="absolute left-[37%] top-[40%] -translate-x-1/2 -translate-y-1/2 w-full max-w-[360px] animate-fade-up delay-150 duration-700 z-20">
          {/* Decorative dots for the center card */}
          <div className="absolute -top-12 -left-12 opacity-40"><DotPattern /></div>
          
          <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 scale-105 hover:-translate-y-2 transition-transform duration-300">
            <div className="flex justify-center mb-6"><LendingIcon /></div>
            <h3 className="text-2xl font-bold text-slate-900 text-center mb-3">Lending</h3>
            <p className="text-slate-500 text-center text-sm leading-relaxed">
              Ensure faster loan approvals with fraud detection and instant verification.
            </p>
          </div>

          <div className="absolute -bottom-12 -right-12 opacity-40"><DotPattern /></div>
        </div>

        {/* 3. Healthcare - TOP RIGHT */}
        <div className="absolute right-[-5%] top-0 w-full max-w-[360px] animate-fade-up delay-300 duration-700">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
            <div className="flex justify-center mb-6"><HealthcareIcon /></div>
            <h3 className="text-2xl font-bold text-slate-900 text-center mb-3">Healthcare</h3>
            <p className="text-slate-500 text-center text-sm leading-relaxed">
              Streamline patient record management and ensure compliance with HIPAA standards.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Components & Icons ---

const DotPattern = () => (
  <div className="grid grid-cols-4 gap-2">
    {[...Array(12)].map((_, i) => (
      <div key={i} className="w-1.5 h-1.5 rounded-full bg-slate-300" />
    ))}
  </div>
);

const InsuranceIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
    <rect x="16" y="12" width="32" height="40" rx="4" stroke="#E07540" strokeWidth="2.5" />
    <path d="M24 4V12M32 4V12M40 4V12" stroke="#E07540" strokeWidth="2.5" />
    <path d="M24 52V60M32 52V60M40 52V60" stroke="#E07540" strokeWidth="2.5" />
    <path d="M8 24H16M8 32H16M8 40H16" stroke="#E07540" strokeWidth="2.5" />
    <path d="M48 24H56M48 32H56M48 40H56" stroke="#E07540" strokeWidth="2.5" />
    <path d="M32 22L24 26V34C24 38 28 42 32 44C36 42 40 38 40 34V26L32 22Z" fill="#E0F2FE" stroke="#0ea5e9" strokeWidth="2" />
    <path d="M28 32L31 35L37 29" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LendingIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
    <rect x="16" y="12" width="32" height="40" rx="4" stroke="#E07540" strokeWidth="2.5" />
    <path d="M24 4V12M32 4V12M40 4V12" stroke="#E07540" strokeWidth="2.5" />
    <path d="M24 52V60M32 52V60M40 52V60" stroke="#E07540" strokeWidth="2.5" />
    <path d="M8 24H16M8 32H16M8 40H16" stroke="#E07540" strokeWidth="2.5" />
    <path d="M48 24H56M48 32H56M48 40H56" stroke="#E07540" strokeWidth="2.5" />
    <circle cx="32" cy="32" r="10" fill="#E0F2FE" stroke="#0ea5e9" strokeWidth="2" />
    <text x="32" y="37" textAnchor="middle" fill="#0ea5e9" fontSize="14" fontWeight="bold">$</text>
  </svg>
);

const HealthcareIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
    <rect x="16" y="12" width="32" height="40" rx="4" stroke="#E07540" strokeWidth="2.5" />
    <path d="M24 4V12M32 4V12M40 4V12" stroke="#E07540" strokeWidth="2.5" />
    <path d="M24 52V60M32 52V60M40 52V60" stroke="#E07540" strokeWidth="2.5" />
    <path d="M8 24H16M8 32H16M8 40H16" stroke="#E07540" strokeWidth="2.5" />
    <path d="M48 24H56M48 32H56M48 40H56" stroke="#E07540" strokeWidth="2.5" />
    <path d="M32 22L24 26V34C24 38 28 42 32 44C36 42 40 38 40 34V26L32 22Z" fill="#E0F2FE" stroke="#0ea5e9" strokeWidth="2" />
    <path d="M28 32L31 35L37 29" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default IndustriesSection;