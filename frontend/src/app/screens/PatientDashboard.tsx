import { useNavigate } from 'react-router';
import { useTranslation } from '../contexts/TranslationContext';
import { Mic, Camera, Upload, MapPin,Logout } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { useState } from 'react';

export function PatientDashboard() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [isOnline] = useState(true);

  const primaryActions = [
    {
      icon: Mic,
      label: t('speak_problem'),
      color: 'bg-gradient-to-br from-teal-500 to-cyan-500',
      onClick: () => navigate('/symptom-input'),
    },
    {
      icon: Camera,
      label: t('take_photo'),
      color: 'bg-gradient-to-br from-emerald-500 to-green-500',
      onClick: () => navigate('/image-upload'),
    },
  ];
  const handleLogout = async () => {
  const token = localStorage.getItem("token");

  try {
    await fetch("http://YOUR_EC2_IP:8000/auth/logout", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch (error) {
    console.error("Logout error:", error);
  }

  localStorage.removeItem("token");
  localStorage.removeItem("user_role");
  localStorage.removeItem("user_data");

  navigate("/login");
};

  const secondaryActions = [
    {
      icon: Upload,
      label: t('upload_report'),
      color: 'bg-orange-50',
      iconColor: 'text-orange-500',
      onClick: () => navigate('/patient-records'),
    },
    {
      icon: MapPin,
      label: t('find_care'),
      color: 'bg-blue-50',
      iconColor: 'text-blue-500',
      onClick: () => navigate('/care-recommendation'),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Glassmorphism */}
      <div className="bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
        <div className="relative p-5 pb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-white/90 text-sm mb-1">Hello</p>
              <h1 className="text-2xl font-bold text-white tracking-tight">AI4Health</h1>
            </div>
            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <Badge className="bg-white/20 text-white border-0 backdrop-blur-md px-3 py-1.5">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                Online
              </Badge>

            </div>
          </div>
          <Badge className="bg-teal-600 text-white border-0 px-3 py-1 rounded-full">
            Patient
          </Badge>
          <Button
    size="icon"
    variant="ghost"
    onClick={handleLogout}
    className="text-white hover:bg-white/20 rounded-full"
  >
    <LogOut className="w-5 h-5" />
  </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-5 -mt-4">
        {/* Main Card */}
        <Card className="p-6 rounded-3xl shadow-xl border-0 mb-6 bg-white">
          <h2 className="text-gray-900 font-semibold text-lg mb-5">How can we help?</h2>
          
          {/* Primary Action Buttons */}
          <div className="space-y-3">
            {primaryActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  className={`${action.color} w-full p-4 rounded-2xl cursor-pointer hover:shadow-lg transition-all duration-200 border-0 flex items-center gap-4 active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed`}
                  onClick={action.onClick}
                >
                  <div className="w-12 h-12 bg-white/30 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="font-semibold text-white text-base">{action.label}</p>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Secondary Actions Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {secondaryActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Card
                key={index}
                className="p-5 cursor-pointer hover:shadow-lg transition-all duration-200 rounded-2xl border-0 bg-white active:scale-98"
                onClick={action.onClick}
              >
                <div className="flex flex-col items-center text-center gap-3">
                  <div className={`w-14 h-14 ${action.color} rounded-2xl flex items-center justify-center`}>
                    <Icon className={`w-7 h-7 ${action.iconColor}`} />
                  </div>
                  <p className="font-medium text-gray-900 text-sm">{action.label}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}