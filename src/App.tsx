import { useRouter } from './hooks/useRouter';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import CriminalDefense from './pages/CriminalDefense';
import FamilyLaw from './pages/FamilyLaw';
import BusinessLaw from './pages/BusinessLaw';
import Contact from './pages/Contact';

export default function App() {
  const { currentPage, navigate } = useRouter();

  const renderPage = () => {
    switch (currentPage) {
      case 'criminal':
        return <CriminalDefense navigate={navigate} />;
      case 'family':
        return <FamilyLaw navigate={navigate} />;
      case 'business':
        return <BusinessLaw navigate={navigate} />;
      case 'contact':
        return <Contact navigate={navigate} />;
      default:
        return <Home navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-DEFAULT text-white font-sans">
      <Header currentPage={currentPage} navigate={navigate} />
      {renderPage()}
      <Footer navigate={navigate} />
    </div>
  );
}
