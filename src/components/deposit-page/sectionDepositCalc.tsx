"use client";

import { useState } from "react";
import * as Yup from "yup";
import { CalcResult } from "./calcResult";
import {
  accumulativeDeposit,
  DEPOSIT_MAX_SUM,
  DEPOSIT_MIN_SUM,
  depositTermPersent,
} from "@/const/depositData";
import {
  accumulativeOptionsFor,
  accumulativeTerms,
} from "@/helpers/calculationDepositSum";
import { termLabel } from "@/helpers/depositTerm";
import { ModalWindow } from "../modalWindow";

const ACCUMULATIVE = "Накопичувальний";

const termsFor = (deposit: string) =>
  deposit === ACCUMULATIVE
    ? accumulativeTerms.map((item) => item.value)
    : depositTermPersent.map((item) => item.term);

interface CalcState {
  deposits: string;
  paymentTime: string;
  targetSum: number;
  duration: number;
  earlyReturnRate: number;
}

// Строк має бути доступним для вкладу, а варіант ставки — для строку
const withValidOptions = (state: CalcState): CalcState => {
  const terms = termsFor(state.deposits);
  const duration = terms.includes(state.duration) ? state.duration : terms[0];
  let { earlyReturnRate } = state;
  if (state.deposits === ACCUMULATIVE) {
    const available = accumulativeOptionsFor(duration).map(
      (option) => option.earlyReturnRate
    );
    if (!available.includes(earlyReturnRate)) {
      earlyReturnRate = available[0];
    }
  }
  return { ...state, duration, earlyReturnRate };
};

const schema = Yup.object().shape({
  targetSum: Yup.number()
    .min(DEPOSIT_MIN_SUM, `Не менше ${DEPOSIT_MIN_SUM}грн.`)
    .max(DEPOSIT_MAX_SUM, `Не більше ${DEPOSIT_MAX_SUM}грн.`)
    .required("Обов'язкове поле"),
  duration: Yup.number().required("Обов'язкове поле"),
});

