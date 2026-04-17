import { useNavigate, useParams } from 'react-router';
import { useTranslation } from '../contexts/TranslationContext';
import { 
  ArrowLeft, Phone, MessageSquare, Video, Calendar,
  FileText, Activity, AlertCircle, MapPin, User
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { mockPatients, mockDocuments, mockTeleConsults } from '../data/mockData';

export function PatientDetailView() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { id } = useParams();
  
  const patient = mockPatients.find(p => p.id === id) || mockPatients[0];
  const patientDocs = mockDocuments.filter(d => d.patientId === patient.id);
  const patientConsults = mockTeleConsults.filter(c => c.patientId === patient.id);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pb-20">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="text-white hover:bg-blue-700"
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-2xl font-bold">Patient Details</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-6">
        {/* Patient Info Card */}
        <Card className="p-5">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900 mb-1">{patient.name}</h2>
              <p className="text-sm text-gray-600 mb-2">
                {patient.age} years • {patient.gender}
              </p>
              {patient.riskLevel && (
                <Badge className={getRiskColor(patient.riskLevel)}>
                  {t(`${patient.riskLevel}_risk`)}
                </Badge>
              )}
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gray-600" />
              <a href={`tel:${patient.phone}`} className="text-teal-600 hover:underline">
                {patient.phone}
              </a>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-gray-600 mt-0.5" />
              <span className="text-gray-700">{patient.address}</span>
            </div>
            {patient.lastVisit && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-600" />
                <span className="text-gray-700">
                  Last visit: {new Date(patient.lastVisit).toLocaleDateString()}
                </span>
              </div>
            )}
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <Button
            onClick={() => window.location.href = `tel:${patient.phone}`}
            className="h-14 flex-col bg-teal-600 hover:bg-teal-700"
          >
            <Phone className="w-5 h-5 mb-1" />
            <span className="text-xs">{t('call_patient')}</span>
          </Button>
          <Button
            onClick={() => navigate('/teleconsult')}
            className="h-14 flex-col bg-purple-600 hover:bg-purple-700"
          >
            <Video className="w-5 h-5 mb-1" />
            <span className="text-xs">Consult</span>
          </Button>
          <Button
            variant="outline"
            className="h-14 flex-col"
          >
            <MessageSquare className="w-5 h-5 mb-1" />
            <span className="text-xs">{t('message')}</span>
          </Button>
        </div>

        {/* Medical Conditions */}
        {patient.conditions && patient.conditions.length > 0 && (
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              <h3 className="font-semibold text-gray-900">Active Conditions</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {patient.conditions.map((condition, index) => (
                <Badge key={index} variant="outline" className="bg-orange-50 text-orange-700 border-orange-300">
                  {condition}
                </Badge>
              ))}
            </div>
          </Card>
        )}

        {/* Tabs */}
        <Tabs defaultValue="documents" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="consults">Consults</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-3 mt-4">
            {patientDocs.length > 0 ? (
              patientDocs.map((doc) => (
                <Card key={doc.id} className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{doc.name}</p>
                      <p className="text-sm text-gray-600 capitalize">{doc.type.replace('_', ' ')}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">
                        {new Date(doc.date).toLocaleDateString()}
                      </p>
                      <Button variant="ghost" size="sm" className="h-8 mt-1">
                        View
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <Card className="p-8 text-center">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">No documents uploaded yet</p>
              </Card>
            )}
          </TabsContent>

          {/* Consults Tab */}
          <TabsContent value="consults" className="space-y-3 mt-4">
            {patientConsults.length > 0 ? (
              patientConsults.map((consult) => (
                <Card key={consult.id} className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Video className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{consult.doctorName}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(consult.date).toLocaleDateString()} • {consult.duration} min
                      </p>
                    </div>
                    <Badge className={
                      consult.status === 'completed' ? 'bg-green-500' :
                      consult.status === 'ongoing' ? 'bg-blue-500' : 'bg-gray-500'
                    }>
                      {consult.status}
                    </Badge>
                  </div>
                  {consult.notes && (
                    <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">
                      {consult.notes}
                    </p>
                  )}
                </Card>
              ))
            ) : (
              <Card className="p-8 text-center">
                <Video className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">No teleconsultations yet</p>
                <Button
                  onClick={() => navigate('/teleconsult')}
                  className="mt-4 bg-purple-600 hover:bg-purple-700"
                >
                  {t('start_teleconsult')}
                </Button>
              </Card>
            )}
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-3 mt-4">
            <Card className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <Activity className="w-5 h-5 text-teal-600" />
                <h3 className="font-semibold text-gray-900">Visit History</h3>
              </div>
              <div className="space-y-2">
                {patient.lastVisit && (
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Recent Checkup</p>
                      <p className="text-xs text-gray-600">General consultation</p>
                    </div>
                    <p className="text-xs text-gray-500">
                      {new Date(patient.lastVisit).toLocaleDateString()}
                    </p>
                  </div>
                )}
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Health Assessment</p>
                    <p className="text-xs text-gray-600">Routine checkup</p>
                  </div>
                  <p className="text-xs text-gray-500">
                    {new Date('2026-02-01').toLocaleDateString()}
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={() => navigate('/symptom-input')}
            className="h-12 bg-teal-600 hover:bg-teal-700"
          >
            {t('new_visit')}
          </Button>
          <Button
            onClick={() => navigate('/dispatch')}
            variant="outline"
            className="h-12"
          >
            {t('request_medic')}
          </Button>
        </div>
      </div>
    </div>
  );
}
