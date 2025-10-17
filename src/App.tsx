import React, { useState } from "react";
import CountrySelector from "./components/CountrySelector";
import IndicatorChart from "./components/IndicatorChart";
import ComparisonTable from "./components/ComparisonTable";
import InsightCard from "./components/InsightCard";
import { getIndicators, getIndicatorData } from "./api/teClient";
import type { IndicatorsMap } from "./types";

const countries = ["Sweden", "Mexico", "New Zealand ", "Thailand"];

const App: React.FC = () => {
  const [selected, setSelected] = useState<[string, string]>(["", ""]);
  const [data, setData] = useState<IndicatorsMap>({});
  const [insights, setInsights] = useState<string[]>([]);
  const indicators = getIndicators();

  const handleSelect = (index: number, value: string) => {
    const copy = [...selected] as [string, string];
    copy[index] = value;
    setSelected(copy);
  };

  const fetchData = async () => {
    const [a, b] = selected;
    const results: IndicatorsMap = {};
    const insightsList: string[] = [];

    for (const ind of indicators) {
      const da = await getIndicatorData(a, ind);
      const db = await getIndicatorData(b, ind);
      const latestA = da[0]?.Value ?? null;
      const latestB = db[0]?.Value ?? null;

      results[ind] = { a: latestA, b: latestB };
      if (latestA && latestB)
        insightsList.push(`${a} has a ${ind} of ${latestA}, compared to ${latestB} in ${b}.`);
    }

    setData(results);
    setInsights(insightsList);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">
        TradeSight: Country Economic Dashboard
      </h1>
      <CountrySelector countries={countries} onSelect={handleSelect} />
      <button
        onClick={fetchData}
        disabled={!selected[0] || !selected[1]}
        className="bg-blue-600 text-white px-4 py-2 rounded-md"
      >
        Compare
      </button>

      {Object.keys(data).length > 0 && (
        <>
          <ComparisonTable indicators={indicators} data={data} />
          <InsightCard insights={insights} />
        </>
      )}
    </div>
  );
};

export default App;
