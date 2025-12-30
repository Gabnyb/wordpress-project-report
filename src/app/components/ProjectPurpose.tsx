import { Card } from "./ui/card";
import { Target } from "lucide-react";

export function ProjectPurpose() {
  return (
    <div className="bg-slate-50 p-10 border-l-4 border-slate-800 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <Target className="size-6 text-slate-800" />
        <h2 className="text-slate-900">Formål med prosjektet</h2>
      </div>
      
      <p className="text-slate-700 leading-relaxed text-lg">
        Denne prototypen er utviklet for å demonstrere min kompetanse innen moderne webutvikling, 
        informasjonsarkitektur og SEO-optimalisering. Prosjektet tar for seg en fiktiv industribedrift, 
        «Vestland Industriteknikk», og viser hvordan man kan kombinere et profesjonelt visuelt uttrykk 
        med en robust teknisk bakside.
      </p>
    </div>
  );
}