import { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import supabase from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';

interface Medicine {
  id: string;
  name: string;
}

interface AddReminderFormProps {
  onSuccess: () => void;
}

export default function AddReminderForm({ onSuccess }: AddReminderFormProps) {
  const { user } = useAuth();
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [formData, setFormData] = useState({
    medicine_id: '',
    reminder_time: '',
    frequency: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMedicines();
  }, [user]);

  const fetchMedicines = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('medicines')
      .select('id, name')
      .eq('user_id', user.id);

    if (error) {
      console.error(error);
    } else {
      setMedicines(data || []);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.medicine_id || !formData.reminder_time || !formData.frequency) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);

    const selectedMedicine = medicines.find((m) => m.id === formData.medicine_id);

    const { error } = await supabase.from('reminders').insert([
      {
        user_id: user?.id,
        medicine_id: formData.medicine_id,
        medicine_name: selectedMedicine?.name,
        reminder_time: formData.reminder_time,
        frequency: formData.frequency,
        is_active: true,
      },
    ]);

    if (error) {
      setError('Failed to add reminder');
      console.error(error);
    } else {
      onSuccess();
      setFormData({
        medicine_id: '',
        reminder_time: '',
        frequency: '',
      });
    }

    setLoading(false);
  };

  if (medicines.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
        <p className="text-yellow-800">
          Please add medicines first before creating reminders.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Add New Reminder</h3>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Medicine *
            </label>
            <select
              name="medicine_id"
              value={formData.medicine_id}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              required
            >
              <option value="">Select a medicine</option>
              {medicines.map((medicine) => (
                <option key={medicine.id} value={medicine.id}>
                  {medicine.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reminder Time *
            </label>
            <input
              type="time"
              name="reminder_time"
              value={formData.reminder_time}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Frequency *
            </label>
            <select
              name="frequency"
              value={formData.frequency}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              required
            >
              <option value="">Select frequency</option>
              <option value="Daily">Daily</option>
              <option value="Weekdays">Weekdays</option>
              <option value="Weekends">Weekends</option>
              <option value="Every other day">Every other day</option>
              <option value="Weekly">Weekly</option>
              <option value="Custom">Custom</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? 'Adding...' : 'Add Reminder'}
        </button>
      </form>
    </div>
  );
}
