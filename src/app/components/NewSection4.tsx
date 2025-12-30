import { Award, CheckCircle } from "lucide-react";
import { WebsiteSnippet } from "./WebsiteSnippet";

export function NewSection4() {
  const skills = [
    {
      title: "Systemforståelse",
      description: "Evnen til å raskt sette opp og konfigurere WordPress-miljøer lokalt.",
    },
    {
      title: "Problemløsning",
      description: "Identifisering og utbedring av tekniske utfordringer knyttet til plugins og layout.",
    },
    {
      title: "Kundetilpasning",
      description: "Forståelse for hvordan innhold må struktureres for å treffe en spesifikk målgruppe (B2B/Industri).",
    },
  ];

  return (
    <div className="bg-slate-50 p-10 border-l-4 border-slate-800 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <Award className="size-6 text-slate-800" />
        <h2 className="text-slate-900">4. Nøkkelkompetanser</h2>
      </div>
      
      <p className="text-slate-700 mb-8 leading-relaxed">
        Gjennom dette prosjektet har jeg demonstrert ferdigheter som er essensielle 
        for moderne webutvikling:
      </p>

      <WebsiteSnippet section="skills" />

      <div className="space-y-5">
        {skills.map((skill, index) => (
          <div key={index} className="flex gap-4 p-4 bg-white border border-slate-200">
            <CheckCircle className="size-5 text-slate-800 mt-0.5 shrink-0" />
            <div>
              <p className="text-slate-700">
                <strong className="text-slate-900">{skill.title}:</strong> {skill.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}