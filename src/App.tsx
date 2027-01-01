import { ThemeProvider } from './lib/theme';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import { useTranslation } from 'react-i18next';

function App() {
  const { t } = useTranslation();

  return (
    <ThemeProvider defaultTheme="light" storageKey="fiction-dev-theme">
      <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <a className="skip-link" href="#main">
          {t('nav.skip')}
        </a>
        <Navbar />
        <main id="main">
          <Home />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
