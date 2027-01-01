import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import AppRoutes from './routes/AppRoutes';
import LaunchScreen from './components/common/LaunchScreen';
import ToastContainer from './components/common/ToastContainer';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <LaunchScreen />
        <AppRoutes />
        <ToastContainer />
      </AppProvider>
    </BrowserRouter>
  );
}
