import { createBrowserRouter } from 'react-router';
import { LanguageSelection } from './screens/LanguageSelection';
import { RoleSelection } from './screens/RoleSelection';
import { ConsentScreen } from './screens/ConsentScreen';
import { PatientDashboard } from './screens/PatientDashboard';
import { HealthWorkerDashboard } from './screens/HealthWorkerDashboard';
import { MedicDashboard } from './screens/MedicDashboard';
import { SymptomInput } from './screens/SymptomInput';
import { ImageUpload } from './screens/ImageUpload';
import { AIAnalysis } from './screens/AIAnalysis';
import { ResultsScreen } from './screens/ResultsScreen';
import { CareRecommendation } from './screens/CareRecommendation';
import { DispatchFlow } from './screens/DispatchFlow';
import { HistoryScreen } from './screens/HistoryScreen';
import { PatientRecords } from './screens/PatientRecords';
import { PatientDetailView } from './screens/PatientDetailView';
import { TeleconsultScreen } from './screens/TeleconsultScreen';
import { DailyReportScreen } from './screens/DailyReportScreen';
import { Login } from './screens/Login';
import { Register } from "./screens/Register";

export const router = createBrowserRouter([
  {
    path: '/',
    Component: LanguageSelection,
  },
  {
    path: '/role',
    Component: RoleSelection,
  },
  {
  path: '/login',
  Component: Login,
},
{
  path: "/register",
  Component: Register,
},
  {
    path: '/consent',
    Component: ConsentScreen,
  },
  {
    path: '/patient',
    Component: PatientDashboard,
  },
  {
    path: '/health-worker',
    Component: HealthWorkerDashboard,
  },
  {
    path: '/medic',
    Component: MedicDashboard,
  },
  {
    path: '/symptom-input',
    Component: SymptomInput,
  },
  {
    path: '/image-upload',
    Component: ImageUpload,
  },
  {
    path: '/analysis',
    Component: AIAnalysis,
  },
  {
    path: '/results',
    Component: ResultsScreen,
  },
  {
    path: '/care-recommendation',
    Component: CareRecommendation,
  },
  {
    path: '/dispatch',
    Component: DispatchFlow,
  },
  {
    path: '/history',
    Component: HistoryScreen,
  },
  {
    path: '/patient-records',
    Component: PatientRecords,
  },
  {
    path: '/patient/:id',
    Component: PatientDetailView,
  },
  {
    path: '/teleconsult/:id?',
    Component: TeleconsultScreen,
  },
  {
    path: '/daily-report',
    Component: DailyReportScreen,
  },
]);