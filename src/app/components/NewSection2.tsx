import { Zap, ShoppingCart, Code } from "lucide-react";
import { WebsiteSnippet } from "./WebsiteSnippet";

export function NewSection2() {
  const solutions = [
    {
      icon: Zap,
      title: "Blocksy Framework",
      description: "Valgt på grunn av sin ytelse og fleksibilitet, noe som er avgjørende for raske lastetider.",
    },
    {
      icon: ShoppingCart,
      title: "WooCommerce som datamodell",
      description: "Selv om dette er en prototype, er produktene satt opp som variable produkter med globale attributter. Dette viser forståelse for hvordan relasjonelle data fungerer i en e-handelsløsning.",
    },
    {
      icon: Code,
      title: "CSS",
      description: "For å sikre en plettfri layout, er det implementert skreddersydd CSS for å optimalisere kontaktskjemaer og elementplassering der standardinnstillingene kom til kort.",
    },
  ];

  return (
    <div className="bg-white p-10 shadow-sm border border-slate-200">
      <h2 className="text-slate-900 mb-6 pb-3 border-b border-slate-200">2. Teknisk implementering og valgte løsninger</h2>
      
      <p className="text-slate-700 mb-8 leading-relaxed">
        Som Webassistent er det viktig å mestre de vanligste verktøyene i bransjen. Jeg har derfor valgt følgende oppsett:
      </p>

      <WebsiteSnippet section="technical" />

      <div className="space-y-6">
        {solutions.map((solution, index) => {
          const Icon = solution.icon;
          return (
            <div key={index} className="flex gap-5 p-5 bg-slate-50 border border-slate-200">
              <div className="bg-slate-800 p-3 rounded-sm h-fit">
                <Icon className="size-5 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-slate-900 mb-2">{solution.title}</h4>
                <p className="text-slate-600">{solution.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}