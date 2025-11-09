import { useState } from 'react';
import { LogOut, Pill, Clock, History, Settings, Activity, MessageCircle } from 'lucide-react';
import supabase from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import Medicines from './Medicines/Medicines';
import Reminders from './Reminders/Reminders';
import MedicineHistory from './History/MedicineHistory';
import UserSettings from './Settings/UserSettings';
import BMICalculator from './BMICalculator';
import AIChatbot from './AIChatbot';

type TabType = 'medicines' | 'reminders' | 'history' | 'settings' | 'bmi' | 'chatbot';

export default function Dashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('medicines');

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const tabs = [
    { id: 'medicines' as TabType, label: 'Medicines', icon: Pill },
    { id: 'reminders' as TabType, label: 'Reminders', icon: Clock },
    { id: 'history' as TabType, label: 'History', icon: History },
    { id: 'bmi' as TabType, label: 'BMI Calculator', icon: Activity },
    { id: 'chatbot' as TabType, label: 'AI Chatbot', icon: MessageCircle },
    { id: 'settings' as TabType, label: 'Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'medicines':
        return <Medicines />;
      case 'reminders':
        return <Reminders />;
      case 'history':
        return <MedicineHistory />;
      case 'settings':
        return <UserSettings />;
      case 'bmi':
        return <BMICalculator />;
      case 'chatbot':
        return <AIChatbot />;
      default:
        return <Medicines />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="sticky top-0 z-40 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600">MediCare</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{user?.email}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-2 mb-8 bg-white p-4 rounded-xl shadow-md overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
