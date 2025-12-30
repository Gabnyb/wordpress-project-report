import { ReportHeader } from "./components/ReportHeader";
import { WebsitePreview } from "./components/WebsitePreview";
import { ProjectPurpose } from "./components/ProjectPurpose";
import { NewSection1 } from "./components/NewSection1";
import { NewSection2 } from "./components/NewSection2";
import { NewSection3 } from "./components/NewSection3";
import { NewSection4 } from "./components/NewSection4";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-16 space-y-8">
        <ReportHeader />
        
        <ProjectPurpose />
        
        <NewSection1 />
        
        <NewSection2 />
        
        <NewSection3 />
        
        <NewSection4 />

        <WebsitePreview />

      </main>
    </div>
  );
}