"use client";

import Image from "next/image";
import { dictionary } from "../data/i18n";
import { useEffect, useState } from "react";
import { profile, trustSignals } from "../data/portfolio";

const pulls = [
  {
    org: "Brazilian Federal Government",
    repo: "Ro-dou",
    lang: "Python · HTML",
    id: 388,
    base: "gestaogovbr/Ro-dou",
    pt: "Tabelas preservadas nos e-mails do governo brasileiro",
    en: "Preserving tables in Brazilian government emails",
    detail: [
      "Corrigi uma regressão no sanitizador HTML que removia tabelas das publicações enviadas por e-mail. Preservei legendas e células mescladas, mantendo os bloqueios de conteúdo inseguro. Validei com 474 testes e envio local de e-mails nos quatro modos de conteúdo.",
      "I fixed an HTML sanitizer regression that stripped tables from publications sent by email. I preserved captions and merged cells while retaining unsafe-content restrictions. Validation included 474 tests and local email delivery across all four content modes.",
    ],
  },
  {
    org: "U.S. Federal Government",
    repo: "Data.gov",
    lang: "Python · Jinja · CSS",
    id: 523,
    base: "GSA/datagov-catalog",
    pt: "Proteção contra spam nos formulários de contato",
    en: "Spam protection for contact forms",
    detail: [
      "Reforcei os honeypots da página de contato e dos três formulários de widget com um campo de texto oculto via CSS. Padronizei a implementação com uma macro Jinja e adicionei logs de bloqueio sem registrar o conteúdo enviado. Validei com 429 testes unitários e 21 testes de navegador em Chromium, Firefox e WebKit.",
      "I strengthened honeypots on the contact page and all three widget forms with a CSS-concealed text field. I standardized the implementation with a shared Jinja macro and added blocked-submission logs without recording submitted content. Validation included 429 unit tests and 21 browser tests across Chromium, Firefox and WebKit.",
    ],
  },
  {
    org: "U.S. Federal Government",
    repo: "Data.gov",
    lang: "SCSS · Python",
    id: 521,
    base: "GSA/datagov-catalog",
    pt: "Cores acessíveis no sistema do governo federal dos EUA",
    en: "Accessible colors in a U.S. federal government system",
    detail: [
      "Restaurei as cores dos indicadores de formato de arquivo no Data.gov, corrigindo a prioridade das regras SCSS. Garanti contraste mínimo de 4,5:1 nas 13 cores e adicionei 20 testes de navegador para detectar regressões de acessibilidade.",
      "I restored file format badge colors on Data.gov by fixing SCSS rule specificity. All 13 colors meet the 4.5:1 contrast requirement. I added 20 browser tests to catch accessibility regressions.",
    ],
  },
  {
    org: "Google",
    repo: "gVisor",
    lang: "Go · C++",
    id: 17107,
    base: "gvisor/gvisor",
    pt: "Quem pode ler os dados de um processo?",
    en: "Who can read another process’s file metadata?",
    detail: [
      "Corrigi a verificação de permissões em /proc/[pid]/fdinfo. O gVisor agora exige acesso de leitura via ptrace, como no Linux. Escrevi testes para processos do mesmo usuário e de usuários diferentes.",
      "I fixed permission checks in /proc/[pid]/fdinfo. gVisor now requires ptrace read access as Linux does. I added tests for processes belonging to the same user and to different users.",
    ],
  },
  {
    org: "Cloudflare",
    repo: "Chanfana",
    lang: "TypeScript",
    id: 393,
    base: "cloudflare/chanfana",
    pt: "Migração da documentação para o ReDoc 3",
    en: "Migrating the API docs to ReDoc 3",
    detail: [
      "Atualizei o carregamento da interface para módulos ES, fixei a versão 3.1.0 e deixei a telemetria desativada por padrão.",
      "I switched the docs UI to ES modules, pinned version 3.1.0 and disabled telemetry by default.",
    ],
  },
  {
    org: "Cloudflare",
    repo: "Chanfana",
    lang: "TypeScript",
    id: 388,
    base: "cloudflare/chanfana",
    pt: "Controle sobre as extensões exibidas na API",
    en: "Control over which API extensions appear",
    detail: [
      "Adicionei redoc_options aos adaptadores Hono e itty-router para configurar os atributos do ReDoc. Cobri a mudança com 23 novos cenários de teste.",
      "I added redoc_options to the Hono and itty-router adapters so developers can configure ReDoc attributes. I covered the change with 23 new test cases.",
    ],
  },
];


