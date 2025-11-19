import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function BeweegnormTool() {
  const [woningen, setWoningen] = React.useState(1000);
  const [m2PerWoning, setM2PerWoning] = React.useState(1);
  const [investPerM2, setInvestPerM2] = React.useState(350);
  const [onderhoudPerM2, setOnderhoudPerM2] = React.useState(15);
  const [horizon, setHorizon] = React.useState(30);
  const [welvaartFactor, setWelvaartFactor] = React.useState(2);

  const totaalM2 = woningen * m2PerWoning;
  const totaleInvestering = totaalM2 * investPerM2;
  const jaarlijksOnderhoud = totaalM2 * onderhoudPerM2;
  const totaalOnderhoudHorizon = jaarlijksOnderhoud * horizon;
  const bredeWelvaartWaarde = (totaleInvestering + totaalOnderhoudHorizon) * welvaartFactor;

  const data = [
    { name: "Investering eenmalig", waarde: totaleInvestering },
    { name: `Onderhoud ${horizon} jr`, waarde: totaalOnderhoudHorizon },
    { name: "Brede welvaart (geschat)", waarde: bredeWelvaartWaarde },
  ];

  return (
    <div className="tool-grid">
      <section className="card card-blue">
        <h2>🔍 Beweegnorm & ruimteclaim</h2>
        <p>
          Deze tool rekent de <strong>ruimteclaim</strong> en financiële impact van de beweegnorm door:
          <br />
          <em>minimaal 1 m² beweegvriendelijke openbare ruimte per woning.</em>
        </p>

        <div className="grid-2">
          <div className="field">
            <label>Aantal woningen</label>
            <input
              type="number"
              min={0}
              value={woningen}
              onChange={(e) => setWoningen(Number(e.target.value) || 0)}
            />
          </div>
          <div className="field">
            <label>m² per woning (norm)</label>
            <input
              type="number"
              min={0}
              step="0.1"
              value={m2PerWoning}
              onChange={(e) => setM2PerWoning(Number(e.target.value) || 0)}
            />
          </div>
        </div>

        <div className="highlight highlight-blue">
          <div className="highlight-row">
            <span>Totale ruimteclaim</span>
            <strong>{totaalM2.toLocaleString("nl-NL")} m²</strong>
          </div>
          <small>Op te nemen in gebieds-/bestemmingsplannen als minimale beweegvriendelijke openbare ruimte.</small>
        </div>
      </section>

      <section className="card card-green">
        <h2>💶 Investering & onderhoud</h2>
        <p>Stel de richtbedragen per m² in om de totale investering en onderhoudskosten te bepalen.</p>

        <div className="grid-2">
          <div className="field">
            <label>Investering per m²</label>
            <input
              type="number"
              min={0}
              value={investPerM2}
              onChange={(e) => setInvestPerM2(Number(e.target.value) || 0)}
            />
          </div>
          <div className="field">
            <label>Onderhoud per m² / jaar</label>
            <input
              type="number"
              min={0}
              value={onderhoudPerM2}
              onChange={(e) => setOnderhoudPerM2(Number(e.target.value) || 0)}
            />
          </div>
          <div className="field">
            <label>Rekenhorizon (jaar)</label>
            <input
              type="number"
              min={1}
              value={horizon}
              onChange={(e) => setHorizon(Number(e.target.value) || 1)}
            />
          </div>
          <div className="field">
            <label>Brede-welvaartfactor</label>
            <input
              type="number"
              min={0}
              step="0.1"
              value={welvaartFactor}
              onChange={(e) => setWelvaartFactor(Number(e.target.value) || 0)}
            />
          </div>
        </div>

        <div className="grid-2">
          <div className="highlight highlight-green">
            <div className="highlight-row">
              <span>Totale investering</span>
              <strong>€ {totaleInvestering.toLocaleString("nl-NL")}</strong>
            </div>
            <small>Eenmalige aanleg van beweegvriendelijke openbare ruimte.</small>
          </div>
          <div className="highlight highlight-green">
            <div className="highlight-row">
              <span>Onderhoud {horizon} jaar</span>
              <strong>€ {totaalOnderhoudHorizon.toLocaleString("nl-NL")}</strong>
            </div>
            <small>Jaarlijks beheer & onderhoud over de gekozen horizon.</small>
          </div>
        </div>
      </section>

      <section className="card card-amber full-width">
        <h2>🌍 Brede welvaart impact</h2>
        <p>
          Op basis van de totale kosten wordt een indicatieve <strong>brede-welvaartopbrengst</strong> berekend
          (bijvoorbeeld via lagere zorgkosten, hogere leefkwaliteit en sterkere sociale cohesie).
        </p>

        <div className="grid-3">
          <div className="highlight highlight-amber">
            <div className="highlight-row">
              <span>Totale kosten</span>
              <strong>
                € {(totaleInvestering + totaalOnderhoudHorizon).toLocaleString("nl-NL")}
              </strong>
            </div>
            <small>Som van investering en onderhoud over de horizon.</small>
          </div>
          <div className="highlight highlight-amber">
            <div className="highlight-row">
              <span>Brede-welvaartfactor</span>
              <strong>× {welvaartFactor.toLocaleString("nl-NL")}</strong>
            </div>
            <small>In te vullen op basis van kengetallen (bijv. RIVM, Mulier, CPB).</small>
          </div>
          <div className="highlight highlight-amber">
            <div className="highlight-row">
              <span>Geschatte opbrengst</span>
              <strong>€ {bredeWelvaartWaarde.toLocaleString("nl-NL")}</strong>
            </div>
            <small>Indicatieve maatschappelijke waarde in euro-equivalent.</small>
          </div>
        </div>

        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => `€ ${Number(value).toLocaleString("nl-NL")}`} />
              <Bar dataKey="waarde" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
