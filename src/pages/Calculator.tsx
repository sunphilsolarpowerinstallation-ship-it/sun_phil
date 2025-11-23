import { useState } from 'react';
import { Calculator as CalcIcon, TrendingDown, Zap, Calendar } from 'lucide-react';
import Section from '../components/Section';
import Card from '../components/Card';
import Button from '../components/Button';

interface CalculatorProps {
  onNavigate: (page: string) => void;
}

export default function Calculator({ onNavigate }: CalculatorProps) {
  const [monthlyBill, setMonthlyBill] = useState<string>('');
  const [results, setResults] = useState<{
    systemSize: number;
    estimatedCost: number;
    monthlySavings: number;
    yearlySavings: number;
    paybackPeriod: number;
    twentyFiveYearSavings: number;
  } | null>(null);

  const calculateSavings = () => {
    const bill = parseFloat(monthlyBill);
    if (!bill || bill <= 0) return;

    const averageCostPerKwh = 11;
    const monthlyConsumption = bill / averageCostPerKwh;
    const dailyConsumption = monthlyConsumption / 30;
    const peakSunHours = 5;
    const systemSize = (dailyConsumption / peakSunHours / 0.8).toFixed(2);
    const estimatedCost = parseFloat(systemSize) * 55000;
    const offsetPercentage = 0.8;
    const monthlySavings = bill * offsetPercentage;
    const yearlySavings = monthlySavings * 12;
    const paybackPeriod = estimatedCost / yearlySavings;
    const twentyFiveYearSavings = yearlySavings * 25 - estimatedCost;

    setResults({
      systemSize: parseFloat(systemSize),
      estimatedCost,
      monthlySavings,
      yearlySavings,
      paybackPeriod,
      twentyFiveYearSavings
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-6">
            <CalcIcon className="h-10 w-10 text-yellow-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Solar Savings Calculator</h1>
          <p className="text-xl text-gray-800 max-w-3xl mx-auto">
            Find out how much you can save by switching to solar energy
          </p>
        </div>
      </div>

      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
              Calculate Your Potential Savings
            </h2>

            <div className="space-y-6">
              <div>
                <label htmlFor="monthlyBill" className="block text-lg font-medium text-gray-700 mb-2">
                  What is your average monthly electricity bill? (₱)
                </label>
                <input
                  type="number"
                  id="monthlyBill"
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(e.target.value)}
                  placeholder="e.g., 5000"
                  className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition-colors"
                />
              </div>

              <Button
                size="lg"
                className="w-full"
                onClick={calculateSavings}
              >
                Calculate My Savings
              </Button>
            </div>

            {results && (
              <div className="mt-12 space-y-6">
                <div className="border-t-2 border-gray-200 pt-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                    Your Solar Savings Estimate
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-blue-50 rounded-lg p-6">
                      <div className="flex items-center space-x-3 mb-2">
                        <Zap className="h-6 w-6 text-blue-600" />
                        <span className="text-sm font-medium text-gray-600">Recommended System Size</span>
                      </div>
                      <p className="text-3xl font-bold text-gray-900">{results.systemSize} kW</p>
                    </div>

                    <div className="bg-yellow-50 rounded-lg p-6">
                      <div className="flex items-center space-x-3 mb-2">
                        <CalcIcon className="h-6 w-6 text-yellow-600" />
                        <span className="text-sm font-medium text-gray-600">Estimated System Cost</span>
                      </div>
                      <p className="text-3xl font-bold text-gray-900">{formatCurrency(results.estimatedCost)}</p>
                    </div>

                    <div className="bg-green-50 rounded-lg p-6">
                      <div className="flex items-center space-x-3 mb-2">
                        <TrendingDown className="h-6 w-6 text-green-600" />
                        <span className="text-sm font-medium text-gray-600">Monthly Savings</span>
                      </div>
                      <p className="text-3xl font-bold text-gray-900">{formatCurrency(results.monthlySavings)}</p>
                      <p className="text-sm text-gray-600 mt-1">That's 80% off your bill!</p>
                    </div>

                    <div className="bg-green-50 rounded-lg p-6">
                      <div className="flex items-center space-x-3 mb-2">
                        <Calendar className="h-6 w-6 text-green-600" />
                        <span className="text-sm font-medium text-gray-600">Yearly Savings</span>
                      </div>
                      <p className="text-3xl font-bold text-gray-900">{formatCurrency(results.yearlySavings)}</p>
                    </div>
                  </div>

                  <div className="mt-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-blue-100 mb-1">Payback Period</p>
                        <p className="text-3xl font-bold">{results.paybackPeriod.toFixed(1)} years</p>
                      </div>
                      <div>
                        <p className="text-blue-100 mb-1">25-Year Net Savings</p>
                        <p className="text-3xl font-bold">{formatCurrency(results.twentyFiveYearSavings)}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded">
                  <h4 className="font-semibold text-gray-900 mb-2">Important Notes:</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Estimates based on average Philippine solar conditions (5 peak sun hours/day)</li>
                    <li>• Actual savings may vary based on location, roof orientation, and shading</li>
                    <li>• System cost includes panels, inverter, installation, and net metering setup</li>
                    <li>• Financing options available to reduce upfront cost</li>
                  </ul>
                </div>

                <div className="text-center pt-6">
                  <p className="text-lg text-gray-700 mb-4">
                    Ready to start saving with solar?
                  </p>
                  <Button
                    size="lg"
                    onClick={() => onNavigate('contact')}
                  >
                    Get a Detailed Quote
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </Section>

      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why These Numbers Matter
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Protection from Rate Increases
            </h3>
            <p className="text-gray-600">
              Electricity rates in the Philippines have increased by an average of 5-7% annually. Lock in your energy costs today.
            </p>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Proven Technology
            </h3>
            <p className="text-gray-600">
              Solar panels are warrantied for 25 years and typically last 30+ years with minimal maintenance required.
            </p>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Increase Property Value
            </h3>
            <p className="text-gray-600">
              Homes with solar installations sell for an average of 4-5% more than comparable non-solar homes.
            </p>
          </Card>
        </div>
      </Section>
    </div>
  );
}
