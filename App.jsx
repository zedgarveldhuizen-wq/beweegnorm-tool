import React from "react";
import BeweegnormTool from "./BeweegnormTool";

export default function App() {
  return (
    <div className="page">
      <h1 className="page-title">Beweegnorm-tool: ruimteclaim, kosten en brede welvaart</h1>
      <p className="page-intro">
        Speel met de parameters en zie direct de ruimteclaim, investeringen, onderhoud en indicatieve brede-welvaartopbrengst.
      </p>
      <BeweegnormTool />
    </div>
  );
}
