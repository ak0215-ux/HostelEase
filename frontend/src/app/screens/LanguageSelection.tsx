import { useNavigate } from 'react-router';
import { useTranslation } from '../contexts/TranslationContext';
import { Mic, Check, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export function LanguageSelection() {
  const navigate = useNavigate();
  const { language, setLanguage, t } = useTranslation();

  const languages = [
    { code: 'en' as const, name: 'English', nativeName: 'English' },
    { code: 'hi' as const, name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'ta' as const, name: 'Tamil', nativeName: 'தமிழ்' },
  ];

  const handleContinue = () => {
    navigate('/role');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 p-6 flex flex-col">
      {/* Header with Microphone Icon */}
      <div className="text-center pt-12 pb-8">
        <div className="w-20 h-20 mx-auto mb-6 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl">
          <Mic className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">{t('welcome')}</h1>
        <p className="text-white/90 text-base">{t('select_language')}</p>
      </div>

      {/* Language Options */}
      <div className="flex-1 max-w-md mx-auto w-full space-y-3 mt-4">
        {languages.map((lang) => (
          <Card
            key={lang.code}
            className={`p-5 cursor-pointer transition-all duration-200 rounded-2xl border-2 active:scale-98 ${
              language === lang.code
                ? 'border-white bg-white shadow-xl scale-[1.02]'
                : 'border-white/20 bg-white/10 backdrop-blur-sm hover:bg-white/20 hover:border-white/40'
            }`}
            onClick={() => setLanguage(lang.code)}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xl font-semibold ${language === lang.code ? 'text-gray-900' : 'text-white'}`}>
                  {lang.nativeName}
                </p>
                <p className={`text-sm ${language === lang.code ? 'text-gray-600' : 'text-white/70'}`}>
                  {lang.name}
                </p>
              </div>
              {language === lang.code && (
                <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
                  <Check className="w-5 h-5 text-white" strokeWidth={3} />
                </div>
              )}
            </div>
          </Card>
        ))}

        {/* More Languages Option */}
        <Card
          className="p-5 cursor-pointer transition-all duration-200 rounded-2xl border-2 border-dashed border-white/30 bg-transparent hover:bg-white/10 active:scale-98"
        >
          <div className="flex items-center justify-center">
            <p className="text-white font-medium">+ More languages</p>
          </div>
        </Card>
      </div>

      {/* Continue Button */}
      <div className="max-w-md mx-auto w-full pt-8 pb-6">
        <Button
          onClick={handleContinue}
          className="w-full h-14 text-lg bg-white text-teal-600 hover:bg-white/95 rounded-2xl shadow-xl font-semibold active:scale-97 transition-all"
        >
          <span>{t('continue')}</span>
          <ChevronRight className="w-5 h-5 ml-1" />
        </Button>
      </div>
    </div>
  );
}