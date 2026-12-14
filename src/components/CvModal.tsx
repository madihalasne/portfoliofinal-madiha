import React, { useEffect, useState } from 'react';
import { Check, Download, Printer, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { IMAGES } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  const { playTap } = usePortfolio();
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadResume = () => {
    playTap();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2200);
  };

  const handlePrint = () => {
    playTap();
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#0A2216]/65 backdrop-blur-sm px-4 py-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card-enter relative w-full max-w-[780px] max-h-[92vh] overflow-hidden rounded-[24px] bg-meadow-cream text-forest-green border-2 border-forest-green/20 shadow-2xl p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4 border-b border-forest-green/15 pb-3">
          <h2 id="cv-modal-title" className="font-headline text-[28px] sm:text-[32px] leading-tight text-forest-green">
            Madiha — Resume
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="w-9 h-9 rounded-full flex items-center justify-center text-forest-green/75 hover:text-forest-green hover:bg-forest-green/10 hover:rotate-90 active:scale-90 transition-all duration-200 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto rounded-xl bg-white border border-forest-green/15 p-2 shadow-inner">
          <img
            src={IMAGES.resumeImage}
            alt="Madiha Zahoor Lasne Resume"
            referrerPolicy="no-referrer"
            className="w-full h-auto block rounded-lg object-contain mx-auto"
          />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={handlePrint}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-forest-green/30 text-forest-green font-label text-label-lg hover:bg-forest-green/10 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 cursor-pointer"
          >
            <Printer className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
            <span>Print</span>
          </button>
          <a
            href={IMAGES.resumeImage}
            download="Madiha_Zahoor_Lasne_Resume.jpg"
            onClick={handleDownloadResume}
            className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-forest-green text-meadow-cream font-label text-label-lg hover:scale-[1.04] hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.97] transition-all duration-200 cursor-pointer"
          >
            {downloaded ? (
              <>
                <Check className="w-4 h-4" />
                <span>Downloaded</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>Download CV</span>
              </>
            )}
          </a>
        </div>
      </div>
    </div>
  );
};
