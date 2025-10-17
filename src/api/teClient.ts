import axios from "axios";
import type { IndicatorData } from "../types";

const API_BASE = "https://api.tradingeconomics.com";
const API_KEY = import.meta.env.VITE_TE_API_KEY || "guest:guest";

export const getIndicatorData = async (
  country: string,
  indicator: string
): Promise<IndicatorData[]> => {
  const url = `${API_BASE}/historical/country/${encodeURIComponent(
    country
  )}/indicator/${encodeURIComponent(indicator)}?c=${API_KEY}`;
  const { data } = await axios.get<IndicatorData[]>(url);
  return data;
};

export const getIndicators = (): string[] => [
  "GDP Growth Rate",
  "Inflation Rate",
  "Unemployment Rate",
  "Interest Rate",
  "Government Debt to GDP",
];
