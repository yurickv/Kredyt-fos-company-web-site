import type { DepositTerm } from "@/const/depositData";

const plural = (count: number, [one, few, many]: [string, string, string]) => {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

export const isDaysTerm = (term: DepositTerm): term is { days: number } =>
  typeof term === "object";

// «100 днів», «3 місяці», «12 місяців», «1-48 місяців»
export const termLabel = (term: DepositTerm) => {
  if (isDaysTerm(term)) {
    return `${term.days} ${plural(term.days, ["день", "дні", "днів"])}`;
  }
  if (typeof term === "number") {
    return `${term} ${plural(term, ["місяць", "місяці", "місяців"])}`;
  }
  return `${term} місяців`;
};
