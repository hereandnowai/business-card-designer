
import React from 'react';

interface ColorPickerProps {
  label: string;
  color: string;
  onChange: (color: string) => void;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ label, color, onChange }) => {
  return (
    <div className="flex items-center justify-between bg-white border border-gray-300 rounded-md px-2 py-1">
      <span className="text-sm font-medium text-gray-500 mr-2">{label}</span>
      <div className="relative">
        <input
          type="color"
          value={color}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 p-0 border-none cursor-pointer appearance-none bg-transparent"
          style={{'backgroundColor': 'transparent'}}
        />
        <div
          className="w-6 h-6 rounded-md pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-gray-300"
          style={{ backgroundColor: color }}
        ></div>
      </div>
    </div>
  );
};