function OrganizationIcon({ org }: { org: string }) {
  if (org === "Brazilian Federal Government") {
    return (
      <svg className="org-icon org-icon-wide" viewBox="0 0 57 39" aria-hidden="true" focusable="false">
        <rect width="57" height="39" fill="#009b3a"/><path d="M28.5 4 52 19.5 28.5 35 5 19.5Z" fill="#ffdf00"/><circle cx="28.5" cy="19.5" r="10" fill="#002776"/><path d="M19 17q10-1 19 6" fill="none" stroke="#fff" stroke-width="2"/>
      </svg>
    );
  }
  if (org === "Google") {
    return (
      <svg className="org-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.33 2.98-7.36z"/>
        <path fill="#34A853" d="M12 22c2.7 0 4.96-.9 6.62-2.42l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.07v2.59A10 10 0 0 0 12 22z"/>
        <path fill="#FBBC05" d="M6.41 13.91a6 6 0 0 1 0-3.82V7.5H3.07a10 10 0 0 0 0 9z"/>
        <path fill="#EA4335" d="M12 5.97c1.47 0 2.79.51 3.82 1.51l2.86-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.93 5.5l3.34 2.59A6 6 0 0 1 12 5.97z"/>
      </svg>
    );
  }
  if (org === "Cloudflare") {
    return (
      <svg className="org-icon org-icon-wide" viewBox="0 0 64 40" aria-hidden="true" focusable="false">
        <path fill="#f6821f" d="M3 31h42c8-1 10-11 3-16C43 0 22 0 18 16 8 13 1 21 3 31z"/>
        <path fill="#fbad41" d="M37 33h25c1-12-12-18-19-10z"/>
      </svg>
    );
  }
  return (
    <svg className="org-icon org-icon-wide" viewBox="0 0 57 39" aria-hidden="true" focusable="false">
      <rect width="57" height="39" fill="#fff"/>
      {Array.from({ length: 7 }, (_, i) => <rect key={i} y={i * 6} width="57" height="3" fill="#b83445"/>)}
      <rect width="23" height="21" fill="#29436f"/>
      {Array.from({ length: 50 }, (_, i) => {
        const row = Math.floor(i / 11) * 2 + (i % 11 >= 6 ? 1 : 0);
        const col = i % 11 >= 6 ? i % 11 - 6 : i % 11;
        return <circle key={i} cx={2 + col * 3.7 + (row % 2 ? 1.85 : 0)} cy={2 + row * 2.1} r=".65" fill="#fff"/>;
      })}
    </svg>
  );
}

