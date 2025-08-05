import React from 'react';
import { CardDetails, ColorScheme, Layout, Font } from '../types';
import { WandIcon, SparklesIcon, LoaderIcon } from './icons';
import { ColorPicker } from './ColorPicker';

interface ControlPanelProps {
  details: CardDetails;
  onDetailsChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  layout: Layout;
  onLayoutChange: (layout: Layout) => void;
  font: Font;
  onFontChange: (font: Font) => void;
  colorScheme: ColorScheme;
  onColorSchemeChange: (scheme: ColorScheme) => void;
  onGenerateLogo: () => void;
  isLoadingLogo: boolean;
  onGetSuggestion: () => void;
  isLoadingSuggestion: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  details,
  onDetailsChange,
  layout,
  onLayoutChange,
  font,
  onFontChange,
  colorScheme,
  onColorSchemeChange,
  onGenerateLogo,
  isLoadingLogo,
  onGetSuggestion,
  isLoadingSuggestion,
}) => {

  const renderSection = (title: string, children: React.ReactNode) => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-300 pb-2">{title}</h3>
      <div className="grid grid-cols-1 gap-4">{children}</div>
    </div>
  );

  const renderInput = (label: string, name: keyof CardDetails, placeholder: string) => (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-gray-700">{label}</label>
      <input
        type="text"
        id={name}
        name={name}
        value={details[name]}
        onChange={onDetailsChange}
        placeholder={placeholder}
        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-secondary sm:text-sm"
      />
    </div>
  );

  const renderSegmentedControl = <T extends string,>(options: T[], selected: T, onChange: (value: T) => void, title: string) => (
     <div>
        <label className="text-sm font-medium text-gray-700">{title}</label>
        <div className="mt-1 flex w-full rounded-md shadow-sm">
            {options.map((option, idx) => (
                <button
                    key={option}
                    onClick={() => onChange(option)}
                    className={`relative inline-flex items-center justify-center px-4 py-2 w-full text-sm font-medium capitalize focus:z-10 focus:outline-none transition-colors duration-200
                        ${idx === 0 ? 'rounded-l-md' : ''}
                        ${idx === options.length - 1 ? 'rounded-r-md' : ''}
                        ${selected === option ? 'bg-brand-secondary text-white' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'}
                    `}
                >
                    {option}
                </button>
            ))}
        </div>
    </div>
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-md space-y-8 max-h-[calc(100vh-10rem)] overflow-y-auto">
      {renderSection('Contact Details',
        <>
          {renderInput('Full Name', 'name', 'e.g., Jane Doe')}
          {renderInput('Title / Role', 'title', 'e.g., Creative Director')}
          {renderInput('Company Name', 'company', 'e.g., Artisian Designs')}
          {renderInput('Phone Number', 'phone', 'e.g., (555) 123-4567')}
          {renderInput('Email Address', 'email', 'e.g., contact@artisian.co')}
          {renderInput('Website', 'website', 'e.g., www.artisian.co')}
          {renderInput('Address', 'address', 'e.g., 123 Design Lane, Creativity City')}
        </>
      )}

      {renderSection('AI Tools',
        <div className="grid grid-cols-1 gap-4">
            <button onClick={onGenerateLogo} disabled={isLoadingLogo || isLoadingSuggestion} className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-brand-secondary transition-all hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:bg-brand-secondary/50">
              {isLoadingLogo ? <LoaderIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" /> : <SparklesIcon className="-ml-1 mr-2 h-5 w-5" />}
              Generate Logo
            </button>
            <button onClick={onGetSuggestion} disabled={isLoadingSuggestion || isLoadingLogo} className="w-full inline-flex justify-center items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:bg-gray-200">
                {isLoadingSuggestion ? <LoaderIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-brand-secondary" /> : <WandIcon className="-ml-1 mr-2 h-5 w-5" />}
              Suggest Design
            </button>
        </div>
      )}

      {renderSection('Customization',
        <>
            {renderSegmentedControl<Layout>(Object.values(Layout), layout, onLayoutChange, "Layout")}
            {renderSegmentedControl<Font>(Object.values(Font), font, onFontChange, "Font")}
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Color Scheme</label>
                <div className="grid grid-cols-3 gap-2">
                    <ColorPicker label="BG" color={colorScheme.bg} onChange={c => onColorSchemeChange({...colorScheme, bg: c})}/>
                    <ColorPicker label="Text" color={colorScheme.text} onChange={c => onColorSchemeChange({...colorScheme, text: c})}/>
                    <ColorPicker label="Accent" color={colorScheme.accent} onChange={c => onColorSchemeChange({...colorScheme, accent: c})}/>
                </div>
            </div>
        </>
      )}
    </div>
  );
};

export default ControlPanel;