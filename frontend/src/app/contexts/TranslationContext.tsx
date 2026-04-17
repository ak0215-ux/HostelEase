import * as React from 'react';

type Language = 'en' | 'hi' | 'ta';

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isTranslating: boolean;
}

const TranslationContext = React.createContext<TranslationContextType | undefined>(undefined);

// Translation dictionary with English, Hindi, and Tamil
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Onboarding
    'select_language': 'Select Language',
    'english': 'English',
    'hindi': 'हिंदी (Hindi)',
    'tamil': 'தமிழ் (Tamil)',
    'continue': 'Continue',
    'select_role': 'Select Your Role',
    'patient': 'Patient / Caregiver',
    'health_worker': 'Health Worker (ASHA / CHW)',
    'medic': 'Medic Team',
    'consent_title': 'Privacy & Consent',
    'consent_text': 'AI4Health collects health information to provide care recommendations. Your data is encrypted and used only for medical purposes. This is not for collecting personal identification data.',
    'i_agree': 'I Agree',
    
    // Dashboard
    'welcome': 'Welcome to AI4Health',
    'speak_problem': 'Speak your problem',
    'take_photo': 'Take a photo',
    'upload_report': 'Upload report',
    'find_care': 'Find nearby care',
    'new_visit': 'New Visit',
    'start_consult': 'Start Consult',
    'request_medic': 'Request Medic',
    'daily_reports': 'Daily Reports',
    'call_consult': 'Call Consult',
    'view_history': 'View Complete History',
    'call_medic': 'Call Medic',
    'message': 'Message',
    'start_teleconsult': 'Start New Teleconsultation',
    'view_details': 'View Details',
    'follow_up': 'Follow-up',
    'monthly_reports': 'Generate Monthly Reports',
    'navigate': 'Navigate',
    'call_patient': 'Call Patient',
    
    // Health Worker Dashboard
    'hw_welcome': 'Health Worker Dashboard',
    'patient_records': 'Patient Records',
    'medic_transit': 'Medic Transit',
    'teleconsult_history': 'Teleconsultation History',
    'dashboard': 'Dashboard',
    'patients': 'Patients',
    'transit': 'Transit',
    'consult': 'Consult',
    'quick_actions': 'Quick Actions',
    'active_patients': 'Active Patients',
    'followups_today': 'Follow-ups Today',
    'consults_today': 'Consults Today',
    'active_dispatch': 'Active Dispatch',
    
    // Symptom Input
    'describe_symptoms': 'Describe your symptoms',
    'voice_input': 'Tap to speak',
    'text_input': 'Or type here...',
    'example_1': 'Example: "bukhar aur khansi 3 din se"',
    'example_2': 'Example: "kaal se chest pain"',
    'analyzing': 'Analyzing...',
    'submit': 'Submit',
    
    // Image Upload
    'take_picture': 'Take Picture',
    'upload_image': 'Upload Image',
    'capture_guidance': 'Position the affected area in the frame',
    'uploading': 'Uploading...',
    'upload_success': 'Upload successful',
    
    // AI Analysis
    'analyzing_title': 'Checking symptoms and image',
    'please_wait': 'Please wait...',
    'processing': 'Processing your information',
    
    // Results
    'results_title': 'Analysis Results',
    'risk_level': 'Risk Level',
    'low_risk': 'Low Risk',
    'medium_risk': 'Medium Risk',
    'high_risk': 'High Risk',
    'possible_conditions': 'Possible Conditions',
    'disclaimer': 'This is not a final diagnosis. Please consult a medical professional.',
    'recommendations': 'Recommendations',
    
    // Care Recommendation
    'visit_facility': 'Visit Healthcare Facility',
    'request_medic_team': 'Request Medic Team',
    'distance': 'Distance',
    'eta': 'Estimated Time',
    'why_recommended': 'Why this option',
    'reason_low': 'Symptoms can be managed at nearby clinic',
    'reason_high': 'Immediate medical attention needed',
    
    // Dispatch
    'medic_status': 'Medic Team Status',
    'request_sent': 'Request Sent',
    'medic_assigned': 'Medic Assigned',
    'en_route': 'En Route',
    'arrived': 'Arrived',
    'offline_instructions': 'If medic doesn\'t arrive, go to nearest facility',
    
    // Medic View
    'patient_summary': 'Patient Summary',
    'ppe_checklist': 'PPE Checklist',
    'ppe': 'PPE',
    'consent_form': 'Consent',
    'emergency_meds': 'Emergency Meds',
    'connect_doctor': 'Connect to Doctor',
    'arrival_checklist': 'Arrival Checklist',
    
    // History
    'history_title': 'Medical History',
    'past_cases': 'Past Cases',
    'share': 'Share',
    'export': 'Export',
    'no_history': 'No medical history yet',
    
    // Patient Records
    'upload_documents': 'Upload Medical Documents',
    'prescription': 'Prescription',
    'blood_report': 'Blood Report',
    'xray': 'X-Ray',
    'other': 'Other Document',
    'document_name': 'Document Name',
    'upload': 'Upload',
    'recent_documents': 'Recent Documents',
    
    // Common
    'back': 'Back',
    'close': 'Close',
    'save': 'Save',
    'cancel': 'Cancel',
    'loading': 'Loading...',
    'error': 'Error',
    'success': 'Success',
    'offline': 'Offline - Will sync when connected',
    'sync': 'Syncing...',
    'synced': 'Synced',
  },
  hi: {
    // Onboarding
    'select_language': 'भाषा चुनें',
    'english': 'English (अंग्रेज़ी)',
    'hindi': 'हिंदी',
    'tamil': 'தமிழ் (तमिल)',
    'continue': 'जारी रखें',
    'select_role': 'अपनी भूमिका चुनें',
    'patient': 'रोगी / देखभालकर्ता',
    'health_worker': 'स्वास्थ्य कार्यकर्ता (आशा / CHW)',
    'medic': 'चिकित्सा टीम',
    'consent_title': 'गोपनीयता और सहमति',
    'consent_text': 'AI4Health देखभाल सिफारिशें प्रदान करने के लिए स्वास्थ्य जानकारी एकत्र करता है। आपका डेटा एन्क्रिप्ट किया गया है और केवल चिकित्सा उद्देश्यों के लिए उपयोग किया जाता है। यह व्यक्तिगत पहचान डेटा एकत्र करने के लिए नहीं है।',
    'i_agree': 'मैं सहमत हूं',
    
    // Dashboard
    'welcome': 'AI4Health में आपका स्वागत है',
    'speak_problem': 'अपनी समस्या बताएं',
    'take_photo': 'फोटो लें',
    'upload_report': 'रिपोर्ट अपलोड करें',
    'find_care': 'नजदीकी देखभाल खोजें',
    'new_visit': 'नई विजिट',
    'start_consult': 'परामर्श शुरू करें',
    'request_medic': 'चिकित्सक का अनुरोध करें',
    'daily_reports': 'दैनिक रिपोर्ट',
    'call_consult': 'कॉल परामर्श',
    'view_history': 'पूर्ण इतिहास देखें',
    'call_medic': 'चिकित्सक को कॉल करें',
    'message': 'संदेश',
    'start_teleconsult': 'नया टेलीकंसल्टेशन शुरू करें',
    'view_details': 'विवरण देखें',
    'follow_up': 'फॉलो-अप',
    'monthly_reports': 'मासिक रिपोर्ट बनाएं',
    'navigate': 'नेविगेट करें',
    'call_patient': 'रोगी को कॉल करें',
    
    // Health Worker Dashboard
    'hw_welcome': 'स्वास्थ्य कार्यकर्ता डैशबोर्ड',
    'patient_records': 'रोगी रिकॉर्ड',
    'medic_transit': 'चिकित्सक यात्रा',
    'teleconsult_history': 'टेलीकंसल��टेशन इतिहास',
    'dashboard': 'डैशबोर्ड',
    'patients': 'रोगी',
    'transit': 'यात्रा',
    'consult': 'परामर्श',
    'quick_actions': 'त्वरित कार्यवाही',
    'active_patients': 'सक्रिय रोगी',
    'followups_today': 'आज के फॉलो-अप',
    'consults_today': 'आज के परामर्श',
    'active_dispatch': 'सक्रिय अनुरोध',
    
    // Symptom Input
    'describe_symptoms': 'अपने लक्षण बताएं',
    'voice_input': 'बोलने के लिए टैप करें',
    'text_input': 'या यहां टाइप करें...',
    'example_1': 'उदाहरण: "बुखार और खांसी 3 दिन से"',
    'example_2': 'उदाहरण: "कल से छाती में दर्द"',
    'analyzing': 'विश्लेषण कर रहे हैं...',
    'submit': 'जमा करें',
    
    // Image Upload
    'take_picture': 'तस्वीर लें',
    'upload_image': 'छवि अपलोड करें',
    'capture_guidance': 'प्रभावित क्षेत्र को फ्रेम में रखें',
    'uploading': 'अपलोड हो रहा है...',
    'upload_success': 'अपलोड सफल',
    
    // AI Analysis
    'analyzing_title': 'लक्षण और छवि की जांच कर रहे हैं',
    'please_wait': 'कृपया प्रतीक्षा करें...',
    'processing': 'आपकी जानकारी संसाधित की जा रही है',
    
    // Results
    'results_title': 'विश्लेषण परिणाम',
    'risk_level': 'जोखिम स्तर',
    'low_risk': 'कम जोखिम',
    'medium_risk': 'मध्यम जोखिम',
    'high_risk': 'उच्च जोखिम',
    'possible_conditions': 'संभावित स्थितियां',
    'disclaimer': 'यह अंतिम निदान नहीं है। कृपया एक चिकित्सा पेशेवर से परामर्श लें।',
    'recommendations': 'सिफारिशें',
    
    // Care Recommendation
    'visit_facility': 'स्वास्थ्य सुविधा पर जाएं',
    'request_medic_team': 'चिकित्सक टीम का अनुरोध करें',
    'distance': 'दूरी',
    'eta': 'अनुमानित समय',
    'why_recommended': 'यह विकल्प क्यों',
    'reason_low': 'लक्षणों को नजदीकी क्लिनिक में प्रबंधित किया जा सकता है',
    'reason_high': 'तत्काल चिकित्सा ध्यान की आवश्यकता है',
    
    // Dispatch
    'medic_status': 'चिकित्सक टीम की स्थिति',
    'request_sent': 'अनुरोध भेजा गया',
    'medic_assigned': 'चिकित्सक नियुक्त',
    'en_route': 'रास्ते में',
    'arrived': 'पहुंच गए',
    'offline_instructions': 'यदि चिकित्सक नहीं आता है, तो निकटतम सुविधा पर जाएं',
    
    // Medic View
    'patient_summary': 'रोगी सारांश',
    'ppe_checklist': 'PPE चेकलिस्ट',
    'ppe': 'PPE',
    'consent_form': 'सहमति',
    'emergency_meds': 'आपातकालीन दवाएं',
    'connect_doctor': 'डॉक्टर से जुड़ें',
    'arrival_checklist': 'आगमन चेकलिस्ट',
    
    // History
    'history_title': 'चिकित्सा इतिहास',
    'past_cases': 'पिछले मामले',
    'share': 'शेयर करें',
    'export': 'निर्यात करें',
    'no_history': 'अभी तक कोई चिकित्सा इतिहास नहीं',
    
    // Patient Records
    'upload_documents': 'चिकित्सा दस्तावेज़ अपलड करें',
    'prescription': 'नुस्खा',
    'blood_report': 'रक्त रिपोर्ट',
    'xray': 'एक्स-रे',
    'other': 'अन्य दस्तावेज़',
    'document_name': 'दस्तावेज़ का नाम',
    'upload': 'अपलोड करें',
    'recent_documents': 'हाल के दस्तावेज़',
    
    // Common
    'back': 'वापस',
    'close': 'बंद करें',
    'save': 'सहेजें',
    'cancel': 'रद्द करें',
    'loading': 'लोड हो रहा है...',
    'error': 'त्रुटि',
    'success': 'सफलता',
    'offline': 'ऑफ़लाइन - कनेक्ट होने पर सिंक होगा',
    'sync': 'सिंक हो रहा है...',
    'synced': 'सिंक किया गया',
  },
  ta: {
    // Onboarding
    'select_language': 'மொழியைத் தேர்ந்தெடுக்கவும்',
    'english': 'English (ஆங்கிலம்)',
    'hindi': 'हिंदी (இந்தி)',
    'tamil': 'தமிழ்',
    'continue': 'தொடரவும்',
    'select_role': 'உங்கள் பங்கைத் தேர்ந்தெடுக்கவும்',
    'patient': 'நோயாளி / பராமரிப்பாளர்',
    'health_worker': 'சுகாதார ஊழியர் (ASHA / CHW)',
    'medic': 'மருத்துவக் குழு',
    'consent_title': 'தனியுரிமை மற்றும் ஒப்புதல்',
    'consent_text': 'AI4Health பராமரிப்பு பரிந்துரைகளை வழங்க சுகாதார தகவல்களை சேகரிக்கிறது. உங்கள் தரவு குறியாக்கம் செய்யப்பட்டு மருத்துவ நோக்கங்களுக்காக மட்டுமே பயன்படுத்தப்படுகிறது. இது தனிப்பட்ட அடையாள தரவை சேகரிக்க அல்ல.',
    'i_agree': 'நான் ஒப்புக்கொள்கிறேன்',
    
    // Dashboard
    'welcome': 'AI4Health க்கு வரவேற்கிறோம்',
    'speak_problem': 'உங்கள் பிரச்சனையைச் சொல்லுங்கள்',
    'take_photo': 'புகைப்படம் எடுக்கவும்',
    'upload_report': 'அறிக்கையைப் பதிவேற்றவும்',
    'find_care': 'அருகிலுள்ள பராமரிப்பைக் கண்டறியவும்',
    'new_visit': 'புதிய வருகை',
    'start_consult': 'ஆலோசனையைத் தொடங்கவும்',
    'request_medic': 'மருத்துவரைக் கோரவும்',
    'daily_reports': 'தினசரி அறிக்கைகள்',
    'call_consult': 'அழைப்பு ஆலோசனை',
    'view_history': 'முழு வரலாற்றைக் காண்க',
    'call_medic': 'மருத்துவரை அழைக்கவும்',
    'message': 'செய்தி',
    'start_teleconsult': 'புதிய டெலிகன்சல்டேஷனைத் தொடங்கவும்',
    'view_details': 'விவரங்களைக் காண்க',
    'follow_up': 'பின்தொடர்தல்',
    'monthly_reports': 'மாதாந்திர அறிக்கைகளை உருவாக்கவும்',
    'navigate': 'வழிசெலுத்தவும்',
    'call_patient': 'நோயாளியை அழைக்கவும்',
    
    // Health Worker Dashboard
    'hw_welcome': 'சுகாதார ஊழியர் டாஷ்போர்டு',
    'patient_records': 'நோயாளி பதிவுகள்',
    'medic_transit': 'மருத்துவ போக்குவரத்து',
    'teleconsult_history': 'டெலிகன்சல்டேஷன் வரலாறு',
    'dashboard': 'டாஷ்போர்டு',
    'patients': 'நோயாளிகள்',
    'transit': 'போக்கு',
    'consult': 'ஆலோசனை',
    'quick_actions': 'விரூட்ட செயல்கள்',
    'active_patients': 'செயல்படும் நோயாளிகள்',
    'followups_today': 'இன்று பின்தொடர்தல்கள்',
    'consults_today': 'இன்று ஆலோசனைகள்',
    'active_dispatch': 'செயல்படும் அனுப்பு',
    
    // Symptom Input
    'describe_symptoms': 'உங்கள் அறிகுறிகளை விவரிக்கவும்',
    'voice_input': 'பேச தட்டவும்',
    'text_input': 'அல்லது இங்கே தட்டச்சு செய்யவும்...',
    'example_1': 'உதாரணம்: "காய்ச்சல் மற்றும் இருமல் 3 நாட்களாக"',
    'example_2': 'உதாரணம்: "நேற்று முதல் மார்பு வலி"',
    'analyzing': 'பகுப்பாய்வு செய்கிறது...',
    'submit': 'சமர்ப்பிக்கவும்',
    
    // Image Upload
    'take_picture': 'படம் எடுக்கவும்',
    'upload_image': 'படத்தைப் பதிவேற்றவும்',
    'capture_guidance': 'பாதிக்கப்பட்ட பகுதியை சட்டத்தில் வைக்கவும்',
    'uploading': 'பதிவேற்றுகிறது...',
    'upload_success': 'பதிவேற்றம் வெற்றிகரமாக',
    
    // AI Analysis
    'analyzing_title': 'அறிகுறிகள் மற்றும் படத்தைச் சரிபார்க்கிறது',
    'please_wait': 'தயவுசெய்து காத்திருக்கவும்...',
    'processing': 'உங்கள் தகவலைச் செயலாக்குகிறது',
    
    // Results
    'results_title': 'பகுப்பாய்வு முடிவுகள்',
    'risk_level': 'ஆபத்து நிலை',
    'low_risk': 'குறைந்த ஆபத்து',
    'medium_risk': 'நடுத்தர ஆபத்து',
    'high_risk': 'அதிக ஆபத்து',
    'possible_conditions': 'சாத்தியமான நிலைமைகள்',
    'disclaimer': 'இது இறுதி நோய் கண்டறிதல் அல்ல. தயவுசெய்து மருத்துவ நிபுணரை அணுகவும்.',
    'recommendations': 'பரிந்துரைகள்',
    
    // Care Recommendation
    'visit_facility': 'சுகாதார வசதியை பார்வையிடவும்',
    'request_medic_team': 'மருத்துவக் குழுவைக் கோரவும்',
    'distance': 'தூரம்',
    'eta': 'மதிப்பிடப்பட்ட நேரம்',
    'why_recommended': 'இந்த விருப்பம் ஏன்',
    'reason_low': 'அறிகுறிகளை அருகிலுள்ள மருத்துவமனையில் நிர்வகிக்க முடியும்',
    'reason_high': 'உடனடி மருத்துவ கவனம் தேவை',
    
    // Dispatch
    'medic_status': 'மருத்துவக் குழு நிலை',
    'request_sent': 'கோரிக்கை அனுப்பப்பட்டது',
    'medic_assigned': 'மருத்துவர் நியமிக்கப்பட்டார்',
    'en_route': 'வழியில்',
    'arrived': 'வந்துவிட்டார்',
    'offline_instructions': 'மருத்துவர் வரவில்லை என்றால், அருகிலுள்ள வசதிக்குச் செல்லவும்',
    
    // Medic View
    'patient_summary': 'நோயாளி சுருக்கம்',
    'ppe_checklist': 'PPE சரிபார்ப்பு பட்டியல்',
    'ppe': 'PPE',
    'consent_form': 'ஒப்புதல்',
    'emergency_meds': 'அவசர மருந்துகள்',
    'connect_doctor': 'மருத்துவரை இணைக்கவும்',
    'arrival_checklist': 'வருகை சரிபார்ப்பு பட்டியல்',
    
    // History
    'history_title': 'மருத்துவ வரலாறு',
    'past_cases': 'கடந்த வழக்குகள்',
    'share': 'பகிரவும்',
    'export': 'ஏற்றுமதி',
    'no_history': 'இன்னும் மருத்துவ வரலாறு இல்லை',
    
    // Patient Records
    'upload_documents': 'மருத்துவ ஆவணங்களைப் பதிவேற்றவும்',
    'prescription': 'மருந்துச்சீட்டு',
    'blood_report': 'இரத்த அறிக்கை',
    'xray': 'எக்ஸ்-ரே',
    'other': 'பிற ஆவணம்',
    'document_name': 'ஆவண பெயர்',
    'upload': 'பதிவேற்றவும்',
    'recent_documents': 'சமீபத்திய ஆவணங்கள்',
    
    // Common
    'back': 'மீண்டும்',
    'close': 'மூடு',
    'save': 'சேமி',
    'cancel': 'ரத்து செய்',
    'loading': 'ஏற்றுகிறது...',
    'error': 'பிழை',
    'success': 'வெற்றி',
    'offline': 'ஆஃப்லைன் - இணைக்கப்படும்போது ஒத்திசைக்கும்',
    'sync': 'ஒத்திசைக்கிறது...',
    'synced': 'ஒத்திசைக்கப்பட்டது',
  },
};

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = React.useState<Language>('en');
  const [isTranslating] = React.useState(false);

  const t = React.useCallback((key: string): string => {
    return translations[language][key] || key;
  }, [language]);

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t, isTranslating }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => {
  const context = React.useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within TranslationProvider');
  }
  return context;
};