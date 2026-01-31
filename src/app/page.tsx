import { FadeIn } from "@/components/FadeIn";
import Image from "next/image";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6 space-y-32 py-20">
      {/* Hero Section */}
      <section className="min-h-[80vh] flex flex-col justify-center items-start relative">
        <div className="absolute top-0 right-0 w-full md:w-3/4 h-full -z-10 opacity-70 dark:opacity-40 overflow-hidden rounded-[3rem]">
          <Image
            src="/hero.png"
            alt="Antique Science Instruments"
            fill
            className="object-cover transition-transform duration-1000 hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-[var(--background)]/80 to-transparent" />
        </div>

        <FadeIn>
          <div className="space-y-6">
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-2 block border-l-2 border-primary pl-4">Science Teacher & Antique Collector</span>
            <h1 className="text-7xl md:text-[10rem] font-bold tracking-tighter mb-8 leading-[0.9] text-[var(--foreground)]">
              後 明均 <br />
              <span className="text-[var(--muted)]/40 italic font-serif font-light md:text-[8rem]">Akihito Ushiro</span>
            </h1>
            <p className="text-xl md:text-3xl text-[var(--foreground)] max-w-2xl leading-relaxed font-medium">
              理科という窓を通して、世界の美しさを伝える。
              古い道具に刻まれた時間に、新しい発見を見出す。
            </p>
          </div>
        </FadeIn>
      </section>

      {/* Profile Section */}
      <section id="about" className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center px-4">
        <FadeIn delay={200}>
          <div className="aspect-[4/5] bg-neutral-100 dark:bg-neutral-900 rounded-[2.5rem] overflow-hidden relative group border border-[var(--border)] shadow-2xl">
            <Image
              src="/hero.png"
              alt="Profile backdrop"
              fill
              className="object-cover transition-all duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10">
              <p className="text-white text-4xl font-bold tracking-tight">後 明均</p>
              <p className="text-white/80 font-serif italic text-lg">Teacher of Science</p>
            </div>
          </div>
        </FadeIn>
        <div className="space-y-12">
          <FadeIn delay={400}>
            <div className="inline-block px-4 py-1 bg-secondary rounded-full text-xs font-bold text-primary tracking-widest uppercase mb-4">Inside the Laboratory</div>
            <h3 className="text-5xl font-bold mb-6 font-serif italic text-[var(--primary)] leading-tight">Philosophy & <br />Perspective</h3>
            <div className="space-y-8">
              <div className="border-l-4 border-[var(--border)] pl-8 py-2">
                <h4 className="text-sm font-bold text-neutral-400 uppercase tracking-widest mb-3">職業：理科教師</h4>
                <p className="text-2xl leading-relaxed font-semibold">
                  科学的な思考を育むだけでなく、自然に対する「驚き」と「敬意」を大切にする教育を実践しています。
                </p>
              </div>
              <p className="text-[var(--muted)] text-xl leading-relaxed font-light">
                教科書の中の知識を超えて、実際に触れ、観察し、疑問を持つこと。<br />
                そのプロセスこそが、一生モノの学びになると信じています。
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Hobbies Section */}
      <section id="hobbies" className="space-y-12">
        <FadeIn>
          <div className="flex items-end gap-6 mb-12">
            <h3 className="text-5xl font-bold">Hobbies</h3>
            <span className="text-primary font-serif italic text-xl mb-1">Passions & Interests</span>
          </div>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FadeIn delay={200}>
            <div className="p-10 bg-card rounded-3xl border border-border hover:border-primary/50 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-6xl font-serif text-neutral-100 dark:text-neutral-800/20 -z-0 pointer-events-none group-hover:scale-110 transition-transform">古</div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold mb-4">古物収集 (Antiques)</h4>
                <p className="text-neutral-500 leading-relaxed font-light">
                  長い年月を経て今に残る、古道具や古い科学機器を収集しています。
                  傷やサビの一つ一つに刻まれた「物語」と「美」に惹かれます。
                </p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={400}>
            <div className="p-10 bg-card rounded-3xl border border-border hover:border-primary/50 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-6xl font-serif text-neutral-100 dark:text-neutral-800/20 -z-0 pointer-events-none group-hover:scale-110 transition-transform">理</div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold mb-4">自然科学の探究 (Science)</h4>
                <p className="text-neutral-500 leading-relaxed font-light">
                  休日は野山に出かけ、地質や植物の観察、天体観測などを楽しんでいます。
                  世界の仕組みを知ることは、最高の贅沢だと考えています。
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-32 text-center rounded-[3rem] bg-secondary/50 border border-border">
        <FadeIn>
          <h3 className="text-5xl font-bold mb-8 font-serif italic text-primary">Get in Touch</h3>
          <p className="text-neutral-500 mb-12 max-w-lg mx-auto text-lg font-light">
            授業、ワークショップ、または古い道具のお話など、<br />
            何かありましたらお気軽にご連絡ください。
          </p>
          <a
            href="mailto:contact@ushiro-akihito.jp"
            className="inline-block px-12 py-5 bg-primary text-primary-foreground rounded-full font-semibold hover:scale-105 hover:shadow-2xl transition-all duration-300"
          >
            Send Message
          </a>
        </FadeIn>
      </section>
    </div>
  );
}