export const SectionDepositCalc = () => {
  const [formData, setFormData] = useState({
    deposits: "Строковий",
    paymentTime: "Щомісячно",
    targetSum: 10000,
    duration: 12,
    earlyReturnRate: accumulativeDeposit.rateOptions[0].earlyReturnRate,
  });
  const [errors, setErrors] = useState<{
    targetSum?: number;
    duration?: number;
  }>({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) =>
      withValidOptions({ ...prevState, [name]: value })
    );
  };

  // Сума з клавіатури: лише цифри, не довше 7 знаків
  const handleSumChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 7);
    setFormData((prevState) => ({
      ...prevState,
      targetSum: Number(digits),
    }));
  };

  const handleDepositChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const parsedValue = parseFloat(value);
    setFormData((prevState) =>
      withValidOptions({
        ...prevState,
        [name]: isNaN(parsedValue) ? 0 : parsedValue,
      })
    );
  };

  const validate = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      await schema.validate(formData, { abortEarly: false });
      setErrors({});
    } catch (err) {
      const validationErrors: Record<string, string> = {};
      (err as Yup.ValidationError).inner.forEach((error) => {
        if (error.path) {
          validationErrors[error.path] = error.message;
        }
      });
      setErrors(validationErrors);
      console.log(errors.targetSum, errors.duration);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsModalOpen(true);
    // console.log(formData);
  };

  return (
    <section className="pt-[82px] md:pt-[50px] lg:pt-[82px] pb-[50px] bg-netural_100">
      <div className="div-container">
        <h2 className="title">Депозитний калькулятор:</h2>
        <div className="mt-6 bg-netural_200 rounded-md px-4 md:px-10 py-10 md:max-w-[844px] lg:max-w-full">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col lg:grid lg:grid-cols-2 gap-4"
          >
            <div className="flex flex-col gap-1 md:gap-[34px]">
              <div className="flex flex-col gap-2">
                <label className="text-netural_400 text-base">
                  Назва вкладу
                </label>
                <select
                  className="rounded-md px-[10px] py-[14px] ring-2 ring-transparent hover:ring-primary_300 focus:ring-primary_300 
        transition-all duration-300 w-full max-w-[552px] md:max-w-full lg:max-w-[552px] outline-none 
         focus-within:ring-primary_300 active:ring-primary_300 text-primary_700"
                  name="deposits"
                  value={formData.deposits}
                  onChange={handleChange}
                  required
                >
                  <option value="Строковий">Строковий</option>
                  <option value="Накопичувальний">Накопичувальний</option>
                  <option value="На вимогу">На вимогу</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-netural_400 text-base">
                  Сума вкладу
                </label>
                <div className="relative">
                  <input
                    className={`input-calc ${
                      errors.targetSum ? "!ring-red-500" : ""
                    }`}
                    type="text"
                    inputMode="numeric"
                    name="targetSum"
                    value={formData.targetSum || ""}
                    onChange={handleSumChange}
                    onBlur={validate}
                    required
                  />
                  {errors.targetSum && (
                    <p className="absolute left-2.5 bottom-0 text-red-500 text-xs  bg-white  rounded-md">
                      {errors.targetSum}
                    </p>
                  )}{" "}
                  <input
                    className="absolute left-0 -bottom-1 w-full max-w-[552px] md:max-w-full lg:max-w-[552px] -mt-3.5 appearance-none rounded-md h-1"
                    style={{
                      background: `linear-gradient(to right, #79C2E1 ${
                        (formData.targetSum / DEPOSIT_MAX_SUM) * 100
                      }%, #808080 ${
                        (formData.targetSum / DEPOSIT_MAX_SUM) * 100
                      }%)`,
                    }}
                    type="range"
                    name="targetSum"
                    value={formData.targetSum}
                    onChange={handleDepositChange}
                    onBlur={validate}
                    step={500}
                    min={DEPOSIT_MIN_SUM}
                    max={DEPOSIT_MAX_SUM}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-netural_400 text-base">
                  Строк вкладу
                </label>
                <div className="relative">
                  <select
                    className="rounded-md px-[10px] py-[14px] ring-2 ring-transparent hover:ring-primary_300 focus:ring-primary_300 
        transition-all duration-300 w-full max-w-[552px] md:max-w-full lg:max-w-[552px] outline-none 
         focus-within:ring-primary_300 active:ring-primary_300 text-primary_700"
                    name="duration"
                    value={formData.duration}
                    onChange={handleDepositChange}
                    required
                  >
                    {formData.deposits === "Строковий" &&
                      depositTermPersent.map((item) => (
                        <option key={item.term} value={item.term}>
                          {termLabel(item.term)}
                        </option>
                      ))}
                    {formData.deposits === "На вимогу" &&
                      depositTermPersent.map((item) => (
                        <option key={item.term} value={item.term}>
                          {termLabel(item.term)}
                        </option>
                      ))}
                    {formData.deposits === ACCUMULATIVE &&
                      accumulativeTerms.map((term) => (
                        <option key={term.value} value={term.value}>
                          {term.label}
                        </option>
                      ))}
                  </select>
                  {errors.duration && (
                    <p className="absolute left-2.5 bottom-0 text-red-500 text-xs z-10 bg-white  rounded-xl max-w-[100px]">
                      {errors.duration}
                    </p>
                  )}
                </div>
              </div>
              {formData.deposits === ACCUMULATIVE && (
                <div className="flex flex-col gap-2">
                  <label className="text-netural_400 text-base">
                    % при достроковому поверненні
                  </label>
                  <select
                    className="rounded-md px-[10px] py-[14px] ring-2 ring-transparent hover:ring-primary_300 focus:ring-primary_300
        transition-all duration-300 w-full max-w-[552px] md:max-w-full lg:max-w-[552px] outline-none
         focus-within:ring-primary_300 active:ring-primary_300 text-primary_700"
                    name="earlyReturnRate"
                    value={formData.earlyReturnRate}
                    onChange={handleDepositChange}
                    required
                  >
                    {accumulativeOptionsFor(formData.duration).map((option) => (
                      <option
                        key={option.earlyReturnRate}
                        value={option.earlyReturnRate}
                      >
                        {option.earlyReturnRate} % — ставка{" "}
                        {String(option.rate).replace(".", ",")} % річних
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div className="flex flex-col gap-2">
                <label className="text-netural_400 text-base">
                  Виплата відсотків
                </label>
                <select
                  className="rounded-md px-[10px] py-[14px] ring-2 ring-transparent hover:ring-primary_300 focus:ring-primary_300 
        transition-all duration-300 w-full max-w-[552px] md:max-w-full lg:max-w-[552px] outline-none 
         focus-within:ring-primary_300 active:ring-primary_300 text-primary_700"
                  name="paymentTime"
                  value={formData.paymentTime}
                  onChange={handleChange}
                  required
                >
                  <option value="Щомісячно">Щомісячно</option>
                  <option value="В кінці терміну">В кінці терміну</option>
                </select>
              </div>
            </div>

            <CalcResult formData={formData} />
          </form>
        </div>
      </div>
      {isModalOpen && (
        <ModalWindow
          formData={{
            ...formData,
            // Варіант дострокового повернення є лише в накопичувального вкладу
            earlyReturnRate:
              formData.deposits === ACCUMULATIVE
                ? formData.earlyReturnRate
                : undefined,
            // Строк у днях («100 днів») передаємо готовим підписом
            durationLabel:
              formData.deposits === ACCUMULATIVE
                ? accumulativeTerms.find(
                    (item) => item.days && item.value === formData.duration
                  )?.label
                : undefined,
          }}
          title="Заявка на депозит"
          textButton="Надіслати заявку"
          style="yes"
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </section>
  );
};
