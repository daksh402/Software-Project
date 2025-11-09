import { useState, useEffect } from 'react';
import { Plus, Trash2, AlertCircle, Bell } from 'lucide-react';
import supabase from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AddReminderForm from './AddReminderForm';

interface Reminder {
  id: string;
  user_id: string;
  medicine_id: string;
  medicine_name: string;
  reminder_time: string;
  frequency: string;
  is_active: boolean;
  created_at: string;
}

export default function Reminders() {
  const { user } = useAuth();
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReminders();
  }, [user]);

  const fetchReminders = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('reminders')
      .select('*')
      .eq('user_id', user.id)
      .order('reminder_time', { ascending: true });

    if (error) {
      setError('Failed to load reminders');
      console.error(error);
    } else {
      setReminders(data || []);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from('reminders')
      .delete()
      .eq('id', id);

    if (error) {
      setError('Failed to delete reminder');
    } else {
      setReminders(reminders.filter((r) => r.id !== id));
    }
  };

  const toggleActive = async (id: string, isActive: boolean) => {
    const { error } = await supabase
      .from('reminders')
      .update({ is_active: !isActive })
      .eq('id', id);

    if (error) {
      setError('Failed to update reminder');
    } else {
      setReminders(
        reminders.map((r) =>
          r.id === id ? { ...r, is_active: !isActive } : r
        )
      );
    }
  };

  const handleReminderAdded = () => {
    setShowForm(false);
    fetchReminders();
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
        <h2 className="text-3xl font-bold text-gray-800">Medicine Reminders</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add Reminder
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {showForm && (
        <AddReminderForm onSuccess={handleReminderAdded} />
      )}

      {reminders.length === 0 ? (
        <div className="text-center py-12">
          <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">No reminders set yet.</p>
          <p className="text-gray-500">Create a reminder to stay on track.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`border rounded-lg p-6 transition ${
                reminder.is_active
                  ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'
                  : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800">
                    {reminder.medicine_name}
                  </h3>
                  <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                    <div>
                      <span className="text-gray-600">Time:</span>
                      <p className="font-semibold text-gray-800">
                        {reminder.reminder_time}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-600">Frequency:</span>
                      <p className="font-semibold text-gray-800">
                        {reminder.frequency}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-600">Status:</span>
                      <p
                        className={`font-semibold ${
                          reminder.is_active
                            ? 'text-green-600'
                            : 'text-red-600'
                        }`}
                      >
                        {reminder.is_active ? 'Active' : 'Inactive'}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => toggleActive(reminder.id, reminder.is_active)}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      reminder.is_active
                        ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    {reminder.is_active ? 'Disable' : 'Enable'}
                  </button>
                  <button
                    onClick={() => handleDelete(reminder.id)}
                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
