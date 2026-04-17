import { RouterProvider } from 'react-router';
import { router } from './routes';
import { TranslationProvider } from './contexts/TranslationContext';
import { UserProvider } from './contexts/UserContext';
import { Toaster } from 'react-hot-toast';

export default function App() {
  return (
    <TranslationProvider>
      <UserProvider>
        <>
          <Toaster position="top-right" />
          <RouterProvider router={router} />
        </>
      </UserProvider>
    </TranslationProvider>
  );
}
