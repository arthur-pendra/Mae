import type { Metadata } from 'next';
import Link from 'next/link';
// Zelfde opmaak als de privacyverklaring, zodat de juridische pagina's gelijk ogen
import styles from '../privacy/privacy.module.css';

export const metadata: Metadata = {
  title: 'Algemene voorwaarden',
  description:
    'De algemene voorwaarden van MAE voor fysiotherapie en leefstijlcoaching: afspraken, tarieven, betalen, afzeggen, aansprakelijkheid en klachten.',
  alternates: { canonical: '/algemene-voorwaarden' },
};

const LAST_UPDATED = '28 november 2026';

export default function AlgemeneVoorwaardenPage() {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className="label label-dark">[ Voorwaarden ]</span>
          <h1 className={`title-chaney ${styles.title} ${styles.titleCompact}`}>
            <span className={styles.titleLine}>Algemene</span>
            <span className={styles.titleLine}>voorwaarden</span>
          </h1>
          <p className={`${styles.intro} par`}>
            Deze voorwaarden gelden voor iedere afspraak, behandeling en ieder traject bij MAE.
            Hieronder lees je wat je van ons mag verwachten, wat we van jou vragen en wat er geldt
            voor tarieven, betalen en afzeggen.
          </p>
          <p className={styles.updated}>Laatst bijgewerkt: {LAST_UPDATED}</p>
        </header>

        <section className={styles.section}>
          <h2 className={styles.heading}>
            <span className={styles.number}>01</span> Wie we zijn
          </h2>
          <p className="par">
            MAE (Move Adapt Evolve) is een handelsnaam van Hal13 B.V. Waar in deze voorwaarden
            &ldquo;MAE&rdquo;, &ldquo;wij&rdquo; of &ldquo;ons&rdquo; staat, bedoelen we Hal13 B.V.
            Met &ldquo;jij&rdquo; bedoelen we iedereen die bij ons een afspraak maakt of een
            behandeling of traject volgt.
          </p>
          <ul className={styles.list}>
            <li>Hal13 B.V., handelend onder de naam MAE</li>
            <li>Waalbroek 3, 6369 TE Simpelveld</li>
            <li>KvK-nummer 99092824</li>
            <li>
              <a href="mailto:info@moveadaptevolve.nl" className={styles.link}>
                info@moveadaptevolve.nl
              </a>
            </li>
            <li>
              <a href="tel:+31614955827" className={styles.link}>
                +31 6 14 95 58 27
              </a>
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>
            <span className={styles.number}>02</span> Wanneer deze voorwaarden gelden
          </h2>
          <p className="par">
            Deze voorwaarden gelden voor alle afspraken, behandelingen en trajecten fysiotherapie
            en leefstijlcoaching van MAE. Spreken we samen iets anders af, dan geldt dat alleen als
            we het schriftelijk bevestigen, bijvoorbeeld per mail of WhatsApp.
          </p>
          <p className="par">
            Train je daarnaast bij Hall XIII, zoals met een lidmaatschap of personal training? Dan
            gelden daarvoor de{' '}
            <a
              href="https://www.hal13.nl/algemene-voorwaarden"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              algemene voorwaarden van Hall XIII
            </a>
            .
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>
            <span className={styles.number}>03</span> Aanmelden en intake
          </h2>
          <p className="par">
            Je meldt je aan via het formulier op deze website, via WhatsApp of per mail. Een
            verwijzing van je huisarts is niet nodig. De overeenkomst begint zodra we je eerste
            afspraak bevestigen.
          </p>
          <p className="par">
            Elk traject start met een intake. Daarin bespreken we je klacht of hulpvraag, je doelen
            en je situatie. Bij fysiotherapie doen we ook een screening en een lichamelijk
            onderzoek. Blijkt dat je beter op een andere plek geholpen wordt, bijvoorbeeld bij je
            huisarts, dan zeggen we dat eerlijk en verwijzen we je door.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>
            <span className={styles.number}>04</span> Wat je van ons mag verwachten
          </h2>
          <p className="par">
            We begeleiden je zo goed als we kunnen, met de zorg die van een goede fysiotherapeut of
            coach verwacht mag worden. Herstel en resultaat hangen ook af van je lichaam en van wat
            je zelf doet, dus een bepaald resultaat kunnen we niet garanderen.
          </p>
          <ul className={styles.list}>
            <li>We maken je plan samen met jou en leggen uit wat we doen en waarom.</li>
            <li>We starten een behandeling pas als je daarmee instemt.</li>
            <li>
              Bij fysiotherapie houden we een dossier bij, zoals de Wet op de geneeskundige
              behandelingsovereenkomst (WGBO) voorschrijft.
            </li>
            <li>Wat je ons vertelt, blijft tussen jou en ons.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>
            <span className={styles.number}>05</span> Wat we van jou vragen
          </h2>
          <ul className={styles.list}>
            <li>
              Vertel ons alles wat belangrijk is voor je behandeling of traject, zoals klachten,
              blessures, medicijnen en eerdere behandelingen. Verandert er iets, laat het ons dan
              weten.
            </li>
            <li>Voer oefeningen en schema&rsquo;s uit zoals we ze samen hebben afgesproken.</li>
            <li>Meld het direct als je pijn krijgt of als een klacht erger wordt.</li>
            <li>
              Ben je jonger dan 16 jaar, dan is ook de toestemming van je ouder of voogd nodig.
            </li>
          </ul>
          <p className={`${styles.note} par`}>
            Train je in de hal, dan gelden ook de{' '}
            <a
              href="https://www.hal13.nl/huisregels"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              huisregels van Hall XIII
            </a>
            .
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>
            <span className={styles.number}>06</span> Tarieven en vergoeding
          </h2>
          <p className="par">
            Je betaalt de tarieven die op deze website staan of die we bij de start van je traject
            met je afspreken. Fysiotherapie is vrijgesteld van btw; bij leefstijlcoaching is de btw
            in de prijs inbegrepen.
          </p>
          <p className="par">
            We werken zonder contracten met zorgverzekeraars. Je betaalt de factuur daarom zelf. Op
            de factuur voor fysiotherapie staan de prestatiecodes, zodat je hem kunt indienen bij je
            zorgverzekeraar. Of en hoeveel je terugkrijgt, hangt af van je aanvullende verzekering:
            dat kun je het best vooraf bij je verzekeraar nagaan.
          </p>
          <p className="par">
            Veranderen onze tarieven, dan laten we dat ruim van tevoren weten. Voor een traject dat
            al loopt, blijft de afgesproken prijs gelden.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>
            <span className={styles.number}>07</span> Betalen
          </h2>
          <p className="par">
            Betaal je factuur binnen 14 dagen na de factuurdatum. Is de factuur dan nog niet
            betaald, dan sturen we je een herinnering met een nieuwe termijn van 14 dagen. Betaal je
            ook daarna niet, dan mogen we de wettelijke rente en de incassokosten in rekening
            brengen die de wet daarvoor toestaat.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>
            <span className={styles.number}>08</span> Afspraken verzetten of afzeggen
          </h2>
          <p className="par">
            Kun je niet komen? Verzet of zeg je afspraak dan uiterlijk 24 uur van tevoren af, via
            WhatsApp, telefoon of mail. Dat is gratis. Zeg je later af of kom je niet, dan mogen we
            de afspraak in rekening brengen. Die kosten vergoedt je zorgverzekeraar niet.
          </p>
          <p className="par">
            Kunnen wij een afspraak niet nakomen, dan laten we het je zo snel mogelijk weten en
            plannen we samen een nieuwe afspraak, zonder kosten voor jou.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>
            <span className={styles.number}>09</span> Duur en stoppen
          </h2>
          <p className="par">
            Bij fysiotherapie betaal je per afspraak. Je kunt altijd stoppen; je betaalt dan alleen
            de afspraken die al hebben plaatsgevonden.
          </p>
          <p className="par">
            Een traject leefstijlcoaching loopt voor de periode die we bij de start met je afspreken
            en schriftelijk bevestigen. Wil je eerder stoppen, neem dan contact met ons op. Kun je
            om medische redenen niet verder, dan zoeken we samen naar een passende oplossing.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>
            <span className={styles.number}>10</span> Aansprakelijkheid
          </h2>
          <p className="par">
            Voor de fysiotherapeutische zorg zelf gelden de regels van de WGBO. Onze
            aansprakelijkheid daarvoor beperken we niet.
          </p>
          <p className="par">
            Voor andere schade, zoals bij leefstijlcoaching, zijn we aansprakelijk tot het bedrag
            dat onze aansprakelijkheidsverzekering in dat geval uitkeert. Die beperking geldt niet
            bij opzet of bewuste roekeloosheid, en niet als de wet een beperking verbiedt.
          </p>
          <ul className={styles.list}>
            <li>
              We zijn niet aansprakelijk voor schade die ontstaat doordat je ons onjuiste of
              onvolledige informatie gaf, of doordat je onze aanwijzingen niet opvolgde.
            </li>
            <li>We zijn niet aansprakelijk voor verlies of diefstal van je spullen.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>
            <span className={styles.number}>11</span> Privacy en je dossier
          </h2>
          <p className="par">
            Hoe we met je gegevens omgaan, lees je in onze{' '}
            <Link href="/privacy" className={styles.link}>
              privacyverklaring
            </Link>
            . Je fysiotherapiedossier bewaren we zo lang als de WGBO voorschrijft. Je mag het altijd
            inzien en er een kopie van vragen.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>
            <span className={styles.number}>12</span> Klachten
          </h2>
          <p className="par">
            Ben je ergens niet tevreden over, bespreek het dan eerst met je fysiotherapeut of coach.
            Lukt dat niet, of kom je er samen niet uit, mail dan naar{' '}
            <a href="mailto:info@moveadaptevolve.nl" className={styles.link}>
              info@moveadaptevolve.nl
            </a>
            . We reageren binnen twee weken en zoeken samen met je naar een oplossing.
          </p>
          <p className="par">
            Gaat je klacht over fysiotherapie en is hij daarmee niet opgelost, dan kun je terecht
            bij de onafhankelijke klachtenregeling en geschilleninstantie die de Wet kwaliteit,
            klachten en geschillen zorg (Wkkgz) voorschrijft. Op verzoek sturen we je de gegevens.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>
            <span className={styles.number}>13</span> Wijzigingen en toepasselijk recht
          </h2>
          <p className="par">
            We kunnen deze voorwaarden aanpassen. De nieuwste versie staat altijd op deze pagina,
            met de datum bovenaan. Belangrijke wijzigingen laten we je van tevoren weten. Op onze
            afspraken is Nederlands recht van toepassing.
          </p>
        </section>

        <footer className={styles.footer}>
          <Link href="/" className="btn-accent">
            <span>Terug naar home</span>
          </Link>
        </footer>
      </div>
    </main>
  );
}
