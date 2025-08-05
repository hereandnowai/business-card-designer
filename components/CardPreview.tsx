import React from 'react';
import { CardDetails, ColorScheme, Layout, Font } from '../types';
import { MailIcon, PhoneIcon, GlobeIcon, LocationMarkerIcon, BriefcaseIcon } from './icons';

interface CardPreviewProps extends CardDetails {
  logo: string;
  layout: Layout;
  font: Font;
  colorScheme: ColorScheme;
}

const fontClasses: Record<Font, string> = {
  [Font.Serif]: 'font-serif',
  [Font.Sans]: 'font-sans',
  [Font.Mono]: 'font-mono',
};

const layoutClasses: Record<Layout, { container: string; text: string; logo: string; details: string; }> = {
  [Layout.Left]: {
    container: 'items-start',
    text: 'text-left',
    logo: 'mb-4',
    details: 'items-start'
  },
  [Layout.Center]: {
    container: 'items-center',
    text: 'text-center',
    logo: 'mb-4',
    details: 'items-center'
  },
  [Layout.Right]: {
    container: 'items-end',
    text: 'text-right',
    logo: 'mb-4',
    details: 'items-end'
  },
};

const CardPreview: React.FC<CardPreviewProps> = ({
  name,
  title,
  company,
  phone,
  email,
  website,
  address,
  logo,
  layout,
  font,
  colorScheme,
}) => {
  const currentLayout = layoutClasses[layout];
  const currentFont = fontClasses[font];

  return (
    <div className="w-full max-w-4xl flex flex-col items-center gap-4">
      <h2 className="text-2xl font-bold text-gray-100">Live Preview</h2>
      <div
        className={`w-[525px] h-[300px] p-8 rounded-2xl shadow-lg flex flex-col transition-all duration-500 ease-in-out ${currentFont} ${currentLayout.container}`}
        style={{ backgroundColor: colorScheme.bg, color: colorScheme.text }}
      >
        {/* Header Section */}
        <div className={`flex w-full ${layout === Layout.Center ? 'flex-col items-center' : 'justify-between items-start'}`}>
          <div className={`flex flex-col ${currentLayout.text}`}>
            <h3 className="text-3xl font-bold" style={{ color: colorScheme.text }}>{name}</h3>
            <p className="text-lg" style={{ color: colorScheme.accent }}>{title}</p>
            <p className="text-md font-semibold mt-1" style={{ color: colorScheme.text }}>
              {company}
            </p>
          </div>
          {logo && (
            <div className={`
              ${layout === Layout.Center ? 'mt-4' : 'ml-6'}
              w-20 h-20 flex-shrink-0 bg-white rounded-full flex items-center justify-center overflow-hidden shadow-md`}>
              <img src={logo} alt="Company Logo" className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        {/* Spacer */}
        <div className="flex-grow" />

        {/* Contact Info Section */}
        <div className={`w-full flex flex-col space-y-2 text-sm ${currentLayout.details}`}>
            <div className="flex items-center">
                <MailIcon className="w-4 h-4 mr-3 flex-shrink-0" style={{ color: colorScheme.accent }} />
                <span>{email}</span>
            </div>
            <div className="flex items-center">
                <PhoneIcon className="w-4 h-4 mr-3 flex-shrink-0" style={{ color: colorScheme.accent }} />
                <span>{phone}</span>
            </div>
            <div className="flex items-center">
                <GlobeIcon className="w-4 h-4 mr-3 flex-shrink-0" style={{ color: colorScheme.accent }} />
                <span>{website}</span>
            </div>
            <div className="flex items-center">
                <LocationMarkerIcon className="w-4 h-4 mr-3 flex-shrink-0" style={{ color: colorScheme.accent }} />
                <span>{address}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CardPreview;