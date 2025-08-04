
export interface TaxBracket {
  min: number;
  max: number; // Using Infinity for the top bracket
  rate: number;
  deduction: number;
  displayMin: string;
  displayMax: string;
}

export enum CalculationMode {
  GrossToNet = 'GrossToNet',
  NetToGross = 'NetToGross',
}

export interface CalculationResult {
  grossSalary: number;
  netSalary: number;
  incomeTax: number;
  pension7: number | null; // Employee's 7% contribution
  pension11: number | null; // Employer's 11% contribution
  totalDeductions: number;
}
