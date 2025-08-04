
import React, { useState } from 'react';
import CalculatorForm from './components/CalculatorForm';
import ResultDisplay from './components/ResultDisplay';
import TaxTable from './components/TaxTable';
import { CalculationResult } from './types';
import { LogoIcon } from './components/icons/Icons';

const App: React.FC = () => {
  const [result, setResult] = useState<CalculationResult | null>(null);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans p-4 sm:p-6 lg:p-8 selection:bg-primary-500 selection:text-white">
      <main className="max-w-6xl mx-auto">
        <header className="text-center my-8 flex flex-col items-center">
            <LogoIcon className="w-16 h-16 text-primary-600 dark:text-primary-500 mb-4"/>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Ethiopian Payroll Calculator
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Calculate net salary from gross, or vice-versa, based on the Ethiopian tax regulations.
          </p>
        </header>

        <div className="bg-white dark:bg-slate-800/50 p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700/50 backdrop-blur-sm">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="lg:col-span-2">
                    <CalculatorForm onCalculate={setResult} />
                </div>
                <div className="lg:col-span-3">
                    <ResultDisplay result={result} />
                </div>
            </div>
        </div>
        
        <TaxTable />

        <footer className="text-center mt-12 py-6 border-t border-slate-200 dark:border-slate-700">
            <p className="text-sm text-slate-500 dark:text-slate-400">
                Disclaimer: This calculator is for estimation purposes only. Always consult with a professional financial advisor for precise figures.
            </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
