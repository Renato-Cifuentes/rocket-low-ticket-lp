import { createFileRoute } from "@tanstack/react-router";
import home from "@/assets/home.png.asset.json";
import guia from "@/assets/guia.png.asset.json";
import especialistas from "@/assets/especialistas.png.asset.json";
import estrategias from "@/assets/estrategias.png.asset.json";

const CHECKOUT_URL = "#oferta";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rocket — Seu marketing pronto em 14 dias | R$ 57,90" },
      { name: "description", content: "Portal Rocket: plano guiado de 14 dias para seu negócio ser encontrado, atrair e vender. Por R$ 57,90 ou 12x de R$ 5,89." },
      { property: "og:title", content: "Rocket — Seu marketing pronto em 14 dias" },
      { property: "og:description", content: "Plano guiado de 14 dias por R$ 57,90 ou 12x de R$ 5,89." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Cta({ label = "Quero acessar agora" }: { label?: string }) {
  return (
    <a href={CHECKOUT_URL} className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-base font-bold text-primary-foreground transition hover:scale-[1.03]">
      {label} →
    </a>
  );
}

function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
      <div className="flex gap-1.5 border-b border-border px-4 py-3">
        <span className="size-2.5 rounded-full bg-muted-foreground/40" />
        <span className="size-2.5 rounded-full bg-muted-foreground/40" />
        <span className="size-2.5 rounded-full bg-primary/70" />
      </div>
      <img src={src} alt={alt} loading="lazy" className="w-full" />
    </div>
  );
}

const dias = [
  "WhatsApp Business", "Atendimento pronto", "Uma oferta irresistível", "Sua empresa no Google",
  "Instagram profissional", "Conteúdo que vende", "Prova social", "Primeira campanha",
];

const beneficios = [
  ["Plano de 14 dias", "Um passo por dia, do WhatsApp à sua primeira campanha. Sem enrolação."],
  ["170 tarefas guiadas", "Checklist com progresso salvo. Você sempre sabe o que fazer em seguida."],
  ["Estratégias prontas", "Ideias testadas para atrair, conectar e converter clientes locais."],
  ["Materiais de apoio", "Tutoriais das plataformas e fichas para acompanhar seus resultados."],
  ["Feito por especialistas", "Criado pelos donos da agência Rocket Assessoria."],
  ["No seu ritmo", "Acesse do celular ou computador, quando quiser."],
];

