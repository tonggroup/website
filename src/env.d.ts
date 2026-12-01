interface Window {
  theme?: {
    themeValue: string;
    setPreference: () => void;
    reflectPreference: () => void;
    getTheme: () => string;
    setTheme: (val: string) => void;
  };
}

declare module "@citation-js/core" {
  export class Cite {
    constructor(
      data: string | object | unknown[],
      options?: Record<string, unknown>
    );
    get(): unknown[];
    format(format: string, options?: Record<string, unknown>): string;
  }
}

declare module "@citation-js/plugin-bibtex" {
  // Plugin auto-registers on import
}

declare module "@citation-js/plugin-csl" {
  // Plugin auto-registers on import
}
