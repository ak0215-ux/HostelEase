import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from '../contexts/TranslationContext';
import { useUser } from '../contexts/UserContext';
import { Shield, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Checkbox } from '../components/ui/checkbox';

export function ConsentScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { role } = useUser();
  const [agreed, setAgreed] = useState(false);

  const handleContinue = () => {
    if (!agreed) return;
    
    // Navigate based on role
    switch (role) {
      case 'patient':
        navigate('/patient');
        break;
      case 'health_worker':
        navigate('/health-worker');
        break;
      case 'medic':
        navigate('/medic');
        break;
      default:
        navigate('/patient');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white p-4 flex flex-col">
      {/* Header */}
      <div className="flex items-center mb-6 pt-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/role')}
          className="mr-2 active:scale-95 transition-all"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-2xl font-bold text-teal-900">{t('consent_title')}</h1>
      </div>

      {/* Content */}
      <div className="flex-1 max-w-md mx-auto w-full">
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto mb-4 bg-teal-100 rounded-full flex items-center justify-center">
            <Shield className="w-12 h-12 text-teal-600" />
          </div>
        </div>

        <Card className="p-6 mb-6 shadow-lg">
          <p className="text-base text-gray-700 leading-relaxed mb-6">
            {t('consent_text')}
          </p>

          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0" />
              <p>Your health data is encrypted and secure</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0" />
              <p>Used only for medical recommendations</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0" />
              <p>No personal identification data collected</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0" />
              <p>AI recommendations are not final diagnoses</p>
            </div>
          </div>
        </Card>

        <div className="flex items-center gap-3 mb-6 p-4 bg-white rounded-lg border border-gray-200 hover:border-teal-300 transition-all">
          <Checkbox
            id="consent"
            checked={agreed}
            onCheckedChange={(checked) => setAgreed(checked as boolean)}
          />
          <label
            htmlFor="consent"
            className="text-base text-gray-900 cursor-pointer flex-1"
          >
            {t('i_agree')}
          </label>
        </div>

        <Button
          onClick={handleContinue}
          disabled={!agreed}
          className="w-full h-14 text-lg bg-teal-600 hover:bg-teal-700 disabled:opacity-50 active:scale-97 transition-all"
        >
          {t('continue')}
        </Button>
      </div>

      {/* Decorative Element */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-teal-100 to-transparent pointer-events-none opacity-50" />
    </div>
  );
}