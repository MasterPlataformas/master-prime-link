import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import Layout from './components/Layout';
import Home from './pages/Home';
import Formularios from './pages/Formularios';
import Submissions from './pages/Submissions';
import PortoPF from './pages/forms/PortoPF';
import PortoPJ from './pages/forms/PortoPJ';
import ItauPF from './pages/forms/ItauPF';
import ItauPJ from './pages/forms/ItauPJ';
import BradescoPF from './pages/forms/BradescoPF';
import BradescoPJ from './pages/forms/BradescoPJ';
import Faturamento from './pages/Faturamento';
import PortoAutomovel from './pages/faturamento/PortoAutomovel';
import PortoImovel from './pages/faturamento/PortoImovel';
import ItauAutomovel from './pages/faturamento/ItauAutomovel';
import ItauImovel from './pages/faturamento/ItauImovel';
import BradescoAutomovel from './pages/faturamento/BradescoAutomovel';
import BradescoImovel from './pages/faturamento/BradescoImovel';
import FaturamentoDB from './pages/FaturamentoDB';
import Transferencias from './pages/Transferencias';
import PortoTransferencia from './pages/faturamento/PortoTransferencia';
import PortoTransferenciaDB from './pages/PortoTransferenciaDB';
import CadastroManual from './pages/CadastroManual';

const PublicForms = () => (
  <Routes>
    <Route path="/form/porto-pf" element={<PortoPF />} />
    <Route path="/form/porto-pj" element={<PortoPJ />} />
    <Route path="/form/itau-pf" element={<ItauPF />} />
    <Route path="/form/itau-pj" element={<ItauPJ />} />
    <Route path="/form/bradesco-pf" element={<BradescoPF />} />
    <Route path="/form/bradesco-pj" element={<BradescoPJ />} />
    <Route path="/faturamento/porto-automovel" element={<PortoAutomovel />} />
    <Route path="/faturamento/porto-imovel" element={<PortoImovel />} />
    <Route path="/faturamento/itau-automovel" element={<ItauAutomovel />} />
    <Route path="/faturamento/itau-imovel" element={<ItauImovel />} />
    <Route path="/faturamento/bradesco-automovel" element={<BradescoAutomovel />} />
    <Route path="/faturamento/bradesco-imovel" element={<BradescoImovel />} />
    <Route path="/faturamento/porto-transferencia" element={<PortoTransferencia />} />
  </Routes>
);

const isPublicFormRoute = () => {
  const path = window.location.pathname;
  return path.startsWith('/form/') || path.startsWith('/faturamento/');
};

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isPublicFormRoute()) {
    return <PublicForms />;
  }

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/formularios" element={<Formularios />} />
        <Route path="/submissions" element={<Submissions />} />
        <Route path="/faturamento" element={<Faturamento />} />
        <Route path="/faturamento-db" element={<FaturamentoDB />} />
        <Route path="/transferencias" element={<Transferencias />} />
        <Route path="/porto-transferencia-db" element={<PortoTransferenciaDB />} />
        <Route path="/cadastro-manual" element={<CadastroManual />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App