import { getMoonPhase } from "@/lib/moon";
import { t, type Locale } from "@/lib/i18n";
import MoonPhaseIcon from "@/components/MoonPhaseIcon";

type Props = {
  now: string;
  locale: Locale;
};

export default function MoonPhase({ now, locale }: Props) {
  const { key, illumination, phase } = getMoonPhase(new Date(now));

  return (
    <div className="flex items-center gap-3">
      <MoonPhaseIcon phase={phase} className="h-9 w-9 shrink-0" />
      <div className="flex flex-col gap-0.5 font-mono text-xs uppercase tracking-widest">
        <span className="opacity-80">{t(locale, key)}</span>
        <span className="opacity-50">
          {illumination}% {t(locale, "moon.illuminationSuffix")}
        </span>
      </div>
    </div>
  );
}
