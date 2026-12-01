import {
  accumulativeDeposit,
  DEPOSIT_MAX_SUM,
  DEPOSIT_MIN_SUM,
  DepositTerm,
  depositTermPersent,
} from "@/const/depositData";
import { isDaysTerm, termLabel } from "./depositTerm";

interface AccumulativeTerm {
  value: number; // кількість днів або місяців
  days: boolean;
  label: string;
}

const termValue = (term: DepositTerm) =>
  isDaysTerm(term) ? term.days : Number(term);

// Усі строки накопичувального вкладу (з усіх варіантів ставок, без повторів)
export const accumulativeTerms: AccumulativeTerm[] = [];
for (const option of accumulativeDeposit.rateOptions) {
  for (const term of option.termine) {
    const value = termValue(term);
    if (!accumulativeTerms.some((item) => item.value === value)) {
      accumulativeTerms.push({
        value,
        days: isDaysTerm(term),
        label: termLabel(term),
      });
    }
  }
}

// Варіанти ставок накопичувального вкладу, доступні для обраного строку
export const accumulativeOptionsFor = (duration: number) =>
  accumulativeDeposit.rateOptions.flatMap((option) => {
    const index = option.termine.findIndex(
      (term) => termValue(term) === duration
    );
    return index === -1
      ? []
      : [{ earlyReturnRate: option.earlyReturnRate, rate: option.rate[index] }];
  });

export function resultPersent(
  deposits: string,
  depositDuration: number,
  targetSum: number,
  earlyReturnRate?: number
) {
  let persent = 0;
  if (DEPOSIT_MIN_SUM > targetSum || targetSum > DEPOSIT_MAX_SUM)
    return persent;

  switch (deposits) {
    case "Строковий":
      depositTermPersent.find((option) => {
        if (option.term === depositDuration) {
          persent = option.persent;
        }
      });
      break;
    case "Накопичувальний": {
      const options = accumulativeOptionsFor(depositDuration);
      const option =
        options.find((item) => item.earlyReturnRate === earlyReturnRate) ??
        options[0];
      if (!option) return 0;
      const term = accumulativeTerms.find(
        (item) => item.value === depositDuration
      );
      const years = term?.days ? depositDuration / 365 : depositDuration / 12;
      return (option.rate / 100) * years;
    }
    case "На вимогу":
      persent = 0.08;
      break;
    default:
      alert("Я не знаю таких значень");
  }

  return (persent / 12) * depositDuration;
}
