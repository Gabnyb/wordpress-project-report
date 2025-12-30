import { Palette, Layout, Smartphone } from "lucide-react";
import { WebsiteSnippet } from "./WebsiteSnippet";

export function NewSection1() {
  const points = [
    {
      icon: Palette,
      title: "Visuell profil",
      description: "Det er benyttet et profesjonelt fargetema som reflekterer industri og teknologi.",
    },
    {
      icon: Layout,
      title: "Hierarkisk struktur",
      description: "Siden er bygget opp med en logisk flyt som leder brukeren fra introduksjon (Hero) til tjenester, og videre til spesifikke produkter.",
    },
    {
      icon: Smartphone,
      title: "Responsivitet",
      description: "Prototypen er testet for å sikre at brukeropplevelsen er sømløs på tvers av desktop, nettbrett og mobil – et kritisk punkt for moderne søkemotoroptimalisering.",
    },
  ];

  return (
    <div className="bg-white p-10 shadow-sm border border-slate-200">
      <h2 className="text-slate-900 mb-6 pb-3 border-b border-slate-200">1. Strategiske designvalg (UX & UI)</h2>
      
      <p className="text-slate-700 mb-8 leading-relaxed">
        For å møte forventningene i industrisegmentet, er det tatt bevisste valg for å skape tillit og autoritet:
      </p>

      <WebsiteSnippet section="design" />

      <div className="space-y-6">
        {points.map((point, index) => {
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