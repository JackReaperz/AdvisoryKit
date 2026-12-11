import React, { useState } from 'react';
import { Shield, ShieldCheck, X } from 'lucide-react';
import { AgentProfile, Language, LicenseType } from '../types';
import { UI_TEXT } from '../data/translations';

interface Props {
  profile: AgentProfile;
  lang: Language;
  canClose: boolean;
  onSave: (next: AgentProfile) => void;
  onClose: () => void;
}

export const ProfileModal: React.FC<Props> = ({
  profile,
  lang,
  canClose,
  onSave,
  onClose,
}) => {
  const [name, setName] = useState(profile.name);
  const [whatsapp, setWhatsapp] = useState(profile.whatsapp);
  const [agency, setAgency] = useState(profile.agency);
  const [licenseType, setLicenseType] = useState<LicenseType>(
    profile.licenseType
  );
  const [defaultLang, setDefaultLang] = useState<Language>(profile.defaultLang);

  const t = UI_TEXT[defaultLang].onboarding;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: name.trim() || 'Advisor',
      whatsapp: whatsapp.trim(),
      agency: agency.trim(),
      licenseType,
      defaultLang,
      onboarded: true,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 px-6 py-5 text-white flex items-start justify-between">
          <div>
            <h2 className="text-lg font-bold">{t.title}</h2>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {t.subtitle}
            </p>
          </div>
          {canClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Language */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
              {t.langLabel}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDefaultLang('en')}
                className={`rounded-xl border py-2 text-sm font-semibold transition ${
                  defaultLang === 'en'
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setDefaultLang('bm')}
                className={`rounded-xl border py-2 text-sm font-semibold transition ${
                  defaultLang === 'bm'
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Bahasa Melayu
              </button>
            </div>
          </div>

          {/* License Type */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
              {t.licenseLabel}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setLicenseType('dual')}
                className={`rounded-xl border p-3 text-left transition ${
                  licenseType === 'dual'
                    ? 'border-rose-600 bg-rose-50/70 ring-1 ring-rose-600'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold text-sm text-slate-900">
                  <Shield className="w-4 h-4 text-rose-600" />
                  {t.dualTitle}
                </div>
                <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                  {t.dualDesc}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setLicenseType('takaful-only')}
                className={`rounded-xl border p-3 text-left transition ${
                  licenseType === 'takaful-only'
                    ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold text-sm text-slate-900">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  {t.takafulOnlyTitle}
                </div>
                <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                  {t.takafulOnlyDesc}
                </p>
              </button>
            </div>
          </div>

          {/* Name & WhatsApp */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.nameLabel}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.whatsappLabel}
              </label>
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder={t.whatsappPlaceholder}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          {/* Agency */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t.agencyLabel}
            </label>
            <input
              type="text"
              value={agency}
              onChange={(e) => setAgency(e.target.value)}
              placeholder={t.agencyPlaceholder}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-slate-900 py-3 text-sm font-bold text-white shadow-sm hover:bg-slate-800 transition"
          >
            {t.saveBtn}
          </button>
        </form>
      </div>
    </div>
  );
};
