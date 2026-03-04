import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import DashboardLayout from "@/components/DashboardLayout";
import LoginPage from "@/pages/LoginPage";
import DashboardPage from "@/pages/DashboardPage";
import PetaPotensiPage from "@/pages/PetaPotensiPage";
import RegistrasiPage from "@/pages/RegistrasiPage";
import DaftarTanamPanenPage from "@/pages/DaftarTanamPanenPage";
import FaceVerificationPage from "@/pages/FaceVerificationPage";
import ScoringPage from "@/pages/ScoringPage";
import BlockchainPage from "@/pages/BlockchainPage";
import FraudDetectionPage from "@/pages/FraudDetectionPage";
import MonitoringPage from "@/pages/MonitoringPage";
import NotFound from "@/pages/NotFound";
import RecommendationPage from "@/pages/RecommendationPage";
import PengajuanKURPage from "@/pages/PengajuanKURPage";
import FarmerProfilePage from "@/pages/FarmerProfilePage";
import AjukanProposalPage from "@/pages/AjukanProposalPage";
import InvestorProposalsPage from "@/pages/InvestorProposalsPage";
import InvestorPortfolioPage from "@/pages/InvestorPortfolioPage";
import BankKelayakanPage from "@/pages/BankKelayakanPage";
import KementerianMonitoringPage from "@/pages/KementerianMonitoringPage";
import BankKURAnalysisPage from "@/pages/BankKURAnalysisPage";
import RiskPredictionPage from "@/pages/RiskPredictionPage";
import ProgramSubsidiPage from "@/pages/ProgramSubsidiPage";
import ProgramControlPage from "@/pages/ProgramControlPage";

const queryClient = new QueryClient();

function AppRoutes() {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return (
      <Routes>
        <Route path="*" element={<LoginPage />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/peta" element={<PetaPotensiPage />} />
        <Route path="/registrasi" element={<RegistrasiPage />} />
        <Route path="/tanam" element={<DaftarTanamPanenPage />} />
        <Route path="/panen" element={<DaftarTanamPanenPage />} />
        <Route path="/verifikasi-wajah" element={<FaceVerificationPage />} />
        <Route path="/pendanaan" element={<PengajuanKURPage />} />
        <Route path="/ajukan-proposal" element={<AjukanProposalPage />} />
        <Route path="/profile" element={<FarmerProfilePage />} />
        <Route path="/bank-kur-analysis" element={<BankKURAnalysisPage />} />
        <Route path="/bank-kelayakan" element={<BankKelayakanPage />} />
        <Route path="/rekomendasi" element={<RecommendationPage />} />
        <Route path="/scoring" element={<ScoringPage />} />
        <Route path="/blockchain" element={<BlockchainPage />} />
        <Route path="/fraud" element={<FraudDetectionPage />} />
        <Route path="/monitoring" element={<MonitoringPage />} />
        <Route path="/investor-proposals" element={<InvestorProposalsPage />} />
        <Route path="/investor-portfolio" element={<InvestorPortfolioPage />} />
        <Route path="/kementerian-monitoring" element={<KementerianMonitoringPage />} />
        <Route path="/risk" element={<RiskPredictionPage />} />
        <Route path="/program-control" element={<ProgramControlPage />} />
        <Route path="/program-subsidi" element={<ProgramSubsidiPage />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
