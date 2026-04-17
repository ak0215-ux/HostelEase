import { useNavigate } from 'react-router';
import { useTranslation } from '../contexts/TranslationContext';
import { ArrowLeft, Calendar, FileText, Share, Download } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockCaseHistory } from '../data/mockData';

export function HistoryScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const getRiskColor = (risk: 'low' | 'medium' | 'high') => {
    switch (risk) {
      case 'low':
        return 'bg-green-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'high':
        return 'bg-red-500';
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Medical History',
        text: 'My medical history from AI4Health',
      });
    } else {
      alert('Sharing not supported on this device');
    }
  };

  const handleExport = () => {
    alert('Exporting medical history as PDF...');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white pb-20">
      {/* Header */}
      <div className="bg-purple-600 text-white p-4 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="text-white hover:bg-purple-700"
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-2xl font-bold">{t('history_title')}</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-6">
        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={handleShare}
            className="h-12"
          >
            <Share className="w-4 h-4 mr-2" />
            {t('share')}
          </Button>
          <Button
            variant="outline"
            onClick={handleExport}
            className="h-12"
          >
            <Download className="w-4 h-4 mr-2" />
            {t('export')}
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-purple-600">{mockCaseHistory.length}</p>
            <p className="text-sm text-gray-600">Total Visits</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-green-600">
              {mockCaseHistory.filter(c => c.riskLevel === 'low').length}
            </p>
            <p className="text-sm text-gray-600">Low Risk</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">
              {new Date(mockCaseHistory[0].date).toLocaleDateString('en', { month: 'short' })}
            </p>
            <p className="text-sm text-gray-600">Last Visit</p>
          </Card>
        </div>

        {/* Case History */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">{t('past_cases')}</h2>
          <div className="space-y-4">
            {mockCaseHistory.map((caseItem) => (
              <Card key={caseItem.id} className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-600" />
                    <p className="text-sm font-medium text-gray-900">
                      {new Date(caseItem.date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                  <Badge className={getRiskColor(caseItem.riskLevel)}>
                    {caseItem.riskLevel} risk
                  </Badge>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Symptoms</p>
                    <p className="text-sm text-gray-900">{caseItem.symptoms}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600 mb-1">Diagnosis</p>
                    <p className="text-sm text-gray-900">{caseItem.diagnosis}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600 mb-1">Facility</p>
                    <p className="text-sm text-gray-900">{caseItem.facility}</p>
                  </div>

                  {caseItem.image && (
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Uploaded Image</p>
                      <div className="w-full h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-8 h-8 text-gray-400" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <Button variant="ghost" size="sm" className="text-purple-600">
                    {t('view_details')}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {mockCaseHistory.length === 0 && (
          <Card className="p-8 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-600">{t('no_history')}</p>
          </Card>
        )}

        {/* Illustration */}
        <div className="pt-4 pb-8">
          <div className="max-w-sm mx-auto text-center">
            <div className="w-40 h-40 mx-auto mb-4 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
              <div className="text-6xl">📋</div>
            </div>
            <p className="text-sm text-gray-600">
              Your complete medical journey in one place
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
