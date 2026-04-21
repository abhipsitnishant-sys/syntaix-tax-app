"use client";
import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Home() {
  const [inputs, setInputs] = useState({
    gross: 1000000,
    basic: 400000,
    hra: 200000,
    rent: 180000,
    metro: true,
    deductions80C: 150000,
  });

  const handleChange = (field: string, value: number | boolean) => {
    setInputs({ ...inputs, [field]: value });
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN").format(Math.round(amount));

  const hraExemption = Math.min(
    inputs.hra,
    inputs.rent - 0.1 * inputs.basic,
    (inputs.metro ? 0.5 : 0.4) * inputs.basic
  );

  const standardDeduction = 50000;

  const totalDeductionsOld =
    standardDeduction +
    Math.min(inputs.deductions80C, 150000) +
    Math.max(hraExemption, 0);

  const taxableOld =
    inputs.gross - totalDeductionsOld;

  const taxableNew =
    inputs.gross - standardDeduction;

  function oldTax(income: number) {
    if (income <= 250000) return 0;
    if (income <= 500000) return (income - 250000) * 0.05;
    if (income <= 1000000)
      return 12500 + (income - 500000) * 0.2;
    return 112500 + (income - 1000000) * 0.3;
  }

  function newTax(income: number) {
    if (income <= 300000) return 0;
    if (income <= 600000) return (income - 300000) * 0.05;
    if (income <= 900000)
      return 15000 + (income - 600000) * 0.1;
    if (income <= 1200000)
      return 45000 + (income - 900000) * 0.15;
    if (income <= 1500000)
      return 90000 + (income - 1200000) * 0.2;
    return 150000 + (income - 1500000) * 0.3;
  }

  let taxOld = oldTax(taxableOld);
  let taxNew = newTax(taxableNew);

  if (taxableOld <= 500000) taxOld = 0;
  if (taxableNew <= 700000) taxNew = 0;

  const savings = Math.abs(taxOld - taxNew);

  const chartData = [
    { name: "Old", tax: taxOld },
    { name: "New", tax: taxNew },
  ];

  const better =
    taxOld < taxNew ? "Old Regime Wins" : "New Regime Wins";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          SyntAIx
        </h1>
        <p className="text-gray-500 mb-8">
          Smart Tax Optimization Engine
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Inputs Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">

            <h2 className="text-lg font-semibold text-gray-800">
              Enter Details
            </h2>

            <div>
              <label className="text-sm text-gray-500">Gross Salary</label>
              <input type="number" value={inputs.gross}
                onChange={(e) => handleChange("gross", +e.target.value)}
                className="w-full mt-1 p-2 border rounded-lg" />
            </div>

            <div>
              <label className="text-sm text-gray-500">Basic Salary</label>
              <input type="number" value={inputs.basic}
                onChange={(e) => handleChange("basic", +e.target.value)}
                className="w-full mt-1 p-2 border rounded-lg" />
            </div>

            <div>
              <label className="text-sm text-gray-500">HRA</label>
              <input type="number" value={inputs.hra}
                onChange={(e) => handleChange("hra", +e.target.value)}
                className="w-full mt-1 p-2 border rounded-lg" />
            </div>

            <div>
              <label className="text-sm text-gray-500">Rent Paid</label>
              <input type="number" value={inputs.rent}
                onChange={(e) => handleChange("rent", +e.target.value)}
                className="w-full mt-1 p-2 border rounded-lg" />
            </div>

            <div>
              <label className="text-sm text-gray-500">80C Investments</label>
              <input type="number" value={inputs.deductions80C}
                onChange={(e) => handleChange("deductions80C", +e.target.value)}
                className="w-full mt-1 p-2 border rounded-lg" />
            </div>

          </div>

          {/* Results Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6">

            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Tax Summary
            </h2>

            <div className="flex justify-between text-gray-600">
              <span>Old Regime</span>
              <span>₹{formatCurrency(taxOld)}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>New Regime</span>
              <span>₹{formatCurrency(taxNew)}</span>
            </div>

            {/* Highlight */}
            <div className="mt-6 p-5 rounded-xl bg-black text-white">
              <p className="text-sm opacity-70">You Save</p>
              <p className="text-3xl font-bold">
                ₹{formatCurrency(savings)}
              </p>
              <p className="text-sm mt-1 opacity-70">{better}</p>
            </div>

            {/* Chart */}
            <div className="mt-6" style={{ width: "100%", height: 250 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="tax" fill="#111827" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}