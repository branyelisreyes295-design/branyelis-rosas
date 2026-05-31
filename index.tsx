import { createFileRoute } from "@tanstack/react-router";
import bouquetPurpleGrad from "@/assets/bouquet-purple-graduation.jpeg";
import bouquetPurpleGrad2 from "@/assets/bouquet-purple-graduation-2.jpeg";
import bouquetBlackLilac from "@/assets/bouquet-black-lilac.jpeg";
import bouquetBlackLilacCrown from "@/assets/bouquet-black-lilac-crown.jpeg";
import bouquetRed from "@/assets/bouquet-red-classic.jpeg";
import bouquetRedBlack from "@/assets/bouquet-red-black.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rosas Eternas by Branyelis Reyes — Rosas artesanales" },
      { name: "description", content: "Rosas eternas hechas a mano por Branyelis Reyes. Rosas de cinta de satén para graduación, amor y ocasiones inolvidables." },
      { property: "og:title", content: "Rosas Eternas by Branyelis Reyes" },
      { property: "og:description", content: "Rosas artesanales de rosas eternas que perduran para siempre." },
      { property: "og:image", content: bouquetPurpleGrad },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});

const collection = [
  {
    img: bouquetPurpleGrad,
    name: "Orgullo y admiracion",
    cat: "Radiante,
    desc: "Mariposas Filigrana, Paper degradado lila y detalles perlados.",
    price: "RD$ 1,950",
  },
  {

    img: bouquetRedBlack,
    name: "Pasión Intensa",
    cat: "Amor",
    desc: "Mariposas Plateadas, Rosas Verber y envortura Elegante .",
    price: "RD$ 1,750",
  },
  {
    img: bouquetBlackLilacCrown,
    name: "Lujo y Poder",
    cat: "Estelar",
    desc: "Corona dorada, paper negro elegante y cinta de satin lila.",
    price: "RD$ 3,200",
  },
  {
    img: bouquetRed,
    name: "Amor Eterno",
    cat: "Amor",
    desc: "Paper blanco con bordes dorados y cinta de satin roja.",
    price: "RD$ 850",
  },
  {
    img: bouquetBlackLilac,
    name: "Elegancia Misteriosa",
    cat: "Edición Especial",
    desc: "Coronas doradas y mariposas brillantes y paper coreano.",
    price: "RD$ 1,800",
  },

  {
    img: bouquetPurpleGrad2,
    name: "Sueños y Logros",
    cat: "Del Caribe",
    desc: "Coronas de perlas birete decorativos y cinta lila satinada.",
    price: "RD$ 1,950",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full grid place-items-center" style={{ background: "var(--gradient-gold)" }}>
              <span className="text-[var(--noir)] font-serif text-lg" style={{ fontFamily: "var(--font-display)" }}>R</span>
            </div>
            <div className="leading-tight">
              <div className="font-serif text-lg" style={{ fontFamily: "var(--font-display)" }}>Rosas Eternas</div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">by Branyelis</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#coleccion" className="hover:text-primary transition">Colección</a>
            <a href="#sobre" className="hover:text-primary transition">Sobre Mí</a>
            <a href="#proceso" className="hover:text-primary transition">Proceso</a>
            <a href="#contacto" className="hover:text-primary transition">Contacto</a>
          </nav>
          <a
            href="#contacto"
            className="px-5 py-2 rounded-full text-sm font-medium text-primary-foreground hover:opacity-90 transition"
            style={{ background: "var(--gradient-hero)" }}
          >
            Encargar
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-blush)" }} />
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full blur-3xl opacity-30 -z-10" style={{ background: "var(--gradient-hero)" }} />
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 border border-border text-xs tracking-[0.25em] uppercase text-muted-foreground mb-8">
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--gold-deep)" }} />
              Hecho a mano en R.D.
            </div>
            <h1 className="text-5xl md:text-7xl leading-[1.05] mb-6">
              Rosas que <em className="italic text-primary">duran</em><br /> para siempre.
            </h1>
            <p className="text-lg text-muted-foreground max-w-md mb-10 leading-relaxed">
              Rosas artesanales en cinta de satén, diseñados pieza por pieza por <strong className="text-foreground">Branyelis Reyes</strong>. Un regalo eterno para los momentos que no se olvidan.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#coleccion" className="px-7 py-3.5 rounded-full text-primary-foreground font-medium hover:opacity-90 transition shadow-lg" style={{ background: "var(--gradient-hero)", boxShadow: "var(--shadow-elegant)" }}>
                Ver Colección
              </a>
              <a href="#contacto" className="px-7 py-3.5 rounded-full border border-foreground/20 font-medium hover:bg-foreground hover:text-background transition">
                Encargar el tuyo
              </a>
            </div>
            <div className="flex items-center gap-8 mt-12 text-sm">
              <div>
                <div className="font-serif text-2xl" style={{ fontFamily: "var(--font-display)" }}>+200</div>
                <div className="text-muted-foreground text-xs uppercase tracking-wider">Rosas</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="font-serif text-2xl" style={{ fontFamily: "var(--font-display)" }}>100%</div>
                <div className="text-muted-foreground text-xs uppercase tracking-wider">Artesanal</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="font-serif text-2xl" style={{ fontFamily: "var(--font-display)" }}>∞</div>
                <div className="text-muted-foreground text-xs uppercase tracking-wider">Duración</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] -z-10 opacity-60" style={{ background: "var(--gradient-gold)", filter: "blur(40px)" }} />
            <img
              src={bouquetPurpleGrad}
              alt="Rosas eternas lila y púrpura con birrete de graduación"
              className="w-full rounded-[1.5rem] object-cover aspect-[4/5] shadow-2xl"
              style={{ boxShadow: "var(--shadow-elegant)" }}
            />
            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-2xl p-4 shadow-lg max-w-[200px]">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Edición Graduación</div>
              <div className="font-serif text-lg leading-tight" style={{ fontFamily: "var(--font-display)" }}>Lila Honor</div>
            </div>
          </div>
        </div>
      </section>

      {/* Collection */}
      <section id="coleccion" className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="text-xs tracking-[0.3em] uppercase text-[var(--gold-deep)] mb-3">La Colección</div>
            <h2 className="text-4xl md:text-5xl max-w-xl">Cada Rosa, una historia</h2>
          </div>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {collection.map((item) => (
            <article key={item.name} className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition shadow-sm hover:shadow-xl">
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" loading="lazy" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[var(--gold-deep)]">{item.cat}</span>
                  <span className="text-sm font-medium">{item.price}</span>
                </div>
                <h3 className="text-2xl mb-2">{item.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="sobre" className="py-24" style={{ background: "var(--gradient-hero)" }}>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center text-primary-foreground">
          <div className="relative">
            <img src={bouquetBlackLilacCrown} alt="Rosas creadas por Branyelis Reyes" className="rounded-2xl aspect-square object-cover" />
            <div className="absolute -bottom-4 -right-4 px-5 py-3 rounded-xl text-[var(--noir)]" style={{ background: "var(--gradient-gold)" }}>
              <div className="text-xs tracking-widest uppercase">Autora</div>
              <div className="font-serif text-xl" style={{ fontFamily: "var(--font-display)" }}>Branyelis Reyes</div>
            </div>
          </div>
          <div>
            <div className="text-xs tracking-[0.3em] uppercase opacity-70 mb-3">Sobre Mí</div>
            <h2 className="text-4xl md:text-5xl mb-6">El arte de preservar un momento.</h2>
            <p className="opacity-90 leading-relaxed mb-4">
              Soy <strong>Branyelis Reyes</strong>, creadora detrás de cada rosa. Lo que comenzó como un pasatiempo se convirtió en una pasión: convertir cinta de satén en rosas que nunca se marchitan.
            </p>
            <p className="opacity-80 leading-relaxed">
              Cada pieza la diseño a mano, con paciencia y cariño, para que el regalo que entregues acompañe ese recuerdo por toda la vida.
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="proceso" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <div className="text-xs tracking-[0.3em] uppercase text-[var(--gold-deep)] mb-3">Cómo lo hacemos</div>
          <h2 className="text-4xl md:text-5xl">De la cinta a las Rosas</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { n: "01", t: "Diseño", d: "Elegimos juntos colores, estilo y detalles según la ocasión." },
            { n: "02", t: "Creación", d: "Cada rosa se enrolla y cose a mano en cinta de satén premium." },
            { n: "03", t: "Entrega", d: "Empacado con papel coreano, lazo y mariposas. Listo para entregar." },
          ].map((s) => (
            <div key={s.n} className="p-8 rounded-2xl bg-card border border-border">
              <div className="font-serif text-5xl mb-4 text-[var(--gold-deep)]" style={{ fontFamily: "var(--font-display)" }}>{s.n}</div>
              <h3 className="text-2xl mb-2">{s.t}</h3>
              <p className="text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="text-xs tracking-[0.3em] uppercase text-[var(--gold-deep)] mb-3">Encarga el tuyo</div>
        <h2 className="text-4xl md:text-6xl mb-6">Hablemos de tus Rosas ideales.</h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
          Cuéntame la ocasión, los colores y los detalles. Lo creo a mano especialmente para ti.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="https://wa.me/18299949707" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full text-primary-foreground font-medium hover:opacity-90 transition" style={{ background: "var(--gradient-hero)", boxShadow: "var(--shadow-elegant)" }}>
            WhatsApp
          </a>
          <a href="https://instagram.com/bran.yelisroque2" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full border border-foreground/20 font-medium hover:bg-foreground hover:text-background transition">
            Instagram
          </a>
        </div>
        <div className="mt-8 text-sm text-muted-foreground flex flex-col items-center gap-1">
          <span>WhatsApp: <a href="https://wa.me/18299949707" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary transition">(829) 994-9707</a></span>
          <span>Instagram: <a href="https://instagram.com/bran.yelisroque2" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary transition">@bran.yelisroque2</a></span>
        </div>
      </section>

      <footer className="border-t border-border py-10 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Rosas Eternas — Diseñado a mano por Branyelis Reyes.</p>
      </footer>
    </div>
  );
}
