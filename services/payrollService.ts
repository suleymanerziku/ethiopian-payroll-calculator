
import { TAX_BRACKETS, PENSION_EMPLOYEE_RATE, PENSION_EMPLOYER_RATE } from '../constants';
import type { CalculationResult, TaxBracket } from '../types';

const findBracketForGross = (gross: number): TaxBracket => {
    const bracket = TAX_BRACKETS.find(b => gross >= b.min && gross <= b.max);
    return bracket || TAX_BRACKETS[TAX_BRACKETS.length - 1];
};

export const calculateNetFromGross = (grossSalary: number, includePension: boolean): CalculationResult => {
    if (isNaN(grossSalary) || grossSalary < 0) grossSalary = 0;

    const bracket = findBracketForGross(grossSalary);
    const incomeTax = Math.max(0, (grossSalary * bracket.rate) - bracket.deduction);
    const pension7 = includePension ? grossSalary * PENSION_EMPLOYEE_RATE : 0;
    const pension11 = includePension ? grossSalary * PENSION_EMPLOYER_RATE : null;
    
    const totalDeductions = incomeTax + pension7;
    const netSalary = grossSalary - totalDeductions;

    return {
        grossSalary,
        netSalary: Math.max(0, netSalary),
        incomeTax,
        pension7: includePension ? pension7 : null,
        pension11,
        totalDeductions,
    };
};

export const calculateGrossFromNet = (netSalary: number, includePension: boolean): CalculationResult | null => {
    if (isNaN(netSalary) || netSalary < 0) netSalary = 0;

    const pensionContributionRate = includePension ? PENSION_EMPLOYEE_RATE : 0;

    for (const bracket of TAX_BRACKETS) {
        const denominator = 1 - bracket.rate - pensionContributionRate;

        if (denominator <= 0) continue;

        const potentialGross = (netSalary - bracket.deduction) / denominator;

        if (potentialGross >= bracket.min && potentialGross <= bracket.max + 0.001) {
            const result = calculateNetFromGross(potentialGross, includePension);
            if (Math.abs(result.netSalary - netSalary) < 0.01) {
                return result;
            }
        }
    }
    
    // Fallback for the first bracket (0% tax)
    const grossWithoutTax = netSalary / (1 - pensionContributionRate);
    if(findBracketForGross(grossWithoutTax) === TAX_BRACKETS[0]){
         return calculateNetFromGross(grossWithoutTax, includePension);
    }

    return null;
};
