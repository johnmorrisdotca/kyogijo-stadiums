import React from "react";
import { createKyogijo, type KyogijoProps } from "@johnmorrisdotca/kyogijo-stadiums/react";

// Make the component once, outside your components. The cast gives TypeScript the type of a React component.
const Kyogijo = createKyogijo(React) as React.FC<KyogijoProps>;

export function Board() {
  return <Kyogijo sport="nhl" orientation="auto" away={{ name: "USA", score: 3 }} home={{ name: "Canada", score: 2 }} status="final" />;
}
