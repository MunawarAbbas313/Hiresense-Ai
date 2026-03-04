import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import ScrollToTop from './components/ScrollToTop';

// Pages - Public
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import About from './pages/About';
import Contact from './pages/Contact';

// Pages - Product
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import Analytics from './pages/Analytics';
import AIScoring from './pages/AIScoring';

// Pages - Solutions
import ForCandidates from './pages/ForCandidates';
import ForRecruiters from './pages/ForRecruiters';
import ForEnterprise from './pages/ForEnterprise';

// Pages - Resources
import Blog from './pages/Blog';
import HelpCenter from './pages/HelpCenter';
import Docs from './pages/Docs';

// Pages - Protected
import CandidateDashboard from './pages/CandidateDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import ResumeUpload from './pages/ResumeUpload';
import ProjectDetails from './pages/ProjectDetails';
import AdminDashboard from './pages/AdminDashboard';

// Dashboard Internal Pages
import MyResumes from './pages/dashboard/MyResumes';
import CandidateAnalytics from './pages/dashboard/CandidateAnalytics';
import CandidateAIScoring from './pages/dashboard/CandidateAIScoring';
import CandidateHelp from './pages/dashboard/CandidateHelp';
import Settings from './pages/dashboard/Settings';

// Recruiter Pages
import RecruiterProjects from './pages/recruiter/RecruiterProjects';
import RecruiterAnalytics from './pages/recruiter/RecruiterAnalytics';
import RecruiterHelp from './pages/recruiter/RecruiterHelp';
import RecruiterSettings from './pages/recruiter/RecruiterSettings';

/* ── Wrapper that applies Navbar + Footer + Chatbot ── */
function PublicLayout({ children, showChatbot = true }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      {showChatbot && <Chatbot />}
    </>
  );
}

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* ── Marketing / Public ── */}
      <Route path="/" element={<PublicLayout><LandingPage /></PublicLayout>} />
      <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
      <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />

      {/* ── Product pages ── */}
      <Route path="/features/resume-optimizer" element={<PublicLayout><ResumeAnalyzer /></PublicLayout>} />
      <Route path="/features/analytics" element={<PublicLayout><Analytics /></PublicLayout>} />
      <Route path="/features/ai-scoring" element={<PublicLayout><AIScoring /></PublicLayout>} />

      {/* ── Solution pages ── */}
      <Route path="/solutions/candidates" element={<PublicLayout><ForCandidates /></PublicLayout>} />
      <Route path="/solutions/recruiters" element={<PublicLayout><ForRecruiters /></PublicLayout>} />
      <Route path="/solutions/enterprise" element={<PublicLayout><ForEnterprise /></PublicLayout>} />

      {/* ── Resource pages ── */}
      <Route path="/blog" element={<PublicLayout><Blog /></PublicLayout>} />
      <Route path="/help" element={<PublicLayout><HelpCenter /></PublicLayout>} />
      <Route path="/docs" element={<PublicLayout><Docs /></PublicLayout>} />

      {/* ── Auth ── */}
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : (
          <PublicLayout showChatbot={false}><Login /></PublicLayout>
        )}
      />
      <Route
        path="/signup"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : (
          <PublicLayout showChatbot={false}><Signup /></PublicLayout>
        )}
      />

      {/* ── Candidate Protected ── */}
      <Route path="/dashboard" element={<ProtectedRoute roles={['candidate']}><CandidateDashboard /></ProtectedRoute>} />
      <Route path="/resume/upload" element={<ProtectedRoute roles={['candidate']}><ResumeUpload /></ProtectedRoute>} />
      <Route path="/my-resumes" element={<ProtectedRoute roles={['candidate']}><MyResumes /></ProtectedRoute>} />
      <Route path="/candidate/analytics" element={<ProtectedRoute roles={['candidate']}><CandidateAnalytics /></ProtectedRoute>} />
      <Route path="/candidate/ai-scoring" element={<ProtectedRoute roles={['candidate']}><CandidateAIScoring /></ProtectedRoute>} />
      <Route path="/candidate/help" element={<ProtectedRoute roles={['candidate']}><CandidateHelp /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

      {/* ── Recruiter Protected ── */}
      <Route path="/recruiter/dashboard" element={<ProtectedRoute roles={['recruiter', 'admin']}><RecruiterDashboard /></ProtectedRoute>} />
      <Route path="/recruiter/projects" element={<ProtectedRoute roles={['recruiter', 'admin']}><RecruiterProjects /></ProtectedRoute>} />
      <Route path="/recruiter/project/:id" element={<ProtectedRoute roles={['recruiter', 'admin']}><ProjectDetails /></ProtectedRoute>} />
      <Route path="/recruiter/analytics" element={<ProtectedRoute roles={['recruiter', 'admin']}><RecruiterAnalytics /></ProtectedRoute>} />
      <Route path="/recruiter/help" element={<ProtectedRoute roles={['recruiter', 'admin']}><RecruiterHelp /></ProtectedRoute>} />
      <Route path="/recruiter/settings" element={<ProtectedRoute roles={['recruiter', 'admin']}><RecruiterSettings /></ProtectedRoute>} />

      {/* ── Admin Protected ── */}
      <Route path="/admin/dashboard" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />

      {/* ── Fallback ── */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}
