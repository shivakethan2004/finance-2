import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { indiaStatesData } from "./constants/indiaStatesData";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getAllStates = () => {
  return indiaStatesData.states.map((state) => ({
    id: state.id,
    name: state.name,
    code: state.code,
    type: state.type,
    capital: state.capital,
  }));
};

export const getCitiesForState = (stateName: string) => {
  const state = indiaStatesData.states.find((s) => s.name === stateName);

  if (!state) return [];

  const districtNames = state.districts.map((district) => district.name);

  if (state.capital && !districtNames.includes(state.capital)) {
    return [state.capital, ...districtNames];
  }

  return districtNames;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
