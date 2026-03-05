"use client";

import React from "react";
import { TextMorph } from "torph/react";

const states = [
  {
    label: "Copy",
  },
  {
    label: "Copied",
  },
];

export function ExampleCopy() {
  const [currentStateIndex, setCurrentStateIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStateIndex((prevIndex) => (prevIndex + 1) % states.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <TextMorph className="text-xl">{states[currentStateIndex].label}</TextMorph>
  );
}
