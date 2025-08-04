
import React from 'react';
import { CalculationResult } from '../types';
import { BanknotesIcon, BuildingOfficeIcon, DocumentChartBarIcon, MinusCircleIcon, SparklesIcon, WalletIcon } from './icons/Icons';

interface ResultDisplayProps {
  result: CalculationResult | null;
}

const formatCurrency = (value: number | null | undefined): string => {
  if (value === null || value === undefined) return 'N/A';
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100 dark:bg-slate-800 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700">
        <DocumentChartBarIcon className="w-16 h-16 text-slate-400 dark:text-slate-500 mb-4" />
        <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Awaiting Calculation</h3>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Results will be displayed here.</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-xl h-full shadow-inner">
      <div className="flex flex-col h-full">
          <div className="flex-grow space-y-4">
              <ResultRow 
                  Icon={BanknotesIcon} 
                  label="Gross Salary" 
                  value={formatCurrency(result.grossSalary)} 
                  color="text-green-500"
                  isBold={true}
              />
              <div className="pl-8 border-l-2 border-dashed border-slate-300 dark:border-slate-600 space-y-4 py-2">
                 <ResultRow 
                     Icon={MinusCircleIcon} 
                     label="Income Tax" 
                     value={formatCurrency(result.incomeTax)}
                     color="text-red-500"
                  />
                  {result.pension7 !== null && (
                     <ResultRow 
                         Icon={MinusCircleIcon} 
                         label="Pension (7%)" 
                         value={formatCurrency(result.pension7)} 
                         color="text-red-500"
                      />
                  )}
              </div>
              <ResultRow 
                  Icon={WalletIcon} 
                  label="Total Deductions" 
                  value={formatCurrency(result.totalDeductions)} 
                  color="text-orange-500"
              />
          </div>

          <div className="mt-6 pt-6 border-t-2 border-slate-200 dark:border-slate-700">
              <div className="flex justify-between items-center bg-primary-100/50 dark:bg-primary-900/20 p-4 rounded-xl">
                  <div className="flex items-center">
                      <SparklesIcon className="w-8 h-8 text-primary-500 mr-3"/>
                      <span className="text-xl font-bold text-slate-800 dark:text-white">Net Salary</span>
                  </div>
                  <span className="text-2xl font-extrabold text-primary-600 dark:text-primary-400 tracking-tight">
                      {formatCurrency(result.netSalary)}
                  </span>
              </div>
          </div>
          
          {result.pension11 !== null && (
              <div className="mt-4 text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 p-3 rounded-lg flex items-center">
                  <BuildingOfficeIcon className="w-5 h-5 mr-2 text-slate-400 dark:text-slate-500 flex-shrink-0" />
                  <span>
                      Employer contributes an additional <strong>{formatCurrency(result.pension11)}</strong> (11%) to your pension fund.
                  </span>
              </div>
          )}
      </div>
    </div>
  );
};

interface ResultRowProps {
    Icon: React.FC<{className?: string}>;
    label: string;
    value: string;
    color: string;
    isBold?: boolean;
}

const ResultRow: React.FC<ResultRowProps> = ({ Icon, label, value, color, isBold }) => (
    <div className="flex justify-between items-center">
        <div className="flex items-center">
            <Icon className={`w-6 h-6 mr-3 ${color}`}/>
            <span className={`text-slate-600 dark:text-slate-300 ${isBold ? 'font-semibold' : ''}`}>{label}</span>
        </div>
        <span className={`font-mono ${isBold ? 'font-bold text-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
            {value}
        </span>
    </div>
)


export default ResultDisplay;
