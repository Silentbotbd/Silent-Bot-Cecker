export enum ToolMode {
  MENU = 'MENU',
  
  // New Config Modes
  PROXY_WAIT_FILE = 'PROXY_WAIT_FILE',
  PROXY_TYPE_SELECT = 'PROXY_TYPE_SELECT',
  THREAD_CONFIG = 'THREAD_CONFIG',
  TARGET_CONFIG = 'TARGET_CONFIG',
}

export interface LogEntry {
  id: string;
  type: 'system' | 'user' | 'info' | 'error' | 'success' | 'image' | 'thinking';
  content: string;
  metadata?: {
    imageUrl?: string;
    urls?: Array<{ title: string; uri: string }>;
  };
}

export interface MenuItem {
  key: string;
  label: string;
  description: string;
  mode?: ToolMode;
  locked?: boolean;
  action?: () => void;
}

export interface AuditStats {
  checked: number;
  total: number;
  valid: number;
  suspicious: number;
  invalid: number;
  cpm: number;
}

export interface DashboardState {
  combosLoaded: number;
  comboData: string[];
  proxiesLoaded: number;
  proxyData: string[];
  proxyType: 'HTTP' | 'SOCKS4' | 'SOCKS5';
  selectedServices: Record<string, boolean>;
  threads: number;
  timeout: number;
  retries: number;
  results: {
    valid: string[];
    invalid: string[];
    suspicious: string[];
    errors: string[];
  };
}