const faq = [
  ["Preciso entender de marketing?", "Não. O guia foi feito para quem vai divulgar o próprio negócio pela primeira vez."],
  ["Como recebo o acesso?", "Logo após a compra você recebe seu convite para entrar no portal."],
  ["Quanto tempo leva por dia?", "Poucos minutos. Cada dia tem tarefas curtas e objetivas."],
  ["Quem desenvolveu o sistema?", "Renato Cifuentes e Felipe Nunes, especialistas e donos da agência de marketing Rocket Assessoria."],
  ["Tem garantia?", "Sim, 7 dias. Se não gostar, devolvemos 100% do valor."],
  ["É pagamento único?", "Sim: R$ 57,90 à vista ou em até 12x de R$ 5,89."],
];

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-display text-xl text-primary">🚀 Rocket Soluções</span>
        <a href={CHECKOUT_URL} className="rounded-full border border-primary/50 px-5 py-2 text-sm font-semibold text-primary hover:bg-gold-soft">Garantir acesso</a>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-10 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-primary">Criado pelos donos da Rocket Assessoria</p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.1] md:text-6xl">
            Seu negócio pronto para <em className="text-primary">vender no digital</em> em 14 dias.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Um sistema que te guia, dia após dia, para ser encontrado, atrair clientes e vender mais. Estratégia e tecnologia num só lugar.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Cta />
            <p className="text-sm text-muted-foreground">12x de <strong className="text-foreground">R$ 5,89</strong><br />ou R$ 57,90 à vista</p>
          </div>
        </div>
        <img src={home.url} alt="Tela inicial do portal Rocket" className="rounded-2xl border border-border shadow-2xl" />
      </section>

      <section className="border-y border-border bg-card/50">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-6 py-10 text-center">
          {[["14", "dias de ação"], ["170", "tarefas guiadas"], ["4", "etapas completas"]].map(([n, l]) => (
            <div key={l}><p className="font-display text-4xl font-extrabold text-primary">{n}</p><p className="text-sm text-muted-foreground">{l}</p></div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-center font-display text-3xl font-extrabold md:text-4xl">Veja o sistema por dentro</h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">Seu plano de crescimento organizado, com progresso salvo e tudo que você precisa em cada etapa.</p>
        <div className="mt-14"><Shot src={guia.url} alt="Plano de 14 dias com checklist" /></div>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <Shot src={estrategias.url} alt="Página de estratégias" />
          <Shot src={especialistas.url} alt="Página dos especialistas" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="font-display text-3xl font-extrabold md:text-4xl">O que você recebe</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {beneficios.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 size-9 rounded-full bg-gold-soft" />
              <h3 className="text-lg font-bold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="font-display text-3xl font-extrabold md:text-4xl">Pequenos passos. <em className="text-primary">Grandes resultados.</em></h2>
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {dias.map((d, i) => (
            <li key={d} className="rounded-xl border border-border p-4">
              <p className="text-xs font-bold text-primary">DIA {String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 font-semibold">{d}</p>
            </li>
          ))}
          <li className="rounded-xl border border-dashed border-primary/50 p-4 text-sm text-muted-foreground sm:col-span-2 lg:col-span-4">…e mais 6 dias até a sua primeira campanha.</li>
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-10 rounded-3xl border border-border bg-card p-8 md:grid-cols-[1fr_1.2fr] md:p-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Quem criou</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold md:text-4xl">Desenvolvido por quem vive marketing todos os dias</h2>
          </div>
          <p className="text-muted-foreground">O sistema Rocket foi criado por <strong className="text-foreground">Renato Cifuentes e Felipe Nunes</strong>, especialistas da área e donos da <strong className="text-foreground">agência de marketing Rocket Assessoria</strong>. Tudo o que eles aplicam com os clientes da agência foi organizado em um passo a passo simples, para você colocar em prática sozinho, no seu ritmo.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="font-display text-3xl font-extrabold md:text-4xl">É para você se…</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {["Tem um negócio local e quer mais clientes", "Nunca divulgou seu negócio na internet", "Não tem verba para contratar uma agência agora", "Quer um passo a passo claro, sem enrolação"].map((x) => (
            <li key={x} className="flex gap-3 rounded-xl border border-border bg-card p-4"><span className="font-bold text-primary">✓</span>{x}</li>
          ))}
        </ul>
      </section>

      <section id="oferta" className="px-6 pb-24">
        <div className="mx-auto max-w-md overflow-hidden rounded-3xl border-2 border-primary bg-card">
          <div className="bg-primary py-3 text-center text-sm font-extrabold uppercase tracking-widest text-primary-foreground">Acesso completo ao sistema</div>
          <div className="p-8">
            <ul className="space-y-3 text-sm">
              {["Plano completo de 14 dias", "170 tarefas com progresso salvo", "Estratégias prontas para aplicar", "Materiais de apoio e tutoriais", "Método da Rocket Assessoria"].map((x) => (
                <li key={x} className="flex gap-3 border-b border-border pb-3"><span className="font-bold text-primary">✓</span>{x}</li>
              ))}
            </ul>
            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground">Pagamento único · acesso imediato</p>
              <p className="mt-3 text-lg font-semibold">12x de</p>
              <p className="text-6xl font-extrabold tracking-tight text-primary">R$ 5,89</p>
              <p className="mt-1 text-muted-foreground">ou R$ 57,90 à vista</p>
            </div>
            <a href={CHECKOUT_URL} className="mt-8 block rounded-xl bg-primary py-4 text-center text-lg font-extrabold uppercase text-primary-foreground transition hover:brightness-110">Quero meu acesso</a>
            <p className="mt-4 text-center text-xs text-muted-foreground">🔒 Compra 100% segura · Garantia de 7 dias</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24">
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-card p-8 text-center sm:flex-row sm:text-left">
          <div className="flex size-24 shrink-0 flex-col items-center justify-center rounded-full border-4 border-primary text-primary"><span className="text-3xl font-extrabold leading-none">7</span><span className="text-xs font-bold">DIAS</span></div>
          <div><h3 className="text-xl font-extrabold">Garantia incondicional de 7 dias</h3><p className="mt-2 text-sm text-muted-foreground">Entre, teste e aplique. Se não gostar, peça o reembolso em até 7 dias e devolvemos 100% do valor.</p></div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24">
        <h2 className="text-center font-display text-3xl font-extrabold md:text-4xl">Perguntas frequentes</h2>
        <div className="mt-10 space-y-3">
          {faq.map(([q, a]) => (
            <details key={q} className="rounded-xl border border-border bg-card p-5">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-3 text-sm text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">Rocket Assessoria · Seu próximo nível começa aqui.</footer>
    </main>
  );
}
