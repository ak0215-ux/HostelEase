import * as React from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from '../contexts/TranslationContext';
import { 
  Users, Ambulance, Video, FileText, Clock, 
  UserPlus, Stethoscope, Phone, MapPin, Logout
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { 


type TabType = 'dashboard' | 'patients' | 'transit' | 'consult';

export function HealthWorkerDashboard() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = React.useState<TabType>('dashboard');

  const stats = [
    { 
      label: t('active_patients'), 
      value: 12, 
      color: 'bg-gradient-to-br from-blue-500 to-blue-600',
      icon: Users 
    },
    { 
      label: t('followups_today'),
      value: 5, 
      color: 'bg-gradient-to-br from-orange-500 to-orange-600',
      icon: Clock 
    },
    { 
      label: t('consults_today'),
      value: 8, 
      color: 'bg-gradient-to-br from-green-500 to-green-600',
      icon: Video 
    },
    { 
      label: t('active_dispatch'),
      value: 2, 
      color: 'bg-gradient-to-br from-red-500 to-red-600',
      icon: Ambulance 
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

  const quickActions = [
    { 
      icon: UserPlus, 
      label: t('new_visit'), 
      onClick: () => navigate('/symptom-input'), 
      color: 'text-teal-600', 
      bg: 'bg-teal-50' 
    },
    { 
      icon: Video, 
      label: t('start_consult'), 
      onClick: () => navigate('/teleconsult'), 
      color: 'text-purple-600', 
      bg: 'bg-purple-50' 
    },
    { 
      icon: Ambulance, 
      label: t('request_medic'), 
      onClick: () => navigate('/dispatch'), 
      color: 'text-orange-600', 
      bg: 'bg-orange-50' 
    },
    { 
      icon: FileText, 
      label: t('daily_reports'), 
      onClick: () => navigate('/daily-report'), 
      color: 'text-blue-600', 
      bg: 'bg-blue-50' 
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      {/* Header with Glassmorphism */}
      <div className="bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
        <div className="relative p-5 pb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">
                {t('health_worker')}
              </h1>
              <p className="text-white/80 text-xs mt-0.5">ASHA Worker </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-green-500 text-white border-0 backdrop-blur-md px-3 py-1.5">
                <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                Online
              </Badge>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b px-5 py-0 overflow-x-auto">
        <div className="flex gap-6">
          <TabButton
            label={t('dashboard')}
            isActive={activeTab === 'dashboard'}
            onClick={() => setActiveTab('dashboard')}
          />
          <TabButton
            label={t('patients')}
            isActive={activeTab === 'patients'}
            onClick={() => setActiveTab('patients')}
          />
          <TabButton
            label={t('transit')}
            isActive={activeTab === 'transit'}
            onClick={() => setActiveTab('transit')}
          />
          <TabButton
            label={t('consult')}
            isActive={activeTab === 'consult'}
            onClick={() => setActiveTab('consult')}
          />
        </div>
      </div>

      {/* Tab Content with Smooth Transition */}
      <div className="transition-opacity duration-200">
        {activeTab === 'dashboard' && <DashboardTab stats={stats} quickActions={quickActions} t={t} />}
        {activeTab === 'patients' && <PatientsTab navigate={navigate} t={t} />}
        {activeTab === 'transit' && <TransitTab navigate={navigate} t={t} />}
        {activeTab === 'consult' && <ConsultTab navigate={navigate} t={t} />}
      </div>
    </div>
  );
}

// Tab Button Component
function TabButton({ label, isActive, onClick }: { label: string; isActive: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`py-3 px-1 text-sm font-medium whitespace-nowrap transition-all duration-150 relative active:scale-95 ${
        isActive ? 'text-purple-600' : 'text-gray-500 hover:text-gray-700'
      }`}
    >
      {label}
      {isActive && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600 rounded-full" />
      )}
    </button>
  );
}

// Dashboard Tab Content
function DashboardTab({ stats, quickActions, t }: any) {
  return (
    <div className="p-5 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat: any, index: number) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              className={`${stat.color} p-4 cursor-pointer hover:shadow-lg transition-all duration-200 rounded-2xl border-0 active:scale-98`}
            >
              <div className="flex items-start justify-between mb-3">
                <Icon className="w-8 h-8 text-white/90" />
                <div className="text-3xl font-bold text-white">{stat.value}</div>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{stat.label}</p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-gray-900 font-semibold text-base mb-3">{t('quick_actions')}</h2>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action: any, index: number) => {
            const Icon = action.icon;
            return (
              <Card
                key={index}
                className="p-4 cursor-pointer hover:shadow-md transition-all duration-200 rounded-2xl border-0 bg-white active:scale-97"
                onClick={action.onClick}
              >
                <div className="flex flex-col items-center text-center gap-2">
                  <div className={`w-12 h-12 ${action.bg} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${action.color}`} />
                  </div>
                  <p className="text-gray-900 font-medium text-sm">{action.label}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Patients Tab Content
function PatientsTab({ navigate, t }: any) {
  return (
    <div className="p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-gray-900 font-semibold text-lg">{t('patient_records')}</h2>
        <Button
          onClick={() => navigate('/symptom-input')}
          size="sm"
          className="bg-purple-600 text-white rounded-full hover:bg-purple-700 active:scale-95"
        >
          <UserPlus className="w-4 h-4 mr-2" />
          {t('new_visit')}
        </Button>
      </div>
      
      <div className="space-y-3">
        {mockPatients.slice(0, 8).map((patient) => (
          <Card
            key={patient.id}
            className="p-4 rounded-2xl border-0 shadow-sm hover:shadow-md transition-all cursor-pointer active:scale-98"
            onClick={() => navigate(`/patient/${patient.id}`)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  {patient.name.charAt(0)}
                </div>
                <div>
                  <p className="text-gray-900 font-semibold">{patient.name}</p>
                  <p className="text-gray-500 text-sm">{patient.age} yrs • {patient.location}</p>
                </div>
              </div>
              <Badge className={`${
                patient.status === 'critical' ? 'bg-red-100 text-red-700' :
                patient.status === 'stable' ? 'bg-green-100 text-green-700' :
                'bg-yellow-100 text-yellow-700'
              } border-0`}>
                {patient.status}
              </Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Transit Tab Content
function TransitTab({ navigate, t }: any) {
  return (
    <div className="p-5 space-y-4">
      <h2 className="text-gray-900 font-semibold text-lg">{t('medic_transit')}</h2>
      
      <div className="space-y-3">
        {mockDispatches.filter(d => d.status !== 'completed').map((dispatch) => (
          <Card
            key={dispatch.id}
            className="p-4 rounded-2xl border-0 shadow-sm hover:shadow-md transition-all cursor-pointer active:scale-98"
            onClick={() => navigate('/dispatch')}
          >
            <div className="flex items-start gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                dispatch.status === 'en_route' ? 'bg-blue-100' : 'bg-orange-100'
              }`}>
                <Ambulance className={`w-6 h-6 ${
                  dispatch.status === 'en_route' ? 'text-blue-600' : 'text-orange-600'
                }`} />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-gray-900 font-semibold">{dispatch.patientName}</p>
                    <p className="text-gray-500 text-sm">
  {dispatch.location.lat}, {dispatch.location.lng}
</p>
                  </div>
                  <Badge className={`${
                    dispatch.status === 'en_route' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                  } border-0 capitalize`}>
                    {dispatch.status.replace('_', ' ')}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-gray-600 flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {dispatch.eta} min
                  </span>
                  <span className="text-gray-600">{dispatch.medicTeam}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Consult Tab Content
function ConsultTab({ navigate, t }: any) {
  const consultations = [
    { id: 1, patientName: 'Ramesh Kumar', time: '10:30 AM', type: 'Video Call', status: 'scheduled' },
    { id: 2, patientName: 'Priya Singh', time: '11:00 AM', type: 'Video Call', status: 'scheduled' },
    { id: 3, patientName: 'Amit Patel', time: '02:00 PM', type: 'Phone Call', status: 'scheduled' },
  ];

  return (
    <div className="p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-gray-900 font-semibold text-lg">{t('teleconsult_history')}</h2>
        <Button
          onClick={() => navigate('/teleconsult')}
          size="sm"
          className="bg-purple-600 text-white rounded-full hover:bg-purple-700 active:scale-95"
        >
          <Video className="w-4 h-4 mr-2" />
          {t('start_consult')}
        </Button>
      </div>
      
      <div className="space-y-3">
        {consultations.map((consult) => (
          <Card
            key={consult.id}
            className="p-4 rounded-2xl border-0 shadow-sm hover:shadow-md transition-all cursor-pointer active:scale-98"
            onClick={() => navigate(`/teleconsult/${consult.id}`)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  consult.type === 'Video Call' ? 'bg-purple-100' : 'bg-green-100'
                }`}>
                  {consult.type === 'Video Call' ? (
                    <Video className="w-6 h-6 text-purple-600" />
                  ) : (
                    <Phone className="w-6 h-6 text-green-600" />
                  )}
                </div>
                <div>
                  <p className="text-gray-900 font-semibold">{consult.patientName}</p>
                  <p className="text-gray-500 text-sm">{consult.time} • {consult.type}</p>
                </div>
              </div>
              <Badge className="bg-blue-100 text-blue-700 border-0 capitalize">
                {consult.status}
              </Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
