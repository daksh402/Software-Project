import { useState, useEffect } from 'react';
import { Plus, Trash2, AlertCircle } from 'lucide-react';
import supabase from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AddMedicineForm from './AddMedicineForm';

interface Medicine {
  id: string;
  user_id: string;
  name: string;
  dosage: string;
  frequency: string;
  start_date: string;
  end_date: string | null;
  notes: string | null;
  created_at: string;
}

export default function Medicines() {
  const { user } = useAuth();
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMedicines();
  }, [user]);

  const fetchMedicines = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('medicines')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      setError('Failed to load medicines');
      console.error(error);
    } else {
      setMedicines(data || []);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from('medicines')
      .delete()
      .eq('id', id);

    if (error) {
      setError('Failed to delete medicine');
    } else {
      setMedicines(medicines.filter((m) => m.id !== id));
    }
  };

  const handleMedicineAdded = () => {
    setShowForm(false);
    fetchMedicines();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-800">My Medicines</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add Medicine
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {showForm && (
        <AddMedicineForm onSuccess={handleMedicineAdded} />
      )}

      {medicines.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No medicines added yet.</p>
          <p className="text-gray-500">Click "Add Medicine" to get started.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {medicines.map((medicine) => (
            <div
              key={medicine.id}
              className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-6 hover:shadow-md transition"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{medicine.name}</h3>
                  <p className="text-gray-600">Dosage: {medicine.dosage}</p>
                </div>
                <button
                  onClick={() => handleDelete(medicine.id)}
                  className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Frequency:</span>
                  <p className="font-semibold text-gray-800">{medicine.frequency}</p>
                </div>
                <div>
                  <span className="text-gray-600">Started:</span>
                  <p className="font-semibold text-gray-800">{medicine.start_date}</p>
                </div>
                {medicine.end_date && (
                  <div>
                    <span className="text-gray-600">Ends:</span>
                    <p className="font-semibold text-gray-800">{medicine.end_date}</p>
                  </div>
                )}
                {medicine.notes && (
                  <div className="col-span-2">
                    <span className="text-gray-600">Notes:</span>
                    <p className="text-gray-800">{medicine.notes}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
