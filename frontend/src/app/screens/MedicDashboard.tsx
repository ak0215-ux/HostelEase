import { useNavigate } from 'react-router';
import { useTranslation } from '../contexts/TranslationContext';
import { 
  Ambulance, MapPin, Phone, CheckSquare, 
  Languages, FileText, Video, Clock,Logout
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Checkbox } from '../components/ui/checkbox';
import { mockDispatches } from '../data/mockData';
import { useState } from 'react';

export function MedicDashboard() {
  const navigate = useNavigate();
  const { t, language, setLanguage } = useTranslation();
  const [checklist, setChecklist] = useState({
    ppe: false,
    consent: false,
    meds: false,
  });

  const activeDispatch = mockDispatches.find(d => d.status === 'enroute') || mockDispatches[0];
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
  const checklistItems = [
    { key: 'ppe', label: t('ppe'), icon: CheckSquare },
    { key: 'consent_form', label: t('consent_form'), icon: FileText },
    { key: 'emergency_meds', label: t('emergency_meds'), icon: CheckSquare },
  ];

  const toggleLanguage = () => {
    const languages: Array<'en' | 'hi' | 'ta'> = ['en', 'hi', 'ta'];
    const currentIndex = languages.indexOf(language);
    const nextIndex = (currentIndex + 1) % languages.length;
    setLanguage(languages[nextIndex]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white pb-20">
      {/* Header */}
      <div className="bg-red-600 text-white p-4 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">{t('medic')}</h1>
            <p className="text-red-100 text-sm">Emergency Response</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleLanguage}
            className="text-white hover:bg-red-700"
          >
            <Languages className="w-5 h-5" />
          </Button>
          <Button
    size="icon"
    variant="ghost"
    onClick={handleLogout}
    className="text-white hover:bg-white/20 rounded-full"
  >
    <LogOut className="w-5 h-5" />
  </Button>
        </div>

        {/* Status Badge */}
        <div className="bg-white/20 rounded-xl p-3 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm">Status:</span>
            <Badge className="bg-orange-500 hover:bg-orange-600">
              {t(activeDispatch.status.replace('-', '_'))}
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-6">
        {/* Patient Summary Card */}
        <Card className="p-5 border-2 border-red-200 bg-red-50/50">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Ambulance className="w-5 h-5 text-red-600" />
            {t('patient_summary')}
          </h2>
          
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Patient Name</p>
              <p className="text-base font-semibold text-gray-900">{activeDispatch.patientName}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-sm text-gray-600">Age</p>
                <p className="text-base font-semibold">55 years</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Gender</p>
                <p className="text-base font-semibold">Male</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-1">AI Highlights</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Badge className="bg-red-500">High Risk</Badge>
                  <span className="text-gray-700">Severe abdominal pain</span>
                </div>
                <div className="text-sm text-gray-700">
                  ⚠️ Possible appendicitis - immediate evaluation needed
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <MapPin className="w-4 h-4 text-gray-600" />
              <p className="text-sm text-gray-700">Potheri Village, Chennai</p>
            </div>
          </div>
        </Card>

        {/* Arrival Checklist */}
        <Card className="p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('arrival_checklist')}</h2>
          <div className="space-y-3">
            {checklistItems.map((item, index) => {
              const Icon = item.icon;
              const key = ['ppe', 'consent', 'meds'][index] as keyof typeof checklist;
              return (
                <div
                  key={item.key}
                  className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50"
                >
                  <Checkbox
                    id={item.key}
                    checked={checklist[key]}
                    onCheckedChange={(checked) =>
                      setChecklist({ ...checklist, [key]: checked as boolean })
                    }
                  />
                  <Icon className="w-5 h-5 text-gray-600" />
                  <label htmlFor={item.key} className="flex-1 font-medium cursor-pointer">
                    {item.label}
                  </label>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Navigation & Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            className="h-14 bg-blue-600 hover:bg-blue-700"
            onClick={() => navigate('/care-recommendation')}
          >
            <MapPin className="w-5 h-5 mr-2" />
            {t('navigate')}
          </Button>
          <Button
            className="h-14 bg-green-600 hover:bg-green-700"
            onClick={() => {
              window.location.href = `tel:${activeDispatch.patientId}`;
            }}
          >
            <Phone className="w-5 h-5 mr-2" />
            {t('call_patient')}
          </Button>
        </div>

        {/* Connect to Doctor */}
        <Card className="p-5 bg-purple-50 border-2 border-purple-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
              <Video className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">{t('connect_doctor')}</p>
              <p className="text-sm text-gray-600">For emergency consultation</p>
            </div>
          </div>
          <Button
            className="w-full h-12 bg-purple-600 hover:bg-purple-700"
            onClick={() => navigate('/teleconsult')}
          >
            <Video className="w-5 h-5 mr-2" />
            Start Video Call
          </Button>
        </Card>

        {/* ETA & Timeline */}
        <Card className="p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Timeline</h3>
          <div className="space-y-4">
            {[
              { label: t('request_sent'), time: '10:30 AM', done: true },
              { label: t('medic_assigned'), time: '10:32 AM', done: true },
              { label: t('en_route'), time: '10:35 AM', done: true },
              { label: t('arrived'), time: 'ETA 8 min', done: false },
            ].map((step, index) => (
              <div key={index} className="flex items-center gap-3">
                <div
                  className={`w-3 h-3 rounded-full ${
                    step.done ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                />
                <div className="flex-1">
                  <p className={`text-sm font-medium ${step.done ? 'text-gray-900' : 'text-gray-500'}`}>
                    {step.label}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  {step.time}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
