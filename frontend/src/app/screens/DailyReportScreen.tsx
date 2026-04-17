import * as React from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from '../contexts/TranslationContext';
import { ArrowLeft, Calendar, FileText, Send, CheckCircle2, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { LanguageSwitcher } from '../components/LanguageSwitcher';

export function DailyReportScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [selectedDate, setSelectedDate] = React.useState(new Date().toISOString().split('T')[0]);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const reportSummary = {
    patientsVisited: 8,
    consultations: 5,
    followUps: 3,
    medicDispatches: 2,
    newCases: 4
  };

  const savedReports = [
    { id: 1, date: '2026-02-25', status: 'submitted', patients: 7 },
    { id: 2, date: '2026-02-24', status: 'submitted', patients: 9 },
    { id: 3, date: '2026-02-23', status: 'submitted', patients: 6 },
  ];

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/health-worker');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
        <div className="relative p-5 pb-6">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(-1)}
              className="text-white hover:bg-white/20 rounded-full h-10 w-10 p-0 transition-all active:scale-95"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <LanguageSwitcher />
          </div>
          <h1 className="text-2xl font-bold text-white">{t('daily_reports')}</h1>
          <p className="text-white/90 text-sm mt-1">{t('hw_welcome')}</p>
        </div>
      </div>

      <div className="p-5 space-y-6">
        {/* Date Selector */}
        <Card className="p-5 rounded-2xl border-0 shadow-sm">
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            {t('select_language')}
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-all"
              max={new Date().toISOString().split('T')[0]}
            />
          </div>
        </Card>

        {/* Report Summary */}
        <div>
          <h2 className="text-gray-900 font-semibold text-base mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-600" />
            {t('patient_summary')}
          </h2>
          <Card className="p-5 rounded-2xl border-0 shadow-sm space-y-4">
            <SummaryItem label={t('patient_records')} value={reportSummary.patientsVisited} />
            <SummaryItem label="Consultations" value={reportSummary.consultations} />
            <SummaryItem label="Follow-ups" value={reportSummary.followUps} />
            <SummaryItem label="Medic Dispatches" value={reportSummary.medicDispatches} />
            <SummaryItem label="New Cases" value={reportSummary.newCases} />
          </Card>
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-6 rounded-2xl text-base font-semibold shadow-lg hover:shadow-xl transition-all active:scale-97 disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Clock className="w-5 h-5 mr-2 animate-spin" />
              {t('submit')}ting...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              {t('submit')} Report
            </>
          )}
        </Button>

        {/* Saved Reports History */}
        <div>
          <h2 className="text-gray-900 font-semibold text-base mb-3">
            Saved Reports
          </h2>
          <div className="space-y-3">
            {savedReports.map((report) => (
              <Card
                key={report.id}
                className="p-4 rounded-2xl border-0 shadow-sm hover:shadow-md transition-all cursor-pointer active:scale-98"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-gray-900 font-medium">
                        {new Date(report.date).toLocaleDateString('en-IN', { 
                          day: 'numeric', 
                          month: 'short', 
                          year: 'numeric' 
                        })}
                      </p>
                      <p className="text-gray-500 text-sm">{report.patients} patients</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-0 capitalize">
                    {report.status}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryItem({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
      <span className="text-gray-700 text-sm">{label}</span>
      <span className="text-gray-900 font-bold text-lg">{value}</span>
    </div>
  );
}
