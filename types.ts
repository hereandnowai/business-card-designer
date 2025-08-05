
export enum Layout {
  Left = 'left',
  Center = 'center',
  Right = 'right',
}

export enum Font {
  Serif = 'serif',
  Sans = 'sans',
  Mono = 'mono',
}

export interface ColorScheme {
  bg: string;
  text: string;
  accent: string;
}

export interface CardDetails {
  name: string;
  title: string;
  company: string;
  phone: string;
  email: string;
  website: string;
  address: string;
}

export interface DesignSuggestion {
  layout: Layout;
  font: Font;
  colorScheme: ColorScheme;
}
