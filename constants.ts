
import { TaxBracket } from './types';

export const PENSION_EMPLOYEE_RATE = 0.07;
export const PENSION_EMPLOYER_RATE = 0.11;

export const TAX_BRACKETS: TaxBracket[] = [
  { min: 0, max: 2000, rate: 0, deduction: 0, displayMin: "0", displayMax: "2,000" },
  { min: 2000.01, max: 4000, rate: 0.15, deduction: 300, displayMin: "2,001", displayMax: "4,000" },
  { min: 4000.01, max: 7000, rate: 0.20, deduction: 500, displayMin: "4,001", displayMax: "7,000" },
  { min: 7000.01, max: 10000, rate: 0.25, deduction: 850, displayMin: "7,001", displayMax: "10,000" },
  { min: 10000.01, max: 14000, rate: 0.30, deduction: 1350, displayMin: "10,001", displayMax: "14,000" },
  { min: 14000.01, max: Infinity, rate: 0.35, deduction: 2050, displayMin: ">14,001", displayMax: "" },
];