export default function Home() {
  const [en, setEn] = useState(false);
  const t = (pt: string, eng: string) => (en ? eng : pt);
  useEffect(() => {
    document.documentElement.lang = en ? "en" : "pt-BR";
  }, [en]);

  return (
    <>
      <a className="skip" href="#main">
        {t("Pular para o conteúdo", "Skip to content")}
      </a>
      <header>
        <div className="wrap nav">
          <a className="brand" href="#main">
            rm<span>/</span>
          </a>
          <nav>
            <a href="#opensource">Open source</a>
            <a href="#experiencia">{t("Experiência", "Experience")}</a>
            <a href="#certificacoes">{t("Certificações", "Certifications")}</a>
          </nav>
          <button
            onClick={() => setEn(!en)}
            aria-label={t("Switch to English", "Mudar para português")}
          >
            {en ? "PT" : "EN"}
          </button>
        </div>
      </header>
      <main id="main">
        <div className="wrap hero">
          <div className="bio">
            <p className="eyebrow">
              {t("Engenharia de software", "Software engineering")}{" "}
              <span>/</span> {t("Brasil", "Brazil")}
            </p>
            <h1>
              Rafael
              <br />
              <i>Molina.</i>
            </h1>
            <p className="lede">
              {t(
                "Sou engenheiro de software e contribuidor open source. Trabalho com arquitetura de sistemas, APIs e testes automatizados. Gosto de investigar um problema até entender o que precisa mudar no código.",
                "I’m a software engineer and open source contributor. I work on system architecture, APIs and automated tests. I like tracing a problem until I understand what needs to change in the code.",
              )}
            </p>
            <div className="actions">
              <a className="primary" href="#opensource">
                {t("Explorar contribuições", "Explore contributions")} ↓
              </a>
              <a href={en ? "/Rafael_Oliveira_Molina_EN.pdf" : "/Rafael_Oliveira_Molina.pdf"}>
                {t("Currículo", "Résumé")} ↗
              </a>
            </div>
          </div>
          <figure className="portrait">
            <Image
              priority
              width={460}
              height={520}
              src="/rafael-system.jpeg"
              alt="Rafael Molina"
            />
            <figcaption>
              <span>Rafael Oliveira Molina</span>
              <span>{t("Engenheiro de software", "Software Engineer")}</span>
            </figcaption>
          </figure>
        </div>
        <section id="opensource" className="ink">
          <div className="wrap">
            <div className="sectionhead">
              <div>
                <p className="eyebrow">
                  GitHub /{" "}
                  {t("Contribuições selecionadas", "Selected contributions")}
                </p>
                <h2>
                  Open source<span>.</span>
                </h2>
              </div>
              <a href="https://github.com/search?q=is%3Apr+is%3Amerged+is%3Apublic+author%3Arafamolina1&type=pullrequests">
                {t("Todos os merges públicos", "All public merges")} ↗
              </a>
            </div>
            {pulls.map((p) => (
              <article className="pull" key={p.base + "/" + p.id}>
                <div className="repo">
                  <div className="org-heading"><OrganizationIcon org={p.org} /><strong>{p.org}</strong></div>
                  <small>
                    {p.repo} · {p.lang}
                  </small>
                </div>
                <div>
                  <h3>
                    <a href={"https://github.com/" + p.base + "/pull/" + p.id}>
                      {en ? p.en : p.pt}
                    </a>
                  </h3>
                  <p>{p.detail[en ? 1 : 0]}</p>
                </div>
                <a
                  className="pr"
                  aria-label={"Pull request " + p.id}
                  href={"https://github.com/" + p.base + "/pull/" + p.id}
                >
                  #{p.id} ↗
                </a>
              </article>
            ))}
          </div>
        </section>
        <section id="experiencia" className="wrap chapter">
          <p className="eyebrow">
            {t("Trajetória profissional", "Career history")}
          </p>
          <h2>
            {t("Experiência", "Experience")}
            <span>.</span>
          </h2>
          <div className="jobs">
            {[
              [
                "Domus Control",
                t("Abr. 2026 — atual", "Apr. 2026 — present"),
                "600 → 6.000",
                t("testes automatizados", "automated tests"),
                t(
                  "Ampliei a suíte de testes do SaaS de gestão eclesiástica. Trabalho no backend multi-tenant com PHP, Laravel e PostgreSQL.",
                  "I grew the automated test suite for a church management SaaS. I work on its multi-tenant backend with PHP, Laravel and PostgreSQL.",
                ),
              ],
              [
                "Zinger Transportation",
                "2025 — 2026",
                "20 → 60",
                t("cargas por segundo", "loads per second"),
                t(
                  "Tripliquei a vazão do processamento de cargas com melhorias nos microsserviços e na mensageria da operação logística no Texas.",
                  "I tripled freight processing throughput by improving microservices and messaging for the logistics operation in Texas.",
                ),
              ],
              [
                "Autonomus",
                t("2023 — atual", "2023 — present"),
                "2",
                t("apps publicados", "apps shipped"),
                t(
                  "Cofundei um marketplace de serviços. Construí o backend Laravel e participei da publicação dos apps Flutter de clientes e prestadores. Fui parar na Globo.",
                  "I co-founded a services marketplace, built its Laravel backend and helped ship the Flutter apps for customers and providers. I even ended up on Globo.",
                ),
              ],
            ].map(([name, period, metric, unit, body]) => (
              <article key={name}>
                <small>{period}</small>
                <h3>{name}</h3>
                <div className="metric">
                  {en ? metric.replace("6.000", "6,000") : metric}
                </div>
                <b>{unit}</b>
                <p>{body}</p>
                {name === "Autonomus" && (
                  <a href={trustSignals[0].href}>
                    {t("Matéria na Globo", "Featured on Globo")} ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      </main>
      <section className="wrap qualifications">
        <h2>
          {t("Formação e idiomas", "Education and languages")}
          <span>.</span>
        </h2>
        <p>
          {t(
            "Estudo Análise e Desenvolvimento de Sistemas na FGV, com conclusão prevista para abril de 2027. Falo português, inglês (Cambridge C2) e espanhol avançado.",
            "I study Systems Analysis and Development at FGV and expect to graduate in April 2027. I speak Portuguese, English (Cambridge C2) and advanced Spanish.",
          )}
        </p>
        <h2 id="certificacoes">
          {t("Certificações", "Certifications")}
          <span>.</span>
        </h2>
        <ul className="credential-list">
          {dictionary[en ? "en" : "pt-BR"].credentials.items.map((c) => (
            <li key={c.title}>
              <strong>
                {c.href ? <a href={c.href}>{c.title} ↗</a> : c.title}
              </strong>
              <small>{c.issuer}</small>
            </li>
          ))}
        </ul>
        <a href="https://www.linkedin.com/in/rafaelmolinadev/details/certifications/">
          {t(
            "Ver certificações no LinkedIn",
            "View certifications on LinkedIn",
          )}{" "}
          ↗
        </a>
      </section>
      <footer>
        <div className="wrap">
          <h2>
            {t("Contato", "Contact")}
            <span>.</span>
          </h2>
          <a className="email" href={"mailto:" + profile.email}>
            {profile.email} ↗
          </a>
          <div className="footerlinks">
            <a href={profile.linkedin}>LinkedIn ↗</a>
            <a href={profile.github}>GitHub ↗</a>
            <a href={en ? "/Rafael_Oliveira_Molina_EN.pdf" : "/Rafael_Oliveira_Molina.pdf"}>
              {t("Currículo", "Résumé")} ↗
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
