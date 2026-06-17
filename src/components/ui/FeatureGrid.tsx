const features = [
  { title: "Kelas Interaktif", description: "Video, kuiz, dan forum", icon: "🔊" },
  { title: "Manajemen Kursus", description: "Buat, edit, publikasikan", icon: "🛠️" },
  { title: "Analytics", description: "Laporan kemajuan & engagement", icon: "📊" },
];

export function FeatureGrid() {
  return (
    <section className="py-16">
      <h2 className="text-3xl font-semibold text-center mb-8">Fitur Utama</h2>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {features.map((f) => (
          <div key={f.title} className="p-6 bg-card rounded-lg shadow">
            <div className="text-4xl mb-4">{f.icon}</div>
            <h3 className="text-xl font-bold mb-2">{f.title}</h3>
            <p className="text-muted-foreground">{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

