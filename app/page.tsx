import Link from "next/link";
import { Quiz } from "./components/Quiz";

const sections = [
  { id: "intro", label: "Introduction" },
  { id: "bases", label: "Qu'est-ce qu'une cellule canc?reuse ?" },
  { id: "marqueurs", label: "Marqueurs du cancer (Hallmarks)" },
  { id: "initiation", label: "Comment le cancer commence" },
  { id: "microenv", label: "Microenvironnement tumoral" },
  { id: "metastases", label: "M?tastases" },
  { id: "depistage", label: "D?pistage et diagnostic" },
  { id: "traitements", label: "Traitements" },
  { id: "prevention", label: "Pr?vention et hygi?ne de vie" },
  { id: "mythes", label: "Mythes vs R?alit?s" },
  { id: "glossaire", label: "Glossaire" },
  { id: "references", label: "R?f?rences" }
];

export default function Page() {
  return (
    <main>
      <div className="container hero">
        <h1>Comprendre les Cellules Canc?reuses</h1>
        <p>
          Une pr?sentation ?ducative, claire et structur?e, pour appr?hender les bases
          biologiques du cancer, du d?pistage aux traitements.
        </p>
      </div>

      <div className="container grid">
        <nav className="toc" aria-label="Table des mati?res">
          <h3>Sommaire</h3>
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <Link href={`#${s.id}`}>{s.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <article>
          <section id="intro" className="card">
            <h2>Introduction</h2>
            <p className="muted">
              Le cancer n'est pas une seule maladie mais un ensemble de maladies
              caract?ris?es par une croissance et une division incontr?l?es de cellules
              anormales. Cette ressource vise ? rendre accessibles les concepts cl?s.
            </p>
            <div className="chips" style={{ marginTop: 8 }}>
              <span className="chip">P?dagogie</span>
              <span className="chip">Biologie cellulaire</span>
              <span className="chip">Pr?vention</span>
            </div>
          </section>

          <section id="bases" className="card">
            <h2>Qu'est-ce qu'une cellule canc?reuse ?</h2>
            <p>
              Une cellule canc?reuse est une cellule qui a accumul? des alt?rations
              g?n?tiques et ?pig?n?tiques lui conf?rant des avantages de croissance et
              de survie. Elle se divise plus qu'elle ne le devrait, ignore certains
              signaux de l'organisme et peut envahir des tissus voisins.
            </p>
            <div className="facts" style={{ marginTop: 8 }}>
              <div className="fact">
                <span>?</span>
                <span>Les mutations affectent des g?nes cl?s (oncog?nes, g?nes suppresseurs de tumeurs).</span>
              </div>
              <div className="fact">
                <span>?</span>
                <span>Ces alt?rations ne sont pas toutes h?rit?es: beaucoup surviennent au cours de la vie.</span>
              </div>
            </div>
          </section>

          <section id="marqueurs" className="card">
            <h2>Marqueurs du cancer (Hallmarks)</h2>
            <p className="muted">D'apr?s Hanahan & Weinberg.</p>
            <div className="chips" style={{ marginTop: 8 }}>
              <span className="chip">Prolif?ration soutenue</span>
              <span className="chip">?chappement ? l'apoptose</span>
              <span className="chip">Insensibilit? ? l'inhibition de croissance</span>
              <span className="chip">Angiogen?se</span>
              <span className="chip">Invasion et m?tastases</span>
              <span className="chip">Instabilit? g?nomique</span>
              <span className="chip">Reprogrammation ?nerg?tique</span>
              <span className="chip">?chappement immunitaire</span>
            </div>
            <p style={{ marginTop: 8 }} className="note">
              Les ? marqueurs ? d?crivent des comportements r?currents des cellules
              canc?reuses plut?t qu'une cause unique.
            </p>
          </section>

          <section id="initiation" className="card">
            <h2>Comment le cancer commence</h2>
            <p>
              Le processus d?bute souvent par une mutation dans une cellule somatique
              due ? des facteurs endog?nes (erreurs de r?plication, inflammation) ou
              exog?nes (tabac, UV, agents chimiques, infections). La progression
              implique s?lection clonale et micro-environnement permissif.
            </p>
          </section>

          <section id="microenv" className="card">
            <h2>Microenvironnement tumoral</h2>
            <p>
              Les cellules canc?reuses interagissent avec des fibroblastes, cellules
              immunitaires, vaisseaux sanguins et matrice extracellulaire. Ces
              interactions modulent croissance, invasion, r?ponse immunitaire et
              sensibilit? aux traitements.
            </p>
          </section>

          <section id="metastases" className="card">
            <h2>M?tastases</h2>
            <p>
              La m?tastase est la propagation ? distance via la circulation sanguine
              ou lymphatique apr?s invasion locale. Elle repr?sente la principale cause
              de mortalit? li?e au cancer.
            </p>
          </section>

          <section id="depistage" className="card">
            <h2>D?pistage et diagnostic</h2>
            <ul>
              <li>Mammographie, coloscopie, test HPV, scanner faible dose (selon risques).</li>
              <li>Biopsie et anatomo-pathologie confirment le diagnostic.</li>
              <li>Biomarqueurs, imagerie et profils mol?culaires orientent le traitement.</li>
            </ul>
          </section>

          <section id="traitements" className="card">
            <h2>Traitements</h2>
            <ul>
              <li>Chirurgie: retrait de la tumeur quand possible.</li>
              <li>Radioth?rapie: ciblage local des cellules tumorales.</li>
              <li>Chimioth?rapie: agents syst?miques cytotoxiques.</li>
              <li>Th?rapies cibl?es: ciblent des alt?rations mol?culaires sp?cifiques.</li>
              <li>Immunoth?rapie: stimule le syst?me immunitaire (ex: inhibiteurs de points de contr?le).</li>
            </ul>
            <p className="note" style={{ marginTop: 8 }}>
              Le choix th?rapeutique est personnalis? selon le type de cancer, le stade,
              les alt?rations mol?culaires et l'?tat g?n?ral du patient.
            </p>
          </section>

          <section id="prevention" className="card">
            <h2>Pr?vention et hygi?ne de vie</h2>
            <ul>
              <li>Tabac: l'arr?t est le levier le plus efficace.</li>
              <li>Alcool: limiter la consommation.</li>
              <li>Vaccination: HPV, h?patite B selon recommandations.</li>
              <li>Protection solaire et d?pistages r?guliers adapt?s ? l'?ge et aux risques.</li>
              <li>Activit? physique, alimentation ?quilibr?e et sommeil suffisant.</li>
            </ul>
          </section>

          <section id="mythes" className="card">
            <h2>Mythes vs R?alit?s</h2>
            <div className="facts">
              <div className="fact">
                <span>?</span>
                <span><strong>R?alit?:</strong> Le sucre ne ? nourrit ? pas uniquement le cancer; toutes les cellules utilisent le glucose.</span>
              </div>
              <div className="fact">
                <span>?</span>
                <span><strong>R?alit?:</strong> Les traitements modernes sont de plus en plus cibl?s et personnalis?s.</span>
              </div>
              <div className="fact">
                <span>?</span>
                <span><strong>R?alit?:</strong> Les m?decines compl?mentaires ne remplacent pas les traitements valid?s.</span>
              </div>
            </div>
          </section>

          <section id="glossaire" className="card">
            <h2>Glossaire</h2>
            <p><span className="badge">Oncog?ne</span> ? G?ne favorisant la prolif?ration quand il est activ?.</p>
            <p><span className="badge">G?ne suppresseur de tumeur</span> ? G?ne freinant la croissance; sa perte favorise le cancer.</p>
            <p><span className="badge">Apoptose</span> ? Mort cellulaire programm?e.</p>
            <p><span className="badge">Angiogen?se</span> ? Formation de nouveaux vaisseaux sanguins.</p>
          </section>

          <section id="references" className="card">
            <h2>R?f?rences (pour aller plus loin)</h2>
            <ul>
              <li>Hanahan D, Weinberg RA. Hallmarks of Cancer: The Next Generation. Cell.</li>
              <li>INCa (Institut National du Cancer) ? ressources grand public.</li>
              <li>OMS ? Fiches d'information sur le cancer.</li>
            </ul>
          </section>

          <Quiz />

          <footer className="footer">
            <span>? {new Date().getFullYear()} ? Ressource ?ducative. </span>
            <span className="muted">Cette page n'est pas un avis m?dical.</span>
          </footer>
        </article>
      </div>
    </main>
  );
}
