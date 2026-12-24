import { formulas } from "../data/lessonData";
import type { Lang } from "../utils/i18n";
import { uiText } from "../utils/i18n";
import { FormulaTex } from "./MathText";

export function FormulasTab({ lang }: { lang: Lang }) {
  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">{uiText.formulas.title[lang]}</h1>
        <p className="text-sm text-slate-600 mt-1">{uiText.formulas.subtitle[lang]}</p>
      </section>

      {/* Mobile card list */}
      <div className="md:hidden space-y-3">
        {formulas.map((item, idx) => (
          <article key={idx} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
            <h2 className="text-sm font-semibold text-slate-800">{item.name[lang]}</h2>
            <div className="rounded-xl bg-[#F8FAFC] border border-slate-100 px-3 py-2 text-slate-900">
              <FormulaTex tex={item.tex} lang={lang} displayMode />
            </div>
            {item.note && <p className="text-xs text-slate-500">{item.note[lang]}</p>}
          </article>
        ))}
      </div>

      {/* Desktop clean summary table */}
      <div className="hidden md:block rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-slate-200">
              <th className="py-3 px-5 text-xs font-semibold text-slate-600 w-1/3">{uiText.formulas.nameCol[lang]}</th>
              <th className="py-3 px-5 text-xs font-semibold text-slate-600">{uiText.formulas.formulaCol[lang]}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {formulas.map((item, idx) => (
              <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                <td className="py-3.5 px-5 text-sm font-semibold text-slate-800 align-middle">{item.name[lang]}</td>
                <td className="py-3.5 px-5 text-slate-900 align-middle">
                  <FormulaTex tex={item.tex} lang={lang} displayMode={false} />
                  {item.note && <p className="text-xs text-slate-500 mt-1">{item.note[lang]}</p>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
