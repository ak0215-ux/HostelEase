import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from '../contexts/TranslationContext';
import { ArrowLeft, Ambulance, CheckCircle, MapPin, Phone, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { MapView } from '../components/MapView';
import { SRM_LOCATION } from '../data/mockData';

export function DispatchFlow() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [status, setStatus] = useState<'sent' | 'assigned' | 'enroute' | 'arrived'>('sent');
  const [eta, setEta] = useState(12);

  const statusSteps = [
    { key: 'sent', label: t('request_sent'), icon: '📤' },
    { key: 'assigned', label: t('medic_assigned'), icon: '👨‍⚕️' },
    { key: 'enroute', label: t('en_route'), icon: '🚑' },
    { key: 'arrived', label: t('arrived'), icon: '✅' },
  ];

  const currentStepIndex = statusSteps.findIndex(s => s.key === status);
  const progress = ((currentStepIndex + 1) / statusSteps.length) * 100;

  // Simulate status progression
  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    
    if (status === 'sent') {
      timers.push(setTimeout(() => setStatus('assigned'), 2000));
    } else if (status === 'assigned') {
      timers.push(setTimeout(() => setStatus('enroute'), 3000));
    } else if (status === 'enroute') {
      const countdownTimer = setInterval(() => {
        setEta(prev => {
          if (prev <= 1) {
            clearInterval(countdownTimer);
            setStatus('arrived');
            return 0;
          }
          return prev - 1;
        });
      }, 3000); // Simulate countdown every 3 seconds
      timers.push(countdownTimer);
    }

    return () => timers.forEach(timer => clearTimeout(timer));
  }, [status]);

  const medicInfo = {
    name: 'Dr. Anand Krishnan',
    phone: '+91 98765 12345',
    vehicleNumber: 'TN 01 AB 1234',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white pb-20">
      {/* Header */}
      <div className="bg-red-600 text-white p-4 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="text-white hover:bg-red-700"
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-2xl font-bold">{t('medic_status')}</h1>
        </div>
        
        <div className="bg-white/20 rounded-xl p-3 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm">Current Status:</span>
            <Badge className={
              status === 'arrived' ? 'bg-green-500' :
              status === 'enroute' ? 'bg-orange-500' :
              status === 'assigned' ? 'bg-blue-500' : 'bg-gray-500'
            }>
              {statusSteps[currentStepIndex].label}
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-6">
        {/* Progress */}
        <Card className="p-5">
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-700">Progress</p>
              <p className="text-sm text-gray-600">{Math.round(progress)}%</p>
            </div>
            <Progress value={progress} className="h-3" />
          </div>
          
          {/* Timeline */}
          <div className="space-y-4">
            {statusSteps.map((step, index) => {
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              
              return (
                <div key={step.key} className="flex items-center gap-3">
                  <div className="relative">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                        isCompleted
                          ? 'bg-green-500'
                          : 'bg-gray-200'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-6 h-6 text-white" />
                      ) : (
                        <div className="w-3 h-3 bg-gray-400 rounded-full" />
                      )}
                    </div>
                    {index < statusSteps.length - 1 && (
                      <div
                        className={`absolute left-1/2 top-10 w-0.5 h-8 -ml-px ${
                          isCompleted ? 'bg-green-500' : 'bg-gray-200'
                        }`}
                      />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${isCurrent ? 'text-gray-900' : 'text-gray-600'}`}>
                      {step.label}
                    </p>
                    {isCurrent && status === 'enroute' && (
                      <div className="flex items-center gap-1 text-sm text-orange-600">
                        <Clock className="w-4 h-4" />
                        <span>ETA: {eta} minutes</span>
                      </div>
                    )}
                  </div>
                  <span className="text-2xl">{step.icon}</span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Medic Information */}
        {(status === 'assigned' || status === 'enroute' || status === 'arrived') && (
          <Card className="p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
                <Ambulance className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{medicInfo.name}</p>
                <p className="text-sm text-gray-600">Assigned Medic</p>
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-gray-600" />
                <a href={`tel:${medicInfo.phone}`} className="text-teal-600 hover:underline">
                  {medicInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Ambulance className="w-4 h-4 text-gray-600" />
                <span>{medicInfo.vehicleNumber}</span>
              </div>
            </div>

            <Button
              onClick={() => window.location.href = `tel:${medicInfo.phone}`}
              className="w-full h-12 bg-teal-600 hover:bg-teal-700"
            >
              <Phone className="w-5 h-5 mr-2" />
              {t('call_medic')}
            </Button>
          </Card>
        )}

        {/* Map View */}
        {status === 'enroute' && (
          <div className="h-[300px] rounded-xl overflow-hidden shadow-lg">
            <MapView
              facilities={[]}
              showRoute={true}
            />
          </div>
        )}

        {/* Arrival Confirmation */}
        {status === 'arrived' && (
          <Card className="p-5 bg-green-50 border-2 border-green-200">
            <div className="text-center">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t('arrived')}</h3>
              <p className="text-gray-700 mb-4">The medic team has arrived at your location</p>
              <Button
                onClick={() => navigate('/patient')}
                className="w-full h-12 bg-green-600 hover:bg-green-700"
              >
                Return to Dashboard
              </Button>
            </div>
          </Card>
        )}

        {/* Offline Instructions */}
        <Card className="p-4 bg-amber-50 border-amber-200">
          <p className="text-sm font-medium text-amber-900 mb-1">⚠️ Offline Backup</p>
          <p className="text-sm text-amber-800">{t('offline_instructions')}</p>
        </Card>

        {/* Location */}
        <Card className="p-4">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-gray-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900 mb-1">Your Location</p>
              <p className="text-sm text-gray-600">
                SRM Kattankulathur, Chennai
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Lat: {SRM_LOCATION.lat}, Lng: {SRM_LOCATION.lng}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
