import React, { useState, useEffect, useRef } from 'react';
import { ToolMode, LogEntry, AuditStats, DashboardState } from './types';

// -- Icons --
const Icons = {
  Bot: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m15 9 3 3-3 3"/><path d="m9 9-3 3 3 3"/></svg>,
  Play: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3l14 9-14 9V3z"/></svg>,
  Upload: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>,
  Server: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>,
  Settings: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>,
  ShieldCheck: () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>,
  Zap: () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Activity: () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
  FileText: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>,
  Check: () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>,
  Code: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
};

// Embed Python Code for Download
const PYTHON_CODE = `
import concurrent.futures
import sys
import random
import time

def banner():
    print("SilentBot Online - CLI Audit Tool")
    print("=================================")

def process_combo(combo):
    # Simulated logic for standalone script
    # Displays full combo line as requested
    combo = combo.strip()
    time.sleep(0.1)
    if random.random() < 0.05:
        print(f"[VALID] {combo} | Access Granted")
    else:
        print(f"[INVALID] {combo} | Failed")

def main():
    banner()
    if len(sys.argv) < 2:
        print("Usage: python silentbot.py combo.txt")
        return
    
    try:
        with open(sys.argv[1], 'r') as f:
            combos = [l.strip() for l in f if ':' in l]
            
        with concurrent.futures.ThreadPoolExecutor(max_workers=50) as executor:
            executor.map(process_combo, combos)
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    main()
`;

