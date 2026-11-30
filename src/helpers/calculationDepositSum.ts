import {
  accumulativeDeposit,
  DEPOSIT_MAX_SUM,
  DEPOSIT_MIN_SUM,
  depositTermPersent,
} from "@/const/depositData";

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
      const { termine, rateOptions } = accumulativeDeposit;
      const option =
        rateOptions.find((item) => item.earlyReturnRate === earlyReturnRate) ??
        rateOptions[0];
      const rate = option.rate[termine.indexOf(depositDuration)];
      persent = rate ? rate / 100 : 0;
      break;
    }
    case "На вимогу":
      persent = 0.08;
      break;
    default:
      alert("Я не знаю таких значень");
  }

  return (persent / 12) * depositDuration;
}
