import { useState } from 'react';
import { Calculator } from 'lucide-react';

export default function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState('');

  const calculateBMI = () => {
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);

    if (weightNum > 0 && heightNum > 0) {
      const heightInMeters = heightNum / 100;
      const bmiValue = weightNum / (heightInMeters * heightInMeters);
      setBmi(bmiValue);

      if (bmiValue < 18.5) {
        setCategory('Underweight');
      } else if (bmiValue >= 18.5 && bmiValue < 25) {
        setCategory('Normal weight');
      } else if (bmiValue >= 25 && bmiValue < 30) {
        setCategory('Overweight');
      } else {
        setCategory('Obese');
      }
    }
  };

  const getCategoryColor = () => {
    if (category === 'Underweight') return 'text-blue-600';
    if (category === 'Normal weight') return 'text-green-600';
    if (category === 'Overweight') return 'text-orange-600';
    if (category === 'Obese') return 'text-red-600';
    return 'text-gray-600';
  };

  const reset = () => {
    setWeight('');
    setHeight('');
    setBmi(null);
    setCategory('');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
      <div className="flex items-center gap-3 mb-6">
        <Calculator className="w-8 h-8 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">BMI Calculator</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Weight (kg)
          </label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            placeholder="Enter weight in kg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Height (cm)
          </label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            placeholder="Enter height in cm"
          />
        </div>

        <button
          onClick={calculateBMI}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 shadow-md hover:shadow-lg"
        >
          Calculate BMI
        </button>

        {bmi !== null && (
          <div className="mt-6 p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Your BMI</p>
              <p className="text-4xl font-bold text-gray-800 mb-3">
                {bmi.toFixed(1)}
              </p>
              <p className={`text-xl font-semibold ${getCategoryColor()}`}>
                {category}
              </p>
            </div>
            <button
              onClick={reset}
              className="w-full mt-4 bg-gray-200 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-300 transition duration-200"
            >
              Reset
            </button>
          </div>
        )}

        <div className="mt-4 text-xs text-gray-500 space-y-1">
          <p><span className="font-semibold">Underweight:</span> BMI &lt; 18.5</p>
          <p><span className="font-semibold">Normal weight:</span> BMI 18.5 - 24.9</p>
          <p><span className="font-semibold">Overweight:</span> BMI 25 - 29.9</p>
          <p><span className="font-semibold">Obese:</span> BMI ≥ 30</p>
        </div>
      </div>
    </div>
  );
}
