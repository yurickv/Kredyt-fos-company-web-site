import Link from "next/link";
import { Fragment } from "react";
import { ArrowIcon } from "../icons/depositPage/arrowIcon";
import { FailureIcon } from "../icons/depositPage/failureIcon";
import { SuccessIcon } from "../icons/depositPage/successIcon";

interface RateOption {
  rate: number[];
  earlyReturnRate?: number;
}

interface Terms {
  title: string;
  termOne: boolean;
  termTwo: boolean;
  termThree: boolean;
  termFour: boolean;
  termine: number[] | string[];
  rate?: number[];
  rateOptions?: RateOption[];
}

interface Props {
  term: Terms;
}

const EARLY_RETURN_LABEL = "% при достроковому поверненні";

const monthWord = (term: number | string) => {
  if (typeof term !== "number") return "місяців";
  const mod10 = term % 10;
  const mod100 = term % 100;
  if (mod10 === 1 && mod100 !== 11) return "місяць";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14))
    return "місяці";
  return "місяців";
};

const formatRate = (rate: number) => String(rate).replace(".", ",");

export const InfoCardDeposit: React.FC<Props> = ({ term }) => {
  const {
    title,
    termOne,
    termTwo,
    termThree,
    termFour,
    termine,
    rate = [],
    rateOptions,
  } = term;
  const options: RateOption[] = rateOptions ?? [{ rate }];
  const hasEarlyReturn = options.some(
    (option) => option.earlyReturnRate !== undefined
  );
  return (
    <div className="rounded-md ring-2 ring-primary_200 overflow-hidden flex flex-col lg:flex-row max-w-[844px] lg:max-w-full">
      <div className="bg-primary_100 flex flex-col justify-between items-start py-6 px-2 md:px-4 lg:px-6 lg:w-[330px] lg:min-w-[290px]">
        <h3 className="text-2xl md:text-[32px] lg:text-2xl font-bold text-primary_400">
          {title}
        </h3>
        <Link
          className="flex gap-3 group items-center mt-2"
          href="#documentsDeposit"
        >
          <div className="relative bg-gradient_1 inline-block text-transparent bg-clip-text text-[18px] font-bold">
            Дізнатись більше
            <span
              className="absolute z-20 top-0 left-0 inset-0 bg-gradient_2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 focus:opacity-100 
          text-transparent bg-clip-text text-[18px] font-bold"
            >
              Дізнатись більше
            </span>
          </div>
          <div className="rotate-[55deg] group-hover:rotate-0 transition-all duration-300 w-2.5 h-2.5">
            <ArrowIcon />
          </div>
        </Link>
      </div>
      <div className="flex flex-col md:flex-row md:gap-4 lg:min-w-0">
        <div className="py-6 px-2 md:px-4 lg:px-6 min-w-[240px] lg:w-[349px] lg:min-w-[290px]">
          <ul className="text-netural_300 flex flex-col gap-4">
            <li className="flex flex-col gap-1" key="termOne">
              Поповнення{" "}
              {termOne && (
                <div className="flex gap-2 items-center">
                  <SuccessIcon />
                  <span className="text-[18px] text-primary_700">
                    Є можливість
                  </span>
                </div>
              )}
              {!termOne && (
                <div className="flex gap-2 items-center">
                  <FailureIcon />
                  <span className="text-[18px] text-primary_700">
                    Не передбачено
                  </span>
                </div>
              )}
            </li>
            <li className="flex flex-col gap-1" key="termTwo">
              Виплата процентів{" "}
              {termTwo && (
                <div className="flex gap-2 items-center">
                  <SuccessIcon />
                  <span className="text-[18px] text-primary_700">
                    Щомісячно
                  </span>
                </div>
              )}
              {!termTwo && (
                <div className="flex gap-2 items-center">
                  <FailureIcon />
                  <span className="text-[18px] text-primary_700">
                    Не передбачено
                  </span>
                </div>
              )}
            </li>
            <li className="flex flex-col gap-1" key="termThree">
              Часткове зняття суми вкладу{" "}
              {termThree && (
                <div className="flex gap-2 items-center">
                  <SuccessIcon />
                  <span className="text-[18px] text-primary_700">
                    Є можливість
                  </span>
                </div>
              )}
              {!termThree && (
                <div className="flex gap-2 items-center">
                  <FailureIcon />
                  <span className="text-[18px] text-primary_700">
                    Не передбачено
                  </span>
                </div>
              )}
            </li>
            <li className="flex flex-col gap-1" key="termFour">
              Дострокове розірвання{" "}
              {termFour && (
                <div className="flex gap-2 items-center">
                  <SuccessIcon />
                  <span className="text-[18px] text-primary_700">
                    Є можливість
                  </span>
                </div>
              )}
              {!termFour && (
                <div className="flex gap-2 items-center">
                  <FailureIcon />
                  <span className="text-[18px] text-primary_700">
                    Не передбачено
                  </span>
                </div>
              )}
            </li>
          </ul>
        </div>
        <div className="w-full lg:w-[435px] lg:min-w-[408px] py-6 px-2 md:px-4 lg:px-6 border-t-2 md:border-t-0 md:border-l-2 border-primary_200 flex flex-col justify-between">
          <div
            className={`grid max-w-[387px] gap-2 ${
              hasEarlyReturn
                ? "grid-cols-2 lg:grid-cols-[max-content_max-content_1fr] lg:gap-x-3"
                : "grid-cols-2"
            }`}
          >
            <p className="text-netural_300">Термін</p>
            <p className="text-netural_300">Cтавка</p>
            {hasEarlyReturn && (
              <p className="hidden lg:block text-netural_300">
                {EARLY_RETURN_LABEL}
              </p>
            )}
            {options.map((option, index) => (
              <Fragment key={index}>
                {index > 0 && (
                  <div className="col-span-full border-t border-primary_200 mb-2" />
                )}
                <ul>
                  {termine.map((item) => (
                    <li
                      key={item}
                      className="lg:text-[18px] text-primary_700 pb-2"
                    >
                      {item} {monthWord(item)}
                    </li>
                  ))}
                </ul>
                <ul>
                  {option.rate.map((item, rateIndex) => (
                    <li
                      key={rateIndex}
                      className="lg:text-[18px] text-primary_700 pb-2"
                    >
                      {formatRate(item)} % річних
                    </li>
                  ))}
                </ul>
                {option.earlyReturnRate !== undefined && (
                  <p className="col-span-2 lg:col-span-1 lg:self-center pb-2 text-netural_300">
                    <span className="lg:hidden">
                      {EARLY_RETURN_LABEL}
                      <br />
                    </span>
                    <span className="lg:text-[18px] text-primary_700">
                      {formatRate(option.earlyReturnRate)} % річних
                    </span>
                  </p>
                )}
              </Fragment>
            ))}
          </div>
          <div className="flex lg:flex-col justify-between max-w-[352px] pt-4">
            <p className="text-netural_300">
              Мінімальна сума <br />
              <span className="text-[18px] text-primary_700 font-bold">
                1000грн.
              </span>
            </p>
            <p className="text-netural_300">
              Максимальна сума <br />
              <span className="text-[18px] text-primary_700 font-bold">
                150 000грн.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
