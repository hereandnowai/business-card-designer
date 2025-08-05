import React from 'react';
import { GithubIcon, InstagramIcon, LinkedInIcon, XIcon, YouTubeIcon, BlogIcon } from './icons';

export const Footer: React.FC = () => {
  const socialMedia = [
    { name: 'Blog', icon: BlogIcon, url: 'https://hereandnowai.com/blog' },
    { name: 'LinkedIn', icon: LinkedInIcon, url: 'https://www.linkedin.com/company/hereandnowai/' },
    { name: 'Instagram', icon: InstagramIcon, url: 'https://instagram.com/hereandnow_ai' },
    { name: 'GitHub', icon: GithubIcon, url: 'https://github.com/hereandnowai' },
    { name: 'X', icon: XIcon, url: 'https://x.com/hereandnow_ai' },
    { name: 'YouTube', icon: YouTubeIcon, url: 'https://youtube.com/@hereandnow_ai' },
  ];

  return (
    <footer className="w-full bg-white mt-auto py-6 px-4 sm:px-6 lg:px-8 border-t">
      <div className="max-w-screen-2xl mx-auto text-center text-brand-secondary">
        <p className="font-semibold text-lg mb-2">HERE AND NOW AI</p>
        <p className="italic text-sm mb-4">designed with passion for innovation</p>
        <div className="flex justify-center items-center space-x-6 mb-4">
          {socialMedia.map(({ name, icon: Icon, url }) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className="text-brand-secondary hover:text-brand-primary transition-colors duration-300">
              <Icon className="w-6 h-6" />
            </a>
          ))}
        </div>
        <div className="text-xs text-gray-500 space-y-1">
          <p>&copy; {new Date().getFullYear()} HERE AND NOW AI - Artificial Intelligence Research Institute. All Rights Reserved.</p>
          <p>Developed by muni chandra</p>
          <p>Contact: <a href="mailto:info@hereandnowai.com" className="hover:underline">info@hereandnowai.com</a> | <a href="tel:+919962961000" className="hover:underline">+91 996 296 1000</a></p>
        </div>
      </div>
    </footer>
  );
};