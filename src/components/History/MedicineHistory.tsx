import { useState, useEffect } from 'react';
import { Calendar, AlertCircle } from 'lucide-react';
import supabase from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';

interface HistoryEntry {
  id: string;
  user_id: string;
  medicine_id: string;
  medicine_name: string;
  dosage: string;
  taken_at: string;
  notes: string | null;
}

export default function MedicineHistory() {
  const { user } = useAuth();
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterDate, setFilterDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  useEffect(() => {
    fetchHistory();
  }, [user, filterDate]);

  const fetchHistory = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('medicine_history')
      .select('*')
      .eq('user_id', user.id)
      .gte('taken_at', `${filterDate}T00:00:00`)
      .lt('taken_at', `${filterDate}T23:59:59`)
      .order('taken_at', { ascending: false });

    if (error) {
      setError('Failed to load history');
      console.error(error);
    } else {
      setHistory(data || []);
    }
    setLoading(false);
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
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Medicine History</h2>
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-gray-700">Filter by date:</label>
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
          />
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {history.length === 0 ? (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">No medicines taken on this date.</p>
          <p className="text-gray-500">Check another date or mark medicines as taken.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {history.map((entry) => {
            const takenAt = new Date(entry.taken_at);
            const timeStr = takenAt.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div
                key={entry.id}
                className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {entry.medicine_name}
                    </h3>
                    <p className="text-gray-600">Dosage: {entry.dosage}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">{timeStr}</p>
                    <p className="text-sm text-gray-600">Time taken</p>
                  </div>
                </div>
                {entry.notes && (
                  <div className="mt-3 pt-3 border-t border-green-200">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Notes:</span> {entry.notes}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
