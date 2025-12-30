import websiteImage from "../../assets/18bc75e1dd5445c37bd6c19c30f35f4e5dc6b8d5.png";

export function WebsitePreview() {
  return (
    <div className="bg-white p-10 shadow-sm border border-slate-200">
      <h3 className="text-slate-900 mb-6 pb-3 border-b border-slate-200">Forhåndsvisning av nettside</h3>
      <div className="relative rounded-sm overflow-hidden shadow-lg border border-slate-300">
        <img 
          src={websiteImage} 
          alt="Vestland Industriteknikk Website" 
          className="w-full h-auto"
        />
      </div>
      <p className="text-sm text-slate-600 mt-6 text-center">
        Digital prototype utviklet med WordPress og WooCommerce
      </p>
    </div>
  );
}