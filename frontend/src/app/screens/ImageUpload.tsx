import { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from '../contexts/TranslationContext';
import { Camera, Upload, ArrowLeft, X, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Progress } from '../components/ui/progress';

export function ImageUpload() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
  if (!fileInputRef.current?.files?.[0]) return;

  const file = fileInputRef.current.files[0];

  const formData = new FormData();
  formData.append("image", file);
  formData.append("dataset_type", "skin"); // change dynamically if needed

  const token = localStorage.getItem("access_token");

  try {
    setIsUploading(true);

    const res = await fetch("http://127.0.0.1:8000/diagnose/image", {
      method: "POST",
      headers: token
        ? { Authorization: `Bearer ${token}` }
        : undefined,
      body: formData,
    });

    const data = await res.json();

    setIsUploading(false);
    setUploadComplete(true);

    setTimeout(() => {
      navigate("/analysis", { state: data });
    }, 800);

  } catch (err) {
    console.error("Upload failed:", err);
    setIsUploading(false);
  }
};

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Glassmorphism */}
      <div className="bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
        <div className="relative p-5">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(-1)}
              className="text-white hover:bg-white/20 rounded-full"
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <div>
              <h1 className="text-xl font-bold text-white">{t('take_picture')}</h1>
              <p className="text-white/80 text-sm">तस्वीर लें</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-6">
        {/* Image Preview Area */}
        <Card className="p-4 min-h-[400px] relative overflow-hidden">
          {selectedImage ? (
            <div className="relative h-full">
              <img
                src={selectedImage}
                alt="Selected"
                className="w-full h-full object-contain rounded-lg"
              />
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2 rounded-full"
                onClick={() => {
                  setSelectedImage(null);
                  setUploadComplete(false);
                  setUploadProgress(0);
                }}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6">
              {/* Guidance Overlay */}
              <div className="w-64 h-64 border-4 border-dashed border-blue-300 rounded-2xl flex items-center justify-center mb-4 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Camera className="w-16 h-16 text-blue-400" />
                </div>
                {/* Corner guides */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-500 rounded-tl-2xl" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-500 rounded-tr-2xl" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-500 rounded-bl-2xl" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-500 rounded-br-2xl" />
              </div>
              <p className="text-base text-gray-700 font-medium mb-2">{t('capture_guidance')}</p>
              <p className="text-sm text-gray-500">
                Position wound, skin condition, or X-ray in the frame
              </p>
            </div>
          )}
        </Card>

        {/* Upload Progress */}
        {isUploading && (
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <Upload className="w-5 h-5 text-blue-600 animate-bounce" />
              <p className="text-sm font-medium">{t('uploading')}</p>
            </div>
            <Progress value={uploadProgress} className="h-2" />
            <p className="text-sm text-gray-600 mt-2">{uploadProgress}%</p>
          </Card>
        )}

        {/* Upload Complete */}
        {uploadComplete && (
          <Card className="p-4 bg-green-50 border-green-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="w-6 h-6 text-white" />
              </div>
              <p className="text-base font-medium text-green-900">{t('upload_success')}</p>
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={handleCameraClick}
            disabled={isUploading}
            className="h-14 bg-blue-600 hover:bg-blue-700"
          >
            <Camera className="w-5 h-5 mr-2" />
            {t('take_picture')}
          </Button>
          <Button
            onClick={handleCameraClick}
            variant="outline"
            disabled={isUploading}
            className="h-14"
          >
            <Upload className="w-5 h-5 mr-2" />
            {t('upload_image')}
          </Button>
        </div>

        {selectedImage && !uploadComplete && (
          <Button
            onClick={handleUpload}
            disabled={isUploading}
            className="w-full h-14 text-lg bg-teal-600 hover:bg-teal-700"
          >
            {isUploading ? t('uploading') : t('submit')}
          </Button>
        )}

        {/* Tips */}
        <Card className="p-4 bg-amber-50 border-amber-200">
          <p className="text-sm font-medium text-amber-900 mb-2">📸 Tips for best results:</p>
          <ul className="text-sm text-amber-800 space-y-1">
            <li>• Use good lighting</li>
            <li>• Hold camera steady</li>
            <li>• Capture affected area clearly</li>
            <li>• Avoid blur or shadows</li>
          </ul>
        </Card>

        {/* Illustration */}
        <div className="pt-4 pb-8">
          <div className="max-w-sm mx-auto text-center">
            <div className="w-40 h-40 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
              <div className="text-6xl">📷</div>
            </div>
            <p className="text-sm text-gray-600">
              Clear images help AI provide better recommendations
            </p>
          </div>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleImageSelect}
        className="hidden"
      />
    </div>
  );
}