const steps = [
  { title: "Daftar", desc: "Buat akun gratis", icon: "👤" },
  { title: "Pilih Kursus", desc: "Cari yang Anda suka", icon: "🔎" },
  { title: "Belajar", desc: "Mulai belajar & dapatkan sertifikat", icon: "🎓" },
];

export function HowItWorks() {
  return (
    <section className="py-16 bg-muted/20">
      <h2 className="text-3xl font-semibold text-center mb-8">Cara Kerja</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {steps.map((s) => (
          <div key={s.title} className="text-center">
            <div className="text-5xl mb-4">{s.icon}</div>
            <h3 className="text-xl font-bold mb-2">{s.title}</h3>
            <p className="text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

