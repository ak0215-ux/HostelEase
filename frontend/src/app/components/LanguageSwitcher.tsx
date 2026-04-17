import * as React from 'react';
import { Globe } from 'lucide-react';
import { useTranslation } from '../contexts/TranslationContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useTranslation();
  const [open, setOpen] = React.useState(false);

  const languages = [
    { code: 'en' as const, label: 'English', nativeLabel: 'English' },
    { code: 'hi' as const, label: 'Hindi', nativeLabel: 'हिंदी' },
    { code: 'ta' as const, label: 'Tamil', nativeLabel: 'தமிழ்' }
  ];

  const currentLanguage = languages.find(lang => lang.code === language);
  const displayText = language === 'en' ? 'EN' : language === 'hi' ? 'हिं' : 'த';

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-9 px-3 gap-2 text-white hover:bg-white/20 rounded-full transition-all active:scale-95"
        >
          <Globe className="w-4 h-4" />
          <span className="text-sm font-medium">{displayText}</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="rounded-t-3xl">
        <SheetHeader>
          <SheetTitle className="text-center text-lg">{t('select_language')}</SheetTitle>
        </SheetHeader>
        <div className="py-6 space-y-3">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setLanguage(lang.code);
                setOpen(false);
              }}
              className={`w-full p-4 rounded-2xl text-left transition-all duration-150 active:scale-97 ${
                language === lang.code
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-white border-2 border-gray-200 hover:border-purple-300 hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className={`font-semibold ${language === lang.code ? 'text-white' : 'text-gray-900'}`}>
                    {lang.nativeLabel}
                  </p>
                  <p className={`text-sm ${language === lang.code ? 'text-white/90' : 'text-gray-500'}`}>
                    {lang.label}
                  </p>
                </div>
                {language === lang.code && (
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
