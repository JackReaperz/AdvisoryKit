import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Link2,
  MessageCircle,
  Printer,
} from 'lucide-react';
import { Language } from '../types';
import { UI_TEXT } from '../data/translations';
import { buildWhatsAppUrl, downloadNodeAsPng } from '../utils/formatters';

interface ActionBarProps {
  lang: Language;
  summaryText: string;
  captureRef: React.RefObject<HTMLDivElement>;
  pngFilename: string;
  isClientView: boolean;
  advisorWhatsapp?: string;
  onCopyClientLink?: () => void;
}

export const ActionBar: React.FC<ActionBarProps> = ({
  lang,
  summaryText,
  captureRef,
  pngFilename,
  isClientView,
  advisorWhatsapp,
  onCopyClientLink,
}) => {
  const t = UI_TEXT[lang];
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [exporting, setExporting] = useState(false);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleCopyLink = () => {
    if (!onCopyClientLink) return;
    onCopyClientLink();
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleDownloadPng = async () => {
    setExporting(true);
    await downloadNodeAsPng(captureRef.current, pngFilename);
    setExporting(false);
  };

  const whatsappHref = buildWhatsAppUrl(
    isClientView ? advisorWhatsapp || '' : '',
    summaryText
  );

  return (
    <div className="no-print flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-200/80">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition"
      >
        <MessageCircle className="w-4 h-4" />
        {isClientView ? t.chatWithAdvisor : t.sendWhatsApp}
      </a>

      <button
        type="button"
        onClick={handleCopySummary}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
      >
        {copiedSummary ? (
          <Check className="w-4 h-4 text-emerald-600" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
        {copiedSummary ? t.copied : t.copyWhatsAppSummary}
      </button>

      <button
        type="button"
        onClick={handleDownloadPng}
        disabled={exporting}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition disabled:opacity-60"
      >
        <Download className="w-4 h-4" />
        {exporting ? '...' : t.downloadCard}
      </button>

      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
      >
        <Printer className="w-4 h-4" />
        {t.printCard}
      </button>

      {!isClientView && onCopyClientLink && (
        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-2 rounded-xl btn-primary px-3.5 py-2.5 text-sm font-semibold shadow-sm transition ml-auto"
        >
          {copiedLink ? (
            <Check className="w-4 h-4 text-emerald-400" />
          ) : (
            <Link2 className="w-4 h-4" />
          )}
          {copiedLink ? t.linkCopied : t.shareClientLink}
        </button>
      )}
    </div>
  );
};
