import { Link as LinkIcon, FileText, Image } from "lucide-react";
import { WebsiteSnippet } from "./WebsiteSnippet";

export function NewSection3() {
  const seoPoints = [
    {
      icon: LinkIcon,
      title: "URL-struktur",
      description: "Permalinker er manuelt konfigurert til \"Post name\" for å sikre rene, lesbare adresser som rangerer bedre i søkemotorer.",
    },
    {
      icon: FileText,
      title: "Semantisk koding",
      description: "Det er benyttet et korrekt hierarki av overskrifter (H1, H2, H3) for å gi søkemotorer en tydelig forståelse av innholdets viktighet.",
    },
    {
      icon: Image,
      title: "Bildeoptimalisering",
      description: "Alle bilder er lastet opp med beskrivende filnavn og klargjort for alt-tekster, noe som styrker både universell utforming og bilde-SEO.",
    },
  ];

  return (
    <div className="bg-white p-10 shadow-sm border border-slate-200">
      <h2 className="text-slate-900 mb-6 pb-3 border-b border-slate-200">3. SEO og synlighetsstrategi (On-Page)</h2>
      
      <p className="text-slate-700 mb-8 leading-relaxed">
        Siden Mint Media har et sterkt fokus på SEO, er følgende grep implementert direkte i kjernen av prosjektet:
      </p>

      <WebsiteSnippet section="seo" />

      <div className="space-y-6">
        {seoPoints.map((point, index) => {
          const Icon = point.icon;
          return (
            <div key={index} className="flex gap-5 p-5 bg-slate-50 border border-slate-200">
              <div className="bg-slate-800 p-3 rounded-sm h-fit">
                <Icon className="size-5 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-slate-900 mb-2">{point.title}</h4>
                <p className="text-slate-600">{point.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}