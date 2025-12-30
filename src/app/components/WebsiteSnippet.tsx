import websiteImage from "../../assets/18bc75e1dd5445c37bd6c19c30f35f4e5dc6b8d5.png";

interface WebsiteSnippetProps {
  section: "design" | "technical" | "seo" | "skills";
}

export function WebsiteSnippet({ section }: WebsiteSnippetProps) {
  // Define crop areas for different sections
  // These are percentages: objectPosition values
  const cropConfig = {
    design: {
      objectPosition: "0% 0%", // Top section (hero/header)
    },
    technical: {
      objectPosition: "0% 25%", // Middle-upper section (products/content)
    },
    seo: {
      objectPosition: "0% 50%", // Middle section
    },
    skills: {
      objectPosition: "0% 75%", // Lower section (footer/details)
    },
  };

  const config = cropConfig[section];

  return (
    <div className="inline-block float-right ml-6 mb-4">
      <div
        className="relative overflow-hidden border border-slate-300 rounded shadow-md"
        style={{ width: "220px", height: "160px" }}
      >
        <img
          src={websiteImage}
          alt="Website preview snippet"
          className="w-full h-full object-cover"
          style={{ objectPosition: config.objectPosition }}
        />
      </div>
    </div>
  );
}

