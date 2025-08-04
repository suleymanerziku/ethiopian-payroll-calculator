
import React, { useState, useCallback } from 'react';
import { CalculationMode, CalculationResult } from '../types';
import { calculateNetFromGross, calculateGrossFromNet } from '../services/payrollService';
import { CalculatorIcon } from './icons/Icons';

interface CalculatorFormProps {
  onCalculate: (result: CalculationResult | null) => void;
}

const CalculatorForm: React.FC<CalculatorFormProps> = ({ onCalculate }) => {
  const [mode, setMode] = useState<CalculationMode>(CalculationMode.GrossToNet);
  const [inputValue, setInputValue] = useState<string>('');
  const [includePension, setIncludePension] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const handleModeChange = (newMode: CalculationMode) => {
    setMode(newMode);
    setInputValue('');
    setError(null);
    onCalculate(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    setInputValue(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const salary = parseFloat(inputValue);

    if (isNaN(salary) || salary < 0) {
      setError('Please enter a valid, non-negative number.');
      onCalculate(null);
      return;
    }

    let result: CalculationResult | null = null;
    if (mode === CalculationMode.GrossToNet) {
      result = calculateNetFromGross(salary, includePension);
    } else {
      result = calculateGrossFromNet(salary, includePension);
    }
    
    if (!result) {
        setError("Could not calculate a valid salary. The input might be inconsistent with the tax brackets.");
    }

    onCalculate(result);
  };
  
  const labelText = mode === CalculationMode.GrossToNet ? 'Gross Salary' : 'Net Salary';
  const buttonText = mode === CalculationMode.GrossToNet ? 'Calculate Net Salary' : 'Calculate Gross Salary';

  return (
    <div className="h-full flex flex-col">
        <div className="bg-slate-100 dark:bg-slate-900 p-1 rounded-xl grid grid-cols-2 gap-1 mb-6">
            <TabButton
                label="Gross to Net"
                isActive={mode === CalculationMode.GrossToNet}
                onClick={() => handleModeChange(CalculationMode.GrossToNet)}
            />
            <TabButton
                label="Net to Gross"
                isActive={mode === CalculationMode.NetToGross}
                onClick={() => handleModeChange(CalculationMode.NetToGross)}
            />
        </div>
        
        <form onSubmit={handleSubmit} className="flex-grow flex flex-col">
            <div className="mb-4">
                <label htmlFor="salary-input" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    {labelText} (ETB)
                </label>
                <input
                    type="number"
                    id="salary-input"
                    value={inputValue}
                    onChange={handleInputChange}
                    placeholder="e.g., 10000"
                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                    step="any"
                    min="0"
                />
                {error && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{error}</p>}
            </div>

            <div className="mb-6">
                <label htmlFor="pension-toggle" className="flex items-center cursor-pointer">
                    <div className="relative">
                        <input 
                            type="checkbox" 
                            id="pension-toggle" 
                            className="sr-only" 
                            checked={includePension}
                            onChange={() => setIncludePension(!includePension)}
                        />
                        <div className={`block w-11 h-6 rounded-full transition ${includePension ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-600'}`}></div>
                        <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${includePension ? 'translate-x-5' : 'translate-x-0'}`}></div>
                    </div>
                    <div className="ml-3 text-sm text-slate-600 dark:text-slate-400">
                        Include 7% Employee Pension
                    </div>
                </label>
            </div>
            
            <div className="mt-auto">
                 <button 
                    type="submit"
                    className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-slate-900 transition-colors shadow-lg shadow-primary-500/30"
                >
                    <CalculatorIcon className="w-5 h-5 mr-2 -ml-1"/>
                    {buttonText}
                </button>
            </div>
        </form>
    </div>
  );
};

interface TabButtonProps {
    label: string;
    isActive: boolean;
    onClick: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ label, isActive, onClick }) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`w-full px-4 py-2 text-sm font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 ${
                isActive 
                ? 'bg-white dark:bg-slate-700 text-primary-600 dark:text-white shadow' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
        >
            {label}
        </button>
    )
}


export default CalculatorForm;