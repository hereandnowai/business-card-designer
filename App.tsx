import React, { useState, useCallback } from 'react';
import { CardDetails, ColorScheme, Layout, Font, DesignSuggestion } from './types';
import ControlPanel from './components/ControlPanel';
import CardPreview from './components/CardPreview';
import { generateLogo, getDesignSuggestion } from './services/geminiService';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [details, setDetails] = useState<CardDetails>({
    name: 'Jane Doe',
    title: 'Senior Frontend Engineer',
    company: 'Gemini Solutions',
    phone: '123-456-7890',
    email: 'jane.doe@gemini.dev',
    website: 'gemini.dev',
    address: '123 Innovation Drive, Tech City',
  });
  const [logo, setLogo] = useState<string>('');
  const [layout, setLayout] = useState<Layout>(Layout.Left);
  const [font, setFont] = useState<Font>(Font.Sans);
  const [colorScheme, setColorScheme] = useState<ColorScheme>({
    bg: '#ffffff',
    text: '#004040',
    accent: '#FFDF00',
  });

  const [isLoadingLogo, setIsLoadingLogo] = useState<boolean>(false);
  const [isLoadingSuggestion, setIsLoadingSuggestion] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleDetailsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleGenerateLogo = useCallback(async () => {
    if (!details.company) {
      setError('Please enter a company name to generate a logo.');
      return;
    }
    setIsLoadingLogo(true);
    setError(null);
    try {
      const generatedLogo = await generateLogo(details.company);
      setLogo(generatedLogo);
    } catch (err) {
      setError('Failed to generate logo. Please try again.');
      console.error(err);
    } finally {
      setIsLoadingLogo(false);
    }
  }, [details.company]);

  const handleGetSuggestion = useCallback(async () => {
    setIsLoadingSuggestion(true);
    setError(null);
    try {
      const suggestion: DesignSuggestion = await getDesignSuggestion(details);
      setLayout(suggestion.layout);
      setFont(suggestion.font);
      setColorScheme(suggestion.colorScheme);
    } catch (err) {
      setError('Failed to get design suggestions. Please try again.');
      console.error(err);
    } finally {
      setIsLoadingSuggestion(false);
    }
  }, [details]);
  
  const cardProps = { ...details, logo, layout, font, colorScheme };

  return (
    <div className="min-h-screen font-sans text-gray-200 flex flex-col">
      <Header />
      <main className="w-full flex-grow grid grid-cols-1 lg:grid-cols-12 gap-8 p-4 md:p-8 max-w-screen-2xl mx-auto">
        <div className="lg:col-span-4 xl:col-span-3">
          <ControlPanel
            details={details}
            onDetailsChange={handleDetailsChange}
            layout={layout}
            onLayoutChange={setLayout}
            font={font}
            onFontChange={setFont}
            colorScheme={colorScheme}
            onColorSchemeChange={setColorScheme}
            onGenerateLogo={handleGenerateLogo}
            isLoadingLogo={isLoadingLogo}
            onGetSuggestion={handleGetSuggestion}
            isLoadingSuggestion={isLoadingSuggestion}
          />
        </div>
        <div className="lg:col-span-8 xl:col-span-9 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4 rounded-xl border border-white/20">
           <CardPreview {...cardProps} />
        </div>
      </main>
      {error && <Toast message={error} onClose={() => setError(null)} />}
      <Footer />
    </div>
  );
};

export default App;