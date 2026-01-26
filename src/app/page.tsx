import { FadeIn } from "@/components/FadeIn";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6 space-y-32 py-20">
      {/* Hero Section */}
      <section className="min-h-[60vh] flex flex-col justify-center items-start">
        <FadeIn>
          <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">Welcome to my portfolio</span>
          <h2 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
            Hello, I am <br />
            <span className="text-neutral-400 dark:text-neutral-600">山田 太郎.</span>
          </h2>
          <p className="text-xl md:text-2xl text-neutral-500 max-w-2xl leading-relaxed">
            教育を通じて未来を創る情熱を持った教師です。
            日々の学びと、新しい発見を大切にしています。
          </p>
        </FadeIn>
      </section>

      {/* Profile Section */}
      <section id="about" className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <FadeIn delay={200}>
          <div className="aspect-[4/5] bg-neutral-100 dark:bg-neutral-900 rounded-3xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-0 flex items-center justify-center text-neutral-300 dark:text-neutral-700 text-lg italic">
              [ Portrait Image ]
            </div>
          </div>
        </FadeIn>
        <div className="space-y-8">
          <FadeIn delay={400}>
            <h3 className="text-3xl font-bold mb-4">Profile</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-1">職業</h4>
                <p className="text-xl">教師 (Teacher)</p>
              </div>
              <p className="text-neutral-500 leading-relaxed">
                一人ひとりの生徒の可能性を最大限に引き出すことをモットーに、日々教壇に立っています。
                知識を伝えるだけでなく、自ら考える力を養う教育を追求しています。
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Hobbies Section */}
      <section id="hobbies" className="space-y-12">
        <FadeIn>
          <h3 className="text-3xl font-bold">Hobbies</h3>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FadeIn delay={200}>
            <div className="p-8 bg-neutral-50 dark:bg-neutral-900 rounded-3xl border border-neutral-100 dark:border-neutral-800 hover:border-primary/30 transition-colors group">
              <div className="w-12 h-12 bg-white dark:bg-neutral-800 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h4 className="text-2xl font-bold mb-3">読書 (Reading)</h4>
              <p className="text-neutral-500 leading-relaxed">
                歴史、哲学、サイエンスまで幅広く手に取ります。本を通じて違う時間や場所を旅することが大好きです。
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={400}>
            <div className="p-8 bg-neutral-50 dark:bg-neutral-900 rounded-3xl border border-neutral-100 dark:border-neutral-800 hover:border-primary/30 transition-colors group">
              <div className="w-12 h-12 bg-white dark:bg-neutral-800 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a2.5 2.5 0 012.5 2.5V14a2 2 0 002 2h.145m-1.545 4.91A9 9 0 0020.855 11H18a2 2 0 00-2 2v3a2 2 0 01-2 2h-3l-1 1" />
                </svg>
              </div>
              <h4 className="text-2xl font-bold mb-3">旅行 (Traveling)</h4>
              <p className="text-neutral-500 leading-relaxed">
                長期休暇には国内外を問わず旅に出ます。その土地の空気感や教育環境に触れることで、感性を刺激しています。
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 text-center">
        <FadeIn>
          <h3 className="text-4xl font-bold mb-8">Get in Touch</h3>
          <p className="text-neutral-500 mb-10 max-w-lg mx-auto">
            お仕事のご依頼やお問い合わせは、こちらのメールアドレスまでお気軽にご連絡ください。
          </p>
          <a
            href="mailto:contact@example.com"
            className="inline-block px-10 py-4 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 rounded-full font-semibold hover:scale-105 transition-transform"
          >
            Say Hello
          </a>
        </FadeIn>
      </section>
    </div>
  );
}
