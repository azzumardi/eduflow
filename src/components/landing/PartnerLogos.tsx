export function PartnerLogos() {
  const partners = ['duolingo', 'magic leap', 'Microsoft', 'Codecov', 'UserTesting'];
  return (
    <div className="bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 grayscale opacity-60">
          {partners.map((name) => (
            <span key={name} className="text-xl font-bold text-gray-400 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
