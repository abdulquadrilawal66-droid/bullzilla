import { useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';
import { CONTRACT_ADDRESS } from '../../data/bullzilla';

/** Crisp geometric crown-bull insignia inspired by the reference mark */
export function BullzillaLogoMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 5L9 13L16 3L23 13L30 5L26 20H6L2 5Z"
        stroke="#76ff03"
        strokeWidth="2.4"
        strokeLinejoin="miter"
      />
      <path
        d="M11 16H21"
        stroke="#76ff03"
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** Small tactical crosshair registration mark */
export function CrosshairMark({
  className = '',
  accent = false,
}: {
  className?: string;
  accent?: boolean;
}) {
  const stroke = accent ? '#76ff03' : 'rgba(242, 244, 240, 0.35)';
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`h-4 w-4 pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="5.5" stroke={stroke} strokeWidth="1" />
      <line x1="12" y1="1.5" x2="12" y2="22.5" stroke={stroke} strokeWidth="1" />
      <line x1="1.5" y1="12" x2="22.5" y2="12" stroke={stroke} strokeWidth="1" />
      <circle cx="12" cy="12" r="1.2" fill={stroke} />
    </svg>
  );
}

/** Four hairline corner brackets enclosing a panel */
export function CornerBrackets({
  size = 'sm',
  accent = false,
}: {
  size?: 'sm' | 'md';
  accent?: boolean;
}) {
  const dim = size === 'sm' ? 'h-2.5 w-2.5' : 'h-4 w-4';
  const color = accent ? 'border-[#76ff03]/65' : 'border-white/25';
  return (
    <>
      <span className={`pointer-events-none absolute top-0 left-0 ${dim} border-t border-l ${color}`} aria-hidden="true" />
      <span className={`pointer-events-none absolute top-0 right-0 ${dim} border-t border-r ${color}`} aria-hidden="true" />
      <span className={`pointer-events-none absolute bottom-0 left-0 ${dim} border-b border-l ${color}`} aria-hidden="true" />
      <span className={`pointer-events-none absolute bottom-0 right-0 ${dim} border-b border-r ${color}`} aria-hidden="true" />
    </>
  );
}

/** Editorial kicker label pairing green category with muted subtitle */
export function SectionKicker({
  primary,
  secondary,
  className = '',
}: {
  primary: string;
  secondary?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 font-condensed text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] ${className}`}
    >
      <span className="text-[#76ff03]">{primary}</span>
      {secondary && (
        <>
          <span className="text-white/30" aria-hidden="true">
            —
          </span>
          <span className="text-[#98a194]">{secondary}</span>
        </>
      )}
    </div>
  );
}

/** Functional Copy-to-Clipboard contract address strip */
export function CopyAddressControl({
  onCopy,
  variant = 'box',
  className = '',
}: {
  onCopy?: (msg: string) => void;
  variant?: 'box' | 'inline';
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTRACT_ADDRESS);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTRACT_ADDRESS;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    onCopy?.('Contract address copied');
    window.setTimeout(() => setCopied(false), 2000);
  };

  if (variant === 'inline') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={`group inline-flex max-w-full items-center gap-2 font-mono text-[11px] sm:text-xs text-[#c5ccc1] transition-colors hover:text-[#76ff03] cursor-pointer ${className}`}
        aria-label="Copy official contract address"
      >
        <span className="truncate">
          <span className="text-[#98a194]">CA:</span> {CONTRACT_ADDRESS}
        </span>
        <span className="shrink-0 text-[#98a194] group-hover:text-[#76ff03] transition-colors">
          {copied ? <Check className="h-3.5 w-3.5 text-[#76ff03]" /> : <Copy className="h-3.5 w-3.5" />}
        </span>
        <span className="sr-only">{copied ? 'Copied' : 'Copy'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`group flex w-full max-w-[430px] items-center justify-between gap-3 border border-white/15 bg-[#0c0f0c]/90 px-3.5 py-2.5 text-left transition-all duration-200 hover:border-[#76ff03]/60 hover:bg-[#111711] cursor-pointer ${className}`}
      aria-label="Copy official contract address"
    >
      <div className="min-w-0 flex items-center gap-2 font-mono text-[11px] sm:text-xs tabular-nums">
        <span className="shrink-0 text-[#98a194]">CA:</span>
        <span className="truncate text-[#e6e9e3]">{CONTRACT_ADDRESS}</span>
      </div>
      <span className="shrink-0 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#98a194] transition-colors group-hover:text-[#76ff03]">
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#76ff03]" />
            <span className="text-[#76ff03]">Copied</span>
          </>
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </span>
    </button>
  );
}

/** Zero-broken-image wrapper with styled fallback container */
export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'eager',
  fallbackLabel,
  onClick,
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
  onClick?: () => void;
  children?: ReactNode;
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-[#0d120d] border border-white/10 p-6 text-center ${className}`}
        onClick={onClick}
      >
        <BullzillaLogoMark className="h-8 w-8 opacity-75" />
        <span className="font-condensed text-sm uppercase tracking-[0.14em] text-[#98a194]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setErrored(true)}
        onClick={onClick}
        className={className}
        decoding="async"
      />
      {children}
    </>
  );
}
