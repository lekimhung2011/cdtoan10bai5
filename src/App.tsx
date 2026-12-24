import { BookOpen, BookText, Calculator, Compass, Languages, PenLine } from "lucide-react";
import { useEffect, useState } from "react";
import { ExploreTab } from "./components/ExploreTab";
import { FormulasTab } from "./components/FormulasTab";
import { GlossaryTab } from "./components/GlossaryTab";
import { PracticeTab } from "./components/PracticeTab";
import { TextbookTab } from "./components/TextbookTab";
import type { Lang } from "./utils/i18n";
import { uiText } from "./utils/i18n";
import { readStorage, writeStorage } from "./utils/storage";

type TabId = "textbook" | "explore" | "practice" | "formulas" | "glossary";

const LANG_KEY = "elip_lang_v1";
const UNDERSTOOD_KEY = "elip_understood_v1";

const TAB_ORDER: { id: TabId; icon: typeof BookOpen }[] = [
  { id: "textbook", icon: BookOpen },
  { id: "explore", icon: Compass },
  { id: "practice", icon: PenLine },
  { id: "formulas", icon: Calculator },
  { id: "glossary", icon: BookText },
];

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = readStorage<string>(LANG_KEY, "vi");
    return saved === "en" ? "en" : "vi";
  });
  const [activeTab, setActiveTab] = useState<TabId>("textbook");
  const [understoodIds, setUnderstoodIds] = useState<string[]>(() =>
    readStorage<string[]>(UNDERSTOOD_KEY, [])
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    writeStorage(LANG_KEY, lang);
  }, [lang]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  const handleToggleLang = () => setLang((cur) => (cur === "vi" ? "en" : "vi"));

  const handleToggleUnderstood = (id: string) => {
    setUnderstoodIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      writeStorage(UNDERSTOOD_KEY, next);
      return next;
    });
  };

  const handleResetProgress = () => {
    setUnderstoodIds([]);
    writeStorage(UNDERSTOOD_KEY, []);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#0F172A]">
      {/* Compact sticky top header: 3 clean zones */}
      <header className="sticky top-0 z-30 h-12 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-5xl mx-auto h-full px-4 flex items-center justify-between gap-4">
          {/* Zone 1: Single-line brand */}
          <button
            type="button"
            onClick={() => setActiveTab("textbook")}
            className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-[#0369A1] transition-colors"
          >
            {uiText.appBrand[lang]}
          </button>

          {/* Zone 2: Desktop primary tabs */}
          <nav
            aria-label={lang === "vi" ? "Điều hướng chính" : "Primary navigation"}
            className="hidden md:flex items-center gap-6 h-full"
          >
            {TAB_ORDER.map(({ id }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`h-full inline-flex items-center text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    active
                      ? "border-[#0369A1] text-[#0369A1]"
                      : "border-transparent text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {uiText.tabs[id][lang]}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single bilingual toggle */}
          <button
            type="button"
            onClick={handleToggleLang}
            aria-label={lang === "vi" ? "Chuyển sang tiếng Anh" : "Switch to Vietnamese"}
            className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-[#E0F2FE] hover:border-[#BAE6FD] hover:text-[#0369A1] text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors"
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{lang === "vi" ? "Tiếng Việt" : "English"}</span>
          </button>
        </div>
      </header>

      {/* Main content container */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 pt-4 pb-24 md:pb-12 min-w-0">
        {activeTab === "textbook" && (
          <TextbookTab
            lang={lang}
            understoodIds={understoodIds}
            onToggleUnderstood={handleToggleUnderstood}
            onResetProgress={handleResetProgress}
          />
        )}
        {activeTab === "explore" && <ExploreTab lang={lang} />}
        {activeTab === "practice" && <PracticeTab lang={lang} />}
        {activeTab === "formulas" && <FormulasTab lang={lang} />}
        {activeTab === "glossary" && <GlossaryTab lang={lang} />}
      </main>

      {/* Mobile fixed bottom navigation bar */}
      <nav
        aria-label={lang === "vi" ? "Thanh tab di động" : "Mobile tab bar"}
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
      >
        <div className="grid grid-cols-5 h-14">
          {TAB_ORDER.map(({ id, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`flex flex-col items-center justify-center gap-0.5 min-w-0 px-0.5 transition-colors ${
                  active ? "text-[#0369A1]" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={active ? 2.4 : 1.8} />
                <span className="text-[10px] font-medium leading-tight truncate max-w-full">
                  {uiText.tabs[id][lang]}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
