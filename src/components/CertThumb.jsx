import { useLang } from '../i18n';

const CERT_THEMES = [
  ['#f8fafc', '#e7eef6'],
  ['#f9f8fc', '#eae6f5'],
  ['#f4f9f8', '#e0eeec'],
  ['#faf8f4', '#eee8dc'],
];

const CERT_THEME_BY_CATEGORY = {
  'AI Dev': ['#eef4fb', '#dcf2ea'],
  Penghargaan: ['#fbf6ea', '#f0e2c4'],
};

export default function CertThumb({ cert, index, showImage = false }) {
  const { t } = useLang();
  if (showImage && cert.img) {
    return (
      <img
        src={cert.img}
        alt={cert.title}
        loading="lazy"
        className="w-full h-auto block"
      />
    );
  }

  const [c1, c2] =
    CERT_THEME_BY_CATEGORY[cert.category] || CERT_THEMES[index % CERT_THEMES.length];

  return (
    <div
      className="w-full aspect-[4/3] p-5 flex flex-col justify-between text-slate-800"
      style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
    >
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-slate-500">
        <span>{cert.category ? t(`cert.cat.${cert.category}`) : t('cert.fallback')}</span>
        <span className="w-5 h-5 rounded-full bg-white/70 border border-slate-300 flex items-center justify-center text-[10px] text-emerald-600">
          ✓
        </span>
      </div>
      <div className="text-center">
        <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
          {cert.label || 'Certificate of Completion'}
        </div>
        <h4 className="mt-2 text-base sm:text-lg font-bold leading-snug">{cert.title}</h4>
      </div>
      <div className="flex items-center justify-between font-mono text-[10px] text-slate-600">
        <span>{cert.issuerShort || cert.issuer}</span>
        <span>{cert.date || ''}</span>
      </div>
    </div>
  );
}
