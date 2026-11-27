interface Window {
  goatcounter?: {
    no_onload?: boolean;
    path?: () => string;
    count?: (vars?: { path?: string; title?: string; event?: boolean }) => void;
  };
}

interface ImportMetaEnv {
  readonly VITE_ANALYTICS_ORIGIN?: string;
}
