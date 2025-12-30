import { Card } from "./ui/card";
import { FileText, Code } from "lucide-react";

export function ReportHeader() {
  return (
    <div className="bg-white border-b-4 border-slate-800 p-12 rounded-none shadow-sm">
      <div className="max-w-4xl">
        <div className="flex items-center gap-3 mb-3">
          <FileText className="size-7 text-slate-800" />
          <span className="text-sm uppercase tracking-wider text-slate-600">Prosjektrapport</span>
        </div>
        <h1 className="text-slate-900 mb-2">Digital Prototype</h1>
        <h2 className="text-slate-700 mb-8">Vestland Industriteknikk</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">Utarbeidet av</p>
            <p className="text-slate-900">Gabriel Nyborg-Christensen</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">Verktøy</p>
            <p className="text-slate-900">WordPress, WooCommerce, Blocksy, LocalWP</p>
          </div>
        </div>
      </div>
    </div>
  );
}