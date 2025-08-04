
import React from 'react';
import { TAX_BRACKETS } from '../constants';
import type { TaxBracket } from '../types';

const TaxTable: React.FC = () => {
  return (
    <div className="w-full mx-auto mt-12">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4 text-center">
        Income Tax Reference Table
      </h2>
      <div className="overflow-x-auto bg-white dark:bg-slate-800/50 shadow-lg border border-slate-200 dark:border-slate-700/50 rounded-xl p-1 sm:p-2">
        <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
          <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
            <tr>
              <th scope="col" className="px-4 sm:px-6 py-3 rounded-l-lg">Salary Range (ETB)</th>
              <th scope="col" className="px-4 sm:px-6 py-3 text-center">Tax Rate</th>
              <th scope="col" className="px-4 sm:px-6 py-3 text-right rounded-r-lg">Deduction (ETB)</th>
            </tr>
          </thead>
          <tbody>
            {TAX_BRACKETS.map((bracket: TaxBracket, index: number) => (
              <tr key={index} className="bg-white dark:bg-slate-800/50 border-b last:border-0 dark:border-slate-700">
                <td className="px-4 sm:px-6 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                  {bracket.displayMax ? `${bracket.displayMin} - ${bracket.displayMax}` : bracket.displayMin}
                </td>
                <td className="px-4 sm:px-6 py-4 text-center">{(bracket.rate * 100).toFixed(0)}%</td>
                <td className="px-4 sm:px-6 py-4 text-right font-mono">{bracket.deduction.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TaxTable;
