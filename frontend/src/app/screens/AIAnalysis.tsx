import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from '../contexts/TranslationContext';
import { Loader2, Brain, Activity, Search } from 'lucide-react';
import { Card } from '../components/ui/card';

interface AIAnalysisProps {
  textInput?: string;
  audioFile?: File;
  imageFile?: File;
  datasetType?: string;
  age?: number;
  comorbidities?: string;
}

export function AIAnalysis({
  textInput,
  audioFile,
  imageFile,
  datasetType = "skin",
  age,
  comorbidities
}: AIAnalysisProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    async function fetchDiagnosis() {
      try {
        const formData = new FormData();
        formData.append("text", textInput || "");
        if (audioFile) formData.append("audio", audioFile);
        if (imageFile) formData.append("image", imageFile);
        formData.append("dataset_type", datasetType);
        if (age) formData.append("age", age.toString());
        if (comorbidities) formData.append("comorbidities", comorbidities);

        const response = await fetch("https://your-backend-domain.com/diagnose/", {
          method: "POST",
          body: formData,
        });

        const data = await response.json();

        // Navigate to results page with backend data
        navigate("/results", { state: { analysis: data } });
      } catch (error) {
        console.error("Diagnosis API error:", error);
        navigate("/results", { state: { error: "Could not fetch diagnosis" } });
      }
    }

    fetchDiagnosis();
  }, [textInput, audioFile, imageFile, datasetType, age, comorbidities, navigate]);

  const analysisSteps = [
    { icon: Search, label: 'Processing input', delay: 0 },
    { icon: Brain, label: 'AI analyzing symptoms', delay: 800 },
    { icon: Activity, label: 'Checking patterns', delay: 1600 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        {/* Main Animation */}
        <div className="text-center">
          <div className="relative w-40 h-40 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-purple-200 animate-ping" />
            <div className="absolute inset-4 rounded-full border-4 border-purple-300 animate-pulse" />
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <Loader2 className="w-16 h-16 text-white animate-spin" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('analyzing_title')}</h1>
          <p className="text-base text-gray-600">{t('please_wait')}</p>
        </div>

        {/* Analysis Steps */}
        <div className="space-y-4">
          {analysisSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card
                key={index}
                className="p-4 animate-fade-in"
                style={{ animationDelay: `${step.delay}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <Icon className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{step.label}</p>
                  </div>
                  <Loader2 className="w-5 h-5 text-purple-600 animate-spin" />
                </div>
              </Card>
            );
          })}
        </div>

        {/* Abstract Medical Visualization */}
        <div className="relative h-32 overflow-hidden rounded-2xl bg-gradient-to-r from-purple-100 to-blue-100 p-6">
          <div className="absolute inset-0 flex items-center justify-center gap-4">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"
                style={{ animationDelay: `${i * 200}ms` }}
              />
            ))}
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-4xl opacity-30">🧠</div>
          </div>
        </div>

        {/* Progress Message */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <p className="text-sm text-blue-900 text-center">
            {t('processing')}... AI is comparing with medical databases
          </p>
        </Card>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; opacity: 0; }
      `}</style>
    </div>
  );
}