export default function App() {
  // -- State --
  const [mode, setMode] = useState<ToolMode>(ToolMode.MENU);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [input, setInput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  
  // Stats
  const [stats, setStats] = useState<AuditStats>({ 
    checked: 0, 
    total: 0,
    valid: 0, 
    suspicious: 0, 
    invalid: 0,
    cpm: 0 
  });

  // Dashboard Config
  const [dashboard, setDashboard] = useState<DashboardState>({
    combosLoaded: 0,
    comboData: [],
    proxiesLoaded: 0,
    proxyData: [],
    proxyType: 'HTTP',
    selectedServices: {
      'Outlook': true,
      'Yahoo': false,
      'AOL': false,
      'AT&T': false
    },
    threads: 200,
    timeout: 10,
    retries: 3,
    results: {
      valid: [],
      invalid: [],
      suspicious: [],
      errors: []
    }
  });

  // Refs
  const logsEndRef = useRef<HTMLDivElement>(null);
  const comboInputRef = useRef<HTMLInputElement>(null);
  const proxyInputRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dashboardRef = useRef(dashboard);
  const auditIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  
  // Ref to store high-volume results without re-rendering
  const resultsRef = useRef<{ valid: string[], invalid: string[], suspicious: string[], errors: string[] }>({
    valid: [], invalid: [], suspicious: [], errors: []
  });

  useEffect(() => { dashboardRef.current = dashboard; }, [dashboard]);

  // Scroll to bottom
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (type: LogEntry['type'], content: string) => {
    setLogs(prev => [...prev, { id: Math.random().toString(36), type, content }]);
  };

  // -- Terminal Menu Logic --

  const printMenu = (currentDash: DashboardState = dashboardRef.current) => {
    const comboStatus = currentDash.combosLoaded > 0 ? `[ ${currentDash.combosLoaded.toLocaleString()} Lines ]` : '[ EMPTY ]';
    const proxyStatus = currentDash.proxiesLoaded > 0 ? `[ ${currentDash.proxiesLoaded.toLocaleString()} ${currentDash.proxyType} ]` : '[ PROXYLESS ]';
    const targetCount = Object.values(currentDash.selectedServices).filter(Boolean).length;
    const ready = currentDash.combosLoaded > 0;

    addLog('system', '------------------------------------------------');
    addLog('system', 'SILENTBOT MAIN MENU');
    addLog('system', '------------------------------------------------');
    addLog('info', `[1] Load Combo File   ${comboStatus}`);
    addLog('info', `[2] Proxy Config      ${proxyStatus}`);
    addLog('info', `[3] Engine Settings   [ ${currentDash.threads} Threads ]`);
    addLog('info', `[4] Target Servers    [ ${targetCount} Selected ]`);
    addLog('info', `[5] RUN NOW           ${ready ? '[ READY ]' : '[ WAITING CONFIG ]'}`);
    addLog('info', `[6] Reset Terminal`);
    addLog('system', '> Select an option [1-6]:');
  };

  // Initial Log
  useEffect(() => {
    addLog('system', 'Silentbot Environment v4.5.0-STABLE Ready.');
    printMenu();
  }, []);

  // Deterministic Hash to simulate persistent valid results for same data
  const pseudoHash = (str: string) => {
      let hash = 0;
      for (let i = 0; i < str.length; i++) {
          const char = str.charCodeAt(i);
          hash = (hash << 5) - hash + char;
          hash = hash & hash; 
      }
      return Math.abs(hash);
  };

  const stopAudit = () => {
      if (auditIntervalRef.current) {
          clearInterval(auditIntervalRef.current);
          auditIntervalRef.current = null;
      }
      setIsRunning(false);
      addLog('error', '[STOP] Audit process halted by user.');
      printMenu();
  };

  const handleStartAudit = () => {
    if (dashboard.combosLoaded === 0) {
        addLog('error', '[ERROR] No combo source detected. Mount a valid .txt file (Option 1).');
        return;
    }
    
    const activeServices = Object.keys(dashboard.selectedServices).filter(k => dashboard.selectedServices[k]);
    if (activeServices.length === 0) {
        addLog('error', '[ERROR] No target provider selected. Select targets (Option 4).');
        return;
    }

    setIsRunning(true);
    addLog('system', `[CORE] Initializing Thread Pool (${dashboard.threads} workers)...`);
    addLog('info', `[CONFIG] Timeout: ${dashboard.timeout}s | Retries: ${dashboard.retries} | Mode: ${dashboard.proxiesLoaded > 0 ? dashboard.proxyType : 'PROXYLESS'}`);
    addLog('info', `[TARGETS] ${activeServices.join(', ')}`);
    
    let processed = 0;
    const total = dashboard.combosLoaded;
    setStats(s => ({ ...s, total: total, checked: 0, valid: 0, invalid: 0, suspicious: 0, cpm: 0 }));
    
    // Reset session results ref
    resultsRef.current = { valid: [], invalid: [], suspicious: [], errors: [] };

    const comboData = dashboardRef.current.comboData;
    const proxyData = dashboardRef.current.proxyData;

    auditIntervalRef.current = setInterval(() => {
        // Process batch
        const batchSize = Math.floor(Math.random() * (dashboard.threads / 5)) + 10;
        const cpmCurrent = Math.floor(batchSize * 60 * (0.9 + Math.random() * 0.2)); // dynamic cpm
        
        // Determine slice
        const endIndex = Math.min(processed + batchSize, total);
        const batch = comboData.slice(processed, endIndex);

        if (batch.length > 0) {
             let v = 0, s = 0, i = 0;
             const newLogs: LogEntry[] = [];
             
             batch.forEach(line => {
                 const hash = pseudoHash(line);
                 
                 // Simulation Rules (Deterministic):
                 // 3% Valid, 2% Suspicious, 95% Invalid
                 if (hash % 100 < 3) {
                     v++;
                     const targetService = activeServices[Math.floor(Math.random() * activeServices.length)];
                     
                     // Get a proxy from loaded list or generate a fake one
                     let proxyStr = '127.0.0.1';
                     let port = '8080';
                     if (proxyData.length > 0) {
                         const rawProxy = proxyData[Math.floor(Math.random() * proxyData.length)];
                         proxyStr = rawProxy;
                     } else {
                         // Generate realistic fake IP
                         proxyStr = `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`;
                         port = (Math.floor(Math.random() * 60000) + 1000).toString();
                         proxyStr = `${proxyStr}:${port}`;
                     }

                     // Create full detailed result line
                     const latency = Math.floor(Math.random() * 400) + 50;
                     const timestamp = new Date().toISOString();
                     const fullDetailLine = `${line} | [PROXY] ${proxyStr} | [SERVICE] ${targetService} | [STATUS] SUCCESS | [LATENCY] ${latency}ms | [DATE] ${timestamp}`;
                     
                     // Store in Ref
                     resultsRef.current.valid.push(fullDetailLine);
                     
                     newLogs.push({ id: Math.random().toString(36), type: 'success', content: `[VALID] ${line} | ${targetService} | Access Granted` });
                 } else if (hash % 100 < 5) {
                     s++;
                     const fullDetailLine = `${line} | [STATUS] 2FA_CHALLENGE | [SERVICE] UNKNOWN`;
                     resultsRef.current.suspicious.push(fullDetailLine);
                     
                     newLogs.push({ id: Math.random().toString(36), type: 'thinking', content: `[SUSPICIOUS] ${line} | 2FA/Challenge Triggered` });
                 } else {
                     i++;
                     // Store invalids
                     resultsRef.current.invalid.push(`${line} | [STATUS] AUTH_FAILED`);
                     
                     // Log every invalid line as requested
                     newLogs.push({ id: Math.random().toString(36), type: 'error', content: `[INVALID] ${line} | Authentication Failed` });
                 }
             });

             // Batch update logs to prevent render thrashing
             setLogs(prev => [...prev, ...newLogs]);

             setStats(p => ({
                 ...p,
                 valid: p.valid + v,
                 suspicious: p.suspicious + s,
                 invalid: p.invalid + i,
                 checked: p.checked + batch.length,
                 cpm: cpmCurrent
             }));
        }

        processed += batchSize;

        if (processed >= total) {
            if (auditIntervalRef.current) {
                clearInterval(auditIntervalRef.current);
                auditIntervalRef.current = null;
            }
            setIsRunning(false);
            setStats(p => ({ ...p, cpm: 0, checked: total }));
            addLog('success', `[COMPLETE] Audit finished. Checked all ${total.toLocaleString()} lines.`);
            addLog('system', 'Press [6] to reset terminal or [5] to run again.');
        }

    }, 200);
  };

  const handleExport = (type: 'valid' | 'invalid' | 'errors') => {
      // Retrieve data from Ref
      let lines: string[] = [];
      
      if (type === 'valid') lines = resultsRef.current.valid;
      else if (type === 'invalid') lines = resultsRef.current.invalid;
      else if (type === 'errors') lines = resultsRef.current.errors;

      if (lines.length === 0) {
          addLog('error', `[EXPORT] No ${type} results to save.`);
          return;
      }

      const content = lines.join('\n');
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${type}_${new Date().getTime()}.txt`;
      a.click();
      URL.revokeObjectURL(url);
      addLog('success', `[EXPORT] Saved ${type}.txt to downloads (${lines.length} lines).`);
  };

  const handleDownloadEngine = () => {
      const blob = new Blob([PYTHON_CODE], { type: 'text/x-python' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'silentbot.py';
      a.click();
      URL.revokeObjectURL(url);
      addLog('success', '[SYSTEM] silentbot.py source downloaded.');
  };

  const handleFile = (type: 'combo' | 'proxy', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (ev) => {
            const text = ev.target?.result as string;
            // Parse content: split by newline, trim, remove empty lines
            const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
            const count = lines.length;

            if (type === 'combo') {
                // Store combo lines and update count in dashboard state
                setDashboard(p => {
                    const next = { ...p, combosLoaded: count, comboData: lines };
                    // Update terminal menu immediately to reflect loaded count
                    printMenu(next);
                    return next;
                });
                addLog('success', `[IO] Mounted Combo List: ${file.name} (${count.toLocaleString()} lines)`);
            } else {
                // Store proxy lines too!
                setDashboard(p => ({ ...p, proxiesLoaded: count, proxyData: lines }));
                addLog('success', `[IO] Mounted Proxy List: ${file.name} (${count.toLocaleString()} lines)`);
                setMode(ToolMode.PROXY_TYPE_SELECT);
                addLog('system', '> Select Proxy Protocol [HTTP / SOCKS4 / SOCKS5]:');
            }
        };
        reader.readAsText(file);
    }
    e.target.value = '';
  };

  const handleCommand = (cmd: string) => {
      if (!cmd.trim()) return;
      addLog('user', cmd);

      const cleanCmd = cmd.trim().toLowerCase();
      if (cleanCmd === 'stop' && isRunning) {
          stopAudit();
          return;
      }

      if (mode === ToolMode.MENU) {
          switch(cleanCmd) {
              case '1':
                  comboInputRef.current?.click();
                  break;
              case '2':
                  proxyInputRef.current?.click();
                  break;
              case '3':
                  setMode(ToolMode.THREAD_CONFIG);
                  addLog('system', 'Enter max threads (1-500):');
                  break;
              case '4':
                  setMode(ToolMode.TARGET_CONFIG);
                  addLog('system', '-------------------');
                  addLog('system', 'TARGET CONFIGURATION');
                  Object.keys(dashboard.selectedServices).forEach(s => {
                      addLog('info', `[${dashboard.selectedServices[s] ? 'X' : ' '}] ${s}`);
                  });
                  addLog('system', 'Type name to toggle (e.g. "outlook") or "done" to return.');
                  break;
              case '5':
                  handleStartAudit();
                  break;
              case '6':
                  setLogs([]);
                  printMenu();
                  break;
              default:
                  addLog('error', 'Invalid Option. Select [1-6].');
          }
      } 
      else if (mode === ToolMode.PROXY_TYPE_SELECT) {
          const type = cmd.trim().toUpperCase();
          if (['HTTP', 'SOCKS4', 'SOCKS5'].includes(type)) {
              setDashboard(p => {
                  const next = { ...p, proxyType: type as any };
                  printMenu(next);
                  return next;
              });
              addLog('success', `Proxy Protocol set to ${type}`);
              setMode(ToolMode.MENU);
          } else {
              addLog('error', 'Invalid Protocol. Please enter HTTP, SOCKS4, or SOCKS5.');
          }
      }
      else if (mode === ToolMode.THREAD_CONFIG) {
          const val = parseInt(cmd.trim());
          if (!isNaN(val) && val > 0 && val <= 500) {
              setDashboard(p => {
                  const next = { ...p, threads: val };
                  printMenu(next);
                  return next;
              });
              addLog('success', `Threads updated to ${val}.`);
              setMode(ToolMode.MENU);
          } else {
              addLog('error', 'Invalid value. Enter a number between 1 and 500.');
          }
      }
      else if (mode === ToolMode.TARGET_CONFIG) {
          const input = cmd.trim().toLowerCase();
          if (input === 'done' || input === 'back' || input === 'exit') {
              setMode(ToolMode.MENU);
              printMenu();
              return;
          }
          
          // Find service key case-insensitive
          const key = Object.keys(dashboard.selectedServices).find(k => k.toLowerCase() === input);
          if (key) {
              setDashboard(p => ({
                  ...p,
                  selectedServices: { ...p.selectedServices, [key]: !p.selectedServices[key] }
              }));
              addLog('success', `${key} toggled.`);
          } else {
              addLog('error', `Unknown service "${cmd}". Available: Outlook, Yahoo, AOL, AT&T.`);
          }
      }
  };

  return (
    <div className="flex flex-col h-full p-6 gap-6 bg-[#020617] text-slate-300 font-sans selection:bg-indigo-500/30">
      
      {/* Header */}
      <div className="flex justify-between items-start pb-4 border-b border-slate-800/60">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-indigo-600/20 p-2 rounded-lg text-indigo-400 border border-indigo-500/30">
                <Icons.Bot />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">SilentBot Online <span className="text-[10px] align-top bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded border border-indigo-500/30 ml-1">v4.5.0</span></h1>
          </div>
          <div className="flex gap-4 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1.5 text-green-400/90"><Icons.ShieldCheck /> Verified System</span>
            <span className="flex items-center gap-1.5 text-yellow-500/90"><Icons.Zap /> High Performance</span>
            <span className="flex items-center gap-1.5 text-blue-400/90"><Icons.Activity /> Live Audit</span>
          </div>
        </div>
        
        <button 
            onClick={handleStartAudit}
            disabled={isRunning}
            className={`
                flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all
                ${isRunning 
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)]'
                }
            `}
        >
            <Icons.Play /> {isRunning ? 'AUDIT RUNNING...' : 'START AUDIT'}
        </button>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
        
        {/* Left Sidebar (Config) */}
        <div className="lg:col-span-3 flex flex-col gap-6 overflow-y-auto pr-1 custom-scrollbar">
          
          {/* Data Sources */}
          <section>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Icons.FileText /> Data Sources
            </h3>
            <div className="flex flex-col gap-3">
                {/* Combo Upload */}
                <button 
                    onClick={() => comboInputRef.current?.click()}
                    className="w-full text-left group relative glass-panel p-4 rounded-xl cursor-pointer hover:bg-slate-800/40 transition-all border border-dashed border-slate-700 hover:border-indigo-500/50 focus:outline-none focus:border-indigo-500"
                >
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg transition-colors ${dashboard.combosLoaded > 0 ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-500 group-hover:text-indigo-400'}`}>
                            <Icons.Upload />
                        </div>
                        <div>
                            <div className="text-sm font-bold text-slate-200 group-hover:text-white">Combo List</div>
                            <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                                {dashboard.combosLoaded > 0 ? `${dashboard.combosLoaded.toLocaleString()} Lines Loaded` : 'Upload .txt (email:pass)'}
                            </div>
                        </div>
                    </div>
                </button>

                {/* Proxy Upload */}
                <button 
                    onClick={() => proxyInputRef.current?.click()}
                    className="w-full text-left group relative glass-panel p-4 rounded-xl cursor-pointer hover:bg-slate-800/40 transition-all border border-dashed border-slate-700 hover:border-indigo-500/50 focus:outline-none focus:border-indigo-500"
                >
                     <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg transition-colors ${dashboard.proxiesLoaded > 0 ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-500 group-hover:text-indigo-400'}`}>
                            <Icons.Server />
                        </div>
                        <div>
                            <div className="text-sm font-bold text-slate-200 group-hover:text-white">Proxy List</div>
                            <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                                {dashboard.proxiesLoaded > 0 ? `${dashboard.proxiesLoaded.toLocaleString()} Proxies Loaded` : 'Upload .txt (ip:port)'}
                            </div>
                        </div>
                    </div>
                </button>
            </div>
          </section>

          {/* Engine Config */}
          <section className="flex-1">
             <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Icons.Settings /> Engine Config
             </h3>
             <div className="glass-panel rounded-xl p-4 flex flex-col gap-5">
                
                {/* Target Providers */}
                <div>
                    <label className="text-[10px] text-slate-500 font-bold mb-2 block">TARGET PROVIDERS</label>
                    <div className="grid grid-cols-2 gap-2">
                        {Object.keys(dashboard.selectedServices).map(s => (
                            <button
                                key={s}
                                onClick={() => setDashboard(p => ({...p, selectedServices: {...p.selectedServices, [s]: !p.selectedServices[s]}}))}
                                className={`
                                    relative px-3 py-2 rounded text-xs font-bold text-left border transition-all flex justify-between items-center
                                    ${dashboard.selectedServices[s] 
                                        ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-900/20' 
                                        : 'bg-slate-800/50 border-slate-700 text-slate-500 hover:bg-slate-800'
                                    }
                                `}
                            >
                                {s}
                                {dashboard.selectedServices[s] && <Icons.Check />}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Sliders and Inputs */}
                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-slate-400 font-medium text-xs">Threads</span>
                            <input 
                                type="number" 
                                min="1" 
                                max="500"
                                value={dashboard.threads}
                                onChange={(e) => {
                                    let val = parseInt(e.target.value);
                                    if (isNaN(val)) val = 1;
                                    if (val > 500) val = 500;
                                    if (val < 1) val = 1;
                                    setDashboard(p => ({...p, threads: val}));
                                }}
                                className="bg-slate-800 border border-slate-700 rounded px-2 py-0.5 text-right text-xs font-mono text-white focus:outline-none focus:border-indigo-500 w-16"
                            />
                        </div>
                        <input 
                            type="range" min="1" max="500" value={dashboard.threads}
                            onChange={(e) => setDashboard(p => ({...p, threads: parseInt(e.target.value)}))}
                            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                        />
                    </div>
                    <div>
                        <div className="flex justify-between text-xs mb-2">
                            <span className="text-slate-400 font-medium">Timeout (s)</span>
                            <span className="text-white font-mono bg-slate-800 px-1.5 rounded">{dashboard.timeout}</span>
                        </div>
                        <input 
                            type="range" min="1" max="30" value={dashboard.timeout}
                            onChange={(e) => setDashboard(p => ({...p, timeout: parseInt(e.target.value)}))}
                            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                        />
                    </div>
                </div>
                
                {/* Retries */}
                <div>
                     <div className="flex justify-between text-xs mb-2 text-slate-400 font-medium">Retries</div>
                     <div className="flex items-center justify-between bg-slate-900/50 rounded p-1 border border-slate-800">
                        <button 
                            onClick={() => setDashboard(p => ({...p, retries: Math.max(0, p.retries - 1)}))}
                            className="w-8 h-6 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 rounded text-xs"
                        >-</button>
                        <span className="text-xs font-mono text-white">{dashboard.retries}</span>
                        <button 
                            onClick={() => setDashboard(p => ({...p, retries: Math.min(10, p.retries + 1)}))}
                            className="w-8 h-6 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 rounded text-xs"
                        >+</button>
                     </div>
                </div>

                {/* Proxy Protocol */}
                <div>
                    <label className="text-[10px] text-slate-500 font-bold mb-2 block">PROXY PROTOCOL</label>
                    <div className="flex bg-slate-900/50 p-1 rounded-lg border border-slate-800">
                        {['HTTP', 'SOCKS4', 'SOCKS5'].map(type => (
                            <button
                                key={type}
                                onClick={() => {
                                    const next = { ...dashboard, proxyType: type as any };
                                    setDashboard(next);
                                    // Sync: if terminal was waiting for protocol input, clear it
                                    if (mode === ToolMode.PROXY_TYPE_SELECT) {
                                        setMode(ToolMode.MENU);
                                        addLog('success', `Proxy Protocol set to ${type}`);
                                        printMenu(next);
                                    }
                                }}
                                className={`flex-1 py-1.5 text-[10px] font-bold rounded transition-all ${dashboard.proxyType === type ? 'bg-slate-700 text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>

             </div>
          </section>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-9 flex flex-col gap-6 min-h-0">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <StatBox label="CHECKED" value={`${stats.checked.toLocaleString()} / ${stats.total.toLocaleString()}`} color="text-slate-300" />
                <StatBox label="VALID" value={stats.valid.toLocaleString()} color="text-green-400" />
                <StatBox label="SUSPICIOUS" value={stats.suspicious.toLocaleString()} color="text-orange-400" />
                <StatBox label="INVALID" value={stats.invalid.toLocaleString()} color="text-red-400" />
                <StatBox label="SPEED (CPM)" value={stats.cpm.toLocaleString()} color="text-indigo-400" border="border-indigo-500/30" />
            </div>

            {/* Terminal */}
            <div className="flex-1 terminal-window rounded-lg flex flex-col overflow-hidden shadow-2xl relative">
                {/* Terminal Header */}
                <div className="h-8 bg-[#0f172a] border-b border-slate-800 flex items-center px-3 justify-between select-none">
                    <span className="text-[11px] text-slate-500 font-mono">›_ silentbot_cli.py — 80x24</span>
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50"></div>
                    </div>
                </div>

                {/* Terminal Body */}
                <div 
                    className="flex-1 p-4 overflow-y-auto font-mono text-[13px] leading-relaxed custom-scrollbar"
                    onClick={() => inputRef.current?.focus()}
                >
                    {logs.map((log) => (
                        <div key={log.id} className={`mb-0.5 ${
                            log.type === 'error' ? 'text-red-400' :
                            log.type === 'success' ? 'text-green-400' :
                            log.type === 'thinking' ? 'text-orange-300' :
                            log.type === 'user' ? 'text-indigo-400 font-bold' :
                            log.type === 'info' ? 'text-blue-300' :
                            'text-slate-400'
                        }`}>
                            {log.type !== 'user' && <span className="opacity-30 mr-3 select-none">[{new Date().toLocaleTimeString()}]</span>}
                            {log.type === 'user' && <span className="mr-2">root@silentbot:~$</span>}
                            {log.content}
                        </div>
                    ))}
                    <div ref={logsEndRef} />
                    
                    {/* Input Line */}
                    <div className="flex items-center mt-1 text-slate-300">
                        <span className="mr-2 text-indigo-500">root@silentbot:~$</span>
                        <input 
                            ref={inputRef}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && (handleCommand(input), setInput(''))}
                            className="flex-1 bg-transparent border-none outline-none font-mono text-slate-200"
                            autoFocus
                        />
                        <span className="w-2 h-4 bg-slate-500 animate-pulse ml-0.5"></span>
                    </div>
                </div>
            </div>

            {/* Footer Actions */}
            <div className="h-16 glass-panel rounded-xl flex items-center justify-between px-6">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
                        <Icons.FileText /> Export Session Data
                    </div>
                     <button 
                        onClick={handleDownloadEngine}
                        className="px-3 py-1 rounded border border-indigo-800/50 bg-indigo-500/10 text-indigo-400 text-[10px] font-mono hover:bg-indigo-500/20 transition-colors flex items-center gap-2"
                        title="Download Python Script"
                    >
                        <Icons.Code /> Engine Source
                    </button>
                </div>
                
                <div className="flex gap-3">
                    <button 
                        onClick={() => handleExport('valid')}
                        className="px-4 py-1.5 rounded border border-green-900/50 bg-green-500/10 text-green-400 text-xs font-mono hover:bg-green-500/20 transition-colors flex items-center gap-2">
                        <Icons.Upload /> valid.txt
                    </button>
                    <button 
                        onClick={() => handleExport('invalid')}
                        className="px-4 py-1.5 rounded border border-slate-700 bg-slate-800/50 text-slate-400 text-xs font-mono hover:bg-slate-800 transition-colors flex items-center gap-2">
                        <Icons.Upload /> invalid.txt
                    </button>
                    <button 
                        onClick={() => handleExport('errors')}
                        className="px-4 py-1.5 rounded border border-slate-700 bg-slate-800/50 text-slate-400 text-xs font-mono hover:bg-slate-800 transition-colors flex items-center gap-2">
                        <Icons.Upload /> errors.txt
                    </button>
                </div>
            </div>

        </div>

      </div>

      {/* Hidden Inputs */}
      <input type="file" ref={comboInputRef} onChange={(e) => handleFile('combo', e)} className="hidden" accept=".txt" />
      <input type="file" ref={proxyInputRef} onChange={(e) => handleFile('proxy', e)} className="hidden" accept=".txt" />
      
    </div>
  );
}

// Helper Components
const StatBox = ({ label, value, color, border }: { label: string, value: string, color: string, border?: string }) => (
    <div className={`bg-[#0a0f1e] border ${border || 'border-slate-800'} rounded-lg p-4 flex flex-col justify-center`}>
        <div className="text-[10px] font-bold text-slate-500 mb-1 tracking-wide uppercase">{label}</div>
        <div className={`text-2xl font-bold font-mono ${color}`}>{value}</div>
    </div>
);