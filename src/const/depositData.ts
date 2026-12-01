export const depositTermPersent = [
  { term: 3, persent: 0.14 },
  { term: 12, persent: 0.15 },
  { term: 18, persent: 0.17 },
  { term: 24, persent: 0.18 },
  { term: 36, persent: 0.2 },
  { term: 48, persent: 0.23 },
];

export const DEPOSIT_MIN_SUM = 1000;
export const DEPOSIT_MAX_SUM = 150000;

export const terminableDeposit = {
  title: 'Строковий',
  termOne: false,
  termTwo: true,
  termThree: false,
  termFour: true,
  termine: [36, 48],
  rate: [20, 23],
};

export const onDemandDeposit = {
  title: 'На вимогу',
  termOne: true,
  termTwo: true,
  termThree: true,
  termFour: true,
  termine: ['1-48'],
  rate: [8],
};

// Строк вкладу: число — місяці, рядок — діапазон місяців ('1-48'), { days: 100 } — дні
export type DepositTerm = number | string | { days: number };

export interface DepositRateOption {
  termine: DepositTerm[];
  rate: number[];
  earlyReturnRate: number;
}

// Два варіанти ставок: вища ставка — нижчий % перерахунку при достроковому поверненні.
// У кожному варіанті свої строки (termine), ставки (rate) йдуть у тому ж порядку.
const accumulativeRateOptions: DepositRateOption[] = [
  {
    termine: [{ days: 100 }, 12, 18, 24],
    rate: [16, 15.5, 17, 18],
    earlyReturnRate: 2,
  },
  { termine: [12, 18, 24], rate: [12, 13, 14], earlyReturnRate: 8 },
];

export const accumulativeDeposit = {
  title: 'Накопичувальний',
  termOne: true,
  termTwo: true,
  termThree: false,
  termFour: true,
  rateOptions: accumulativeRateOptions,
};

export const depositDocuments = [
  {
    title: 'Процентні ставки на депозитні продукти',
    href: 'https://drive.google.com/file/d/1mbZCd28n6Tq_5Ktznx_e6TePV1PlqeKa/view?usp=sharing',
  },
  {
    title:
      'Інформація споживачу щодо надання фінансової послуги із залучення коштів та банківських металів, що підлягають поверненню',
    href: 'https://drive.google.com/file/d/10mvOVS-XitAi34hsl8_IcclJecgOrywO/view?usp=sharing',
  },
  {
    title: 'Примірний договір. Депозитний продукт «СТРОКОВИЙ»',
    href: 'https://drive.google.com/file/d/1SQGU5j0c0RHgZ4CtdjwTFPzkrWclzn1N/view?usp=sharing',
  },
  {
    title: 'Примірний договір. Депозитний продукт «НАКОПИЧУВАЛЬНИЙ»',
    href: 'https://drive.google.com/file/d/1WpSJUrwgxO4O7hmXmUW9xWU0m1zUPmy9/view?usp=drive_link',
  },
  {
    title: 'Примірний договір. Депозитний продукт «НА ВИМОГУ»',
    href: 'https://drive.google.com/file/d/1D8K37nMTFMUzMu6M2avLClzcmqpSuIXl/view?usp=drive_link',
  },
  {
    title: 'Правила надання фінансових послуг кредитною спілкою',
    href: 'https://drive.google.com/file/d/1P3wUXILYGmvk_yv2eglXw4ELj62CMVLr/view?usp=drive_link',
  },
  {
    title: 'Істотні характеристики послуги. Депозитний продукт «СТРОКОВИЙ»',
    href: 'https://drive.google.com/file/d/1f4cI_B0DOtlEfagj9dYgm5zm9va78cUx/view?usp=drive_link',
  },
  {
    title:
      'Істотні характеристики послуги. Депозитний продукт «НАКОПИЧУВАЛЬНИЙ»',
    href: 'https://drive.google.com/file/d/16C3T5Bj90fs53o3zQpFUhRI1D3sCHSyw/view?usp=drive_link',
  },
  {
    title: 'Істотні характеристики послуги. Депозитний продукт «НА ВИМОГУ»',
    href: 'https://drive.google.com/file/d/16rUMBWVdy5HHioomuLUtrp9q5eakFehw/view?usp=drive_link',
  },
  {
    title: 'Приклади розрахунків калькулятора',
    href: 'https://drive.google.com/file/d/1qZGmpOptBrJMijWzBggQIXhhmR67hhM_/view?usp=sharing',
  },
];
