import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { cn } from './lib/utils';
import { useState } from 'react';
import { AppProvider, useAppContext } from './AppContext';

function Sidebar() {
  const location = useLocation();
  const navItems = [
    { name: 'DASHBOARD', path: '/', icon: '🖥️' },
    { name: 'AGENTS', path: '/agents', icon: '⚡' },
    { name: 'TASK QUEUE', path: '/queue', icon: '📦' },
    { name: 'LOGS', path: '/logs', icon: '🫧' },
  ];

  return (
    <div className="w-[220px] bg-desk-tan border-r-2 border-border-subtle flex flex-col shrink-0">
      <div className="p-6 flex flex-col items-center border-b-2 border-border-subtle">
        <div className="w-16 h-16 bg-bear-mid border-2 border-bear-dark pixel-shadow-wood flex items-center justify-center text-3xl mb-4">
          🐻
        </div>
        <div className="font-press text-[10px] text-center leading-relaxed tracking-widest text-text-primary">
          COMMAND CENTER
        </div>
      </div>
      
      <nav className="flex-1 p-4 flex flex-col gap-2">
        {navItems.map(item => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 border-2 transition-all",
                isActive 
                  ? "bg-bear-mid border-bear-dark text-desk-tan pixel-shadow-wood" 
                  : "bg-transparent border-transparent text-text-primary hover:border-border-subtle hover:bg-bg-raised"
              )}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-press text-[8px] tracking-widest">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-bg-surface border-2 border-border-subtle p-3">
          <div className="font-press text-[6px] text-text-muted mb-2 tracking-widest uppercase">
            System Status
          </div>
          <div className="flex items-center gap-2 font-ibm text-xs font-semibold text-text-primary">
            <div className="w-2 h-2 bg-accent-green border border-accent-green"></div>
            ALL NODES ONLINE
          </div>
        </div>
      </div>
    </div>
  );
}

function TopBar() {
  const { connected } = useAppContext();

  return (
    <div className="h-12 bg-wood-brown flex items-center px-4 shrink-0 border-b-2 border-border-strong justify-between">
      <div className="flex items-center gap-4">
        <div className="flex gap-1">
          <div className={cn("w-2 h-2 border-2", connected ? "bg-accent-green border-accent-green" : "bg-accent-red border-accent-red")}></div>
          <div className={cn("w-2 h-2 border-2", connected ? "bg-accent-green border-accent-green" : "bg-accent-red border-accent-red")}></div>
          <div className={cn("w-2 h-2 border-2", connected ? "bg-accent-green border-accent-green" : "bg-accent-red border-accent-red")}></div>
        </div>
        <div className="font-press text-[10px] text-desk-tan tracking-widest">
          OPENCLAW AGENTIC HQ // v1.0.4
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <button className="btn btn-primary text-[8px] py-1.5 px-3">
          + NEW TASK
        </button>
        <div className="flex gap-4 font-ibm text-xs text-desk-tan/80">
          <div>MEM: <span className="text-desk-tan font-semibold">4.2GB</span></div>
          <div>CPU: <span className="text-accent-green font-semibold">12%</span></div>
        </div>
      </div>
    </div>
  );
}

function StatsCard({ title, value, valueColor = "text-accent-blue" }: { title: string, value: string, valueColor?: string }) {
  return (
    <div className="bg-bg-raised border-2 border-border-subtle pixel-shadow-subtle p-4 flex flex-col justify-between h-24">
      <div className="font-press text-[7px] text-text-muted tracking-[0.15em] uppercase">
        {title}
      </div>
      <div className={cn("font-vt323 text-4xl", valueColor)}>
        {value}
      </div>
    </div>
  );
}

function AgentCard({ agent }: { agent: any }) {
  return (
    <div className="bg-bg-raised border-2 border-border-subtle pixel-shadow-subtle p-4 flex gap-3.5 items-start">
      <div className="w-10 h-10 shrink-0 bg-bear-mid border-2 border-bear-dark pixel-shadow-wood flex items-center justify-center text-xl">
        {agent.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-1.5">
          <div className="font-press text-[8px] text-text-primary truncate mr-2">
            {agent.name}
          </div>
          <span className={cn("badge", 
            agent.status === 'Running' ? 'badge-running' : 
            agent.status === 'Idle' ? 'badge-idle' : 
            agent.status === 'Queued' ? 'badge-queued' : 'badge-error'
          )}>
            {agent.status}
          </span>
        </div>
        <div className="font-ibm text-[11px] text-text-secondary mb-2 truncate">
          {agent.task}
        </div>
        <div className="h-2 bg-border-subtle border border-border-strong relative overflow-hidden mb-2">
          {agent.status === 'Running' && (
            <div 
              className="h-full bg-accent-green progress-fill" 
              style={{ width: `${agent.progress}%` }}
            ></div>
          )}
        </div>
        <div className="flex justify-between items-center font-ibm text-[10px] text-text-muted">
          <div className="flex gap-2">
            <span title="Tokens"><span className="text-accent-blue font-semibold">{agent.tokens}</span> tk</span>
            <span title="Latency"><span className="text-accent-amber font-semibold">{agent.latency}</span> ms</span>
          </div>
          <div>{agent.lastHeartbeat}</div>
        </div>
      </div>
    </div>
  );
}

function AgentModal({ agent, onClose }: { agent: any, onClose: () => void }) {
  if (!agent) return null;

  return (
    <div className="fixed inset-0 bg-samurai-dark/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-bg-surface border-4 border-border-strong pixel-shadow max-w-3xl w-full flex flex-col animate-in fade-in zoom-in-95 duration-200">
        <div className="bg-wood-brown p-3 flex justify-between items-center border-b-4 border-border-strong">
          <div className="font-press text-[10px] text-desk-tan tracking-widest ml-2 flex items-center gap-3">
            <div className="w-2 h-2 bg-accent-green animate-pulse"></div>
            AGENT DETAILS // {agent.id.toUpperCase()}
          </div>
          <button onClick={onClose} className="btn btn-danger py-1.5 px-3 text-[8px]">CLOSE</button>
        </div>
        
        <div className="p-6 flex flex-col md:flex-row gap-6">
          {/* ID Badge Column */}
          <div className="w-full md:w-56 shrink-0 flex flex-col gap-4">
            <div className="bg-bg-raised border-2 border-border-subtle pixel-shadow-subtle p-2 h-72 flex flex-col items-center justify-center relative overflow-hidden group">
               <div className="absolute inset-0 bg-floor-blue opacity-20"></div>
               <div className="text-6xl mb-4 relative z-10 drop-shadow-md">{agent.avatar}</div>
               <div className="font-press text-[10px] text-center relative z-10 leading-relaxed">
                 {agent.name}<br/>
                 <span className="text-text-muted text-[7px] mt-2 block">{agent.role}</span>
               </div>
               <div className="mt-6 text-[8px] font-ibm relative z-10 bg-bg-surface px-3 py-1 border border-border-subtle">ID: {agent.id}</div>
               
               {/* ID Badge Image Overlay */}
               <div className="absolute inset-0 bg-samurai-dark/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                 <div className="font-press text-[8px] text-desk-tan text-center leading-relaxed px-4">
                   Upload badge to<br/>/public/badge-{agent.id}.png
                 </div>
               </div>
               <img 
                 src={`/badge-${agent.id}.png`} 
                 alt="ID Badge" 
                 className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity z-30" 
                 onError={(e) => e.currentTarget.style.display = 'none'}
               />
            </div>
            
            <div className="bg-bg-raised border-2 border-border-subtle p-3">
              <div className="font-press text-[6px] text-text-muted mb-3 tracking-widest uppercase">Current Status</div>
              <span className={cn("badge w-full justify-center py-2", 
                agent.status === 'Running' ? 'badge-running' : 
                agent.status === 'Idle' ? 'badge-idle' : 
                agent.status === 'Queued' ? 'badge-queued' : 'badge-error'
              )}>
                {agent.status}
              </span>
            </div>
          </div>

          {/* Details Column */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="bg-bg-raised border-2 border-border-subtle p-5">
              <div className="font-press text-[8px] text-text-muted mb-4 tracking-widest uppercase border-b-2 border-border-subtle pb-3 flex justify-between items-center">
                <span>Current Task</span>
                <span className="text-accent-blue font-ibm text-xs normal-case">{agent.model}</span>
              </div>
              <div className="font-ibm text-sm text-text-primary mb-4 font-medium">{agent.task}</div>
              <div className="h-3 bg-border-subtle border border-border-strong relative overflow-hidden mb-3">
                {agent.status === 'Running' && (
                  <div className="h-full bg-accent-green progress-fill" style={{ width: `${agent.progress}%` }}></div>
                )}
              </div>
              <div className="flex justify-between font-ibm text-xs text-text-muted">
                <span>Progress: <span className="text-text-primary font-semibold">{agent.progress}%</span></span>
                <span>Latency: <span className="text-accent-amber font-semibold">{agent.latency}ms</span></span>
                <span>Tokens: <span className="text-accent-blue font-semibold">{agent.tokens}</span></span>
              </div>
            </div>

            <div className="bg-bg-raised border-2 border-border-subtle p-5 flex-1 flex flex-col min-h-[200px]">
              <div className="font-press text-[8px] text-text-muted mb-4 tracking-widest uppercase border-b-2 border-border-subtle pb-3">Execution Logs</div>
              <div className="flex-1 overflow-y-auto font-ibm text-xs text-text-secondary flex flex-col gap-3 pr-2">
                {agent.history.map((log: string, i: number) => (
                  <div key={i} className="flex gap-3 items-start">
                    <span className="text-text-muted shrink-0">[{new Date(Date.now() - (agent.history.length - i) * 5000).toLocaleTimeString()}]</span>
                    <span className="font-medium">{log}</span>
                  </div>
                ))}
                {agent.status === 'Running' && (
                  <div className="flex gap-3 items-start animate-pulse">
                    <span className="text-text-muted shrink-0">[{new Date().toLocaleTimeString()}]</span>
                    <span className="text-accent-green">Processing...</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AgentsPage() {
  const { state } = useAppContext();
  const agentsConfig = state.agents.map(agent => ({
    ...agent,
    contextLimit: agent.id === 'ceo' ? 200000 : 1000000,
    costCap: agent.id === 'ceo' ? 50 : 10,
    maxTasks: agent.id === 'ceo' ? 10 : 3,
    tools: agent.id === 'ceo' ? ['All Agent APIs', 'Task Planner'] : ['Brave Search API', 'web_fetch']
  }));

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto">
      <div className="border-b-4 border-border-strong pb-4 mb-2 flex justify-between items-end">
        <div>
          <h1 className="font-press text-lg text-text-primary tracking-widest mb-3">AGENT ROSTER</h1>
          <p className="font-ibm text-sm text-text-secondary">Configure models, tools, and limits for each specialized worker.</p>
        </div>
        <button className="btn btn-primary">+ DEPLOY NEW AGENT</button>
      </div>
      
      <div className="flex flex-col gap-8">
        {agentsConfig.map(agent => (
          <div key={agent.id} className="bg-bg-surface border-4 border-border-strong pixel-shadow flex flex-col md:flex-row">
            {/* Left Sidebar - Identity */}
            <div className="w-full md:w-64 bg-bg-raised border-b-4 md:border-b-0 md:border-r-4 border-border-strong p-6 flex flex-col items-center text-center shrink-0">
              <div className="w-20 h-20 bg-bear-mid border-4 border-bear-dark pixel-shadow-wood flex items-center justify-center text-4xl mb-4">
                {agent.avatar}
              </div>
              <div className="font-press text-[10px] text-text-primary mb-2 leading-relaxed">{agent.name}</div>
              <div className="font-press text-[7px] text-text-muted mb-4 tracking-widest">{agent.role}</div>
              <span className={cn("badge w-full justify-center py-2 mb-6", 
                agent.status === 'Running' ? 'badge-running' : 
                agent.status === 'Idle' ? 'badge-idle' : 
                agent.status === 'Queued' ? 'badge-queued' : 'badge-error'
              )}>
                {agent.status}
              </span>
              <div className="mt-auto w-full flex flex-col gap-3">
                <button className="btn btn-secondary w-full text-[7px]">VIEW LOGS</button>
                <button className="btn btn-danger w-full text-[7px]">PAUSE AGENT</button>
              </div>
            </div>

            {/* Right Content - Config */}
            <div className="flex-1 p-6 flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Model Selection */}
                <div>
                  <label className="font-press text-[7px] text-text-muted tracking-widest uppercase mb-2 block">LLM Model</label>
                  <select className="pixel-input w-full" defaultValue={agent.model}>
                    <option value="anthropic/claude-sonnet-4-5">anthropic/claude-sonnet-4-5</option>
                    <option value="google/gemini-flash-1.5">google/gemini-flash-1.5</option>
                    <option value="google/gemini-pro-1.5">google/gemini-pro-1.5</option>
                    <option value="deepseek/deepseek-coder">deepseek/deepseek-coder</option>
                  </select>
                </div>
                
                {/* Context Limit */}
                <div>
                  <label className="font-press text-[7px] text-text-muted tracking-widest uppercase mb-2 block">Context Limit (Tokens)</label>
                  <input type="number" className="pixel-input w-full" defaultValue={agent.contextLimit} />
                </div>

                {/* Cost Cap */}
                <div>
                  <label className="font-press text-[7px] text-text-muted tracking-widest uppercase mb-2 block">Daily Cost Cap ($)</label>
                  <input type="number" className="pixel-input w-full" defaultValue={agent.costCap} />
                </div>

                {/* Max Parallel Tasks */}
                <div>
                  <label className="font-press text-[7px] text-text-muted tracking-widest uppercase mb-2 block">Max Parallel Tasks</label>
                  <input type="number" className="pixel-input w-full" defaultValue={agent.maxTasks} />
                </div>
              </div>

              {/* Tools */}
              <div>
                <label className="font-press text-[7px] text-text-muted tracking-widest uppercase mb-3 block">Assigned Tools</label>
                <div className="flex flex-wrap gap-2">
                  {agent.tools.map((tool: string) => (
                    <div key={tool} className="bg-bg-primary border-2 border-border-subtle px-3 py-1.5 font-ibm text-xs text-text-secondary flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-accent-green"></div>
                      {tool}
                    </div>
                  ))}
                  <button className="bg-bg-raised border-2 border-dashed border-border-strong px-3 py-1.5 font-ibm text-xs text-text-muted hover:text-text-primary hover:border-bear-mid transition-colors cursor-pointer">
                    + ADD TOOL
                  </button>
                </div>
              </div>

              <div className="mt-auto pt-6 border-t-2 border-border-subtle flex justify-end">
                <button className="btn btn-primary">SAVE CONFIGURATION</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TaskQueuePage() {
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);
  const { state, sendMessage } = useAppContext();
  const mockTasks = state.tasks;

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto">
      <div className="border-b-4 border-border-strong pb-4 mb-2 flex justify-between items-end">
        <div>
          <h1 className="font-press text-lg text-text-primary tracking-widest mb-3">TASK QUEUE & HISTORY</h1>
          <p className="font-ibm text-sm text-text-secondary">Monitor, filter, and inspect agent execution traces.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => sendMessage('FLUSH_QUEUE')} className="btn btn-secondary text-[7px]">FLUSH QUEUE</button>
          <button className="btn btn-primary text-[7px]">+ NEW TASK</button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-bg-surface border-4 border-border-strong pixel-shadow p-4 flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label className="font-press text-[7px] text-text-muted tracking-widest uppercase mb-2 block">Filter by Agent</label>
          <select className="pixel-input">
            <option>ALL AGENTS</option>
            <option>CEO</option>
            <option>BEAR-1</option>
            <option>BEAR-2</option>
            <option>BEAR-3</option>
            <option>BEAR-4</option>
            <option>BEAR-5</option>
          </select>
        </div>
        <div className="flex-1 w-full">
          <label className="font-press text-[7px] text-text-muted tracking-widest uppercase mb-2 block">Status</label>
          <select className="pixel-input">
            <option>ALL STATUSES</option>
            <option>Running</option>
            <option>Queued</option>
            <option>Complete</option>
            <option>Error</option>
          </select>
        </div>
        <div className="flex-1 w-full">
          <label className="font-press text-[7px] text-text-muted tracking-widest uppercase mb-2 block">Search Tags</label>
          <input type="text" className="pixel-input" placeholder="e.g. #report" />
        </div>
        <button className="btn btn-secondary h-[42px] px-6 shrink-0">APPLY FILTERS</button>
      </div>

      {/* Table */}
      <div className="bg-bg-surface border-4 border-border-strong pixel-shadow flex flex-col overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Header */}
          <div className="bg-wood-brown grid grid-cols-12 gap-4 p-4 border-b-4 border-border-strong text-desk-tan font-press text-[7px] tracking-widest uppercase">
            <div className="col-span-2">Task ID</div>
            <div className="col-span-2">Agent</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1">Pri</div>
            <div className="col-span-2">Created</div>
            <div className="col-span-1">Lat</div>
            <div className="col-span-2">Tokens</div>
          </div>

          {/* Rows */}
          <div className="flex flex-col">
            {mockTasks.map(task => {
              const isExpanded = expandedTaskId === task.id;
              return (
                <div key={task.id} className="flex flex-col border-b-2 border-border-subtle last:border-b-0">
                  <div 
                    className={cn(
                      "grid grid-cols-12 gap-4 p-4 items-center font-ibm text-xs cursor-pointer transition-colors",
                      isExpanded ? "bg-bg-raised" : "hover:bg-bg-raised"
                    )}
                    onClick={() => setExpandedTaskId(isExpanded ? null : task.id)}
                  >
                    <div className="col-span-2 font-semibold text-text-primary">{task.id}</div>
                    <div className="col-span-2 text-text-secondary">{task.agent}</div>
                    <div className="col-span-2">
                      <span className={cn("badge w-full max-w-[100px] justify-center", 
                        task.status === 'Running' ? 'badge-running' : 
                        task.status === 'Idle' ? 'badge-idle' : 
                        task.status === 'Queued' ? 'badge-queued' : 
                        task.status === 'Complete' ? 'bg-accent-blue/15 text-accent-blue border-accent-blue' : 'badge-error'
                      )}>
                        {task.status}
                      </span>
                    </div>
                    <div className="col-span-1 text-text-muted">{task.priority}</div>
                    <div className="col-span-2 text-text-secondary">{task.createdAt}</div>
                    <div className="col-span-1 text-accent-amber font-semibold">{task.latency}</div>
                    <div className="col-span-2 text-accent-blue font-semibold flex justify-between items-center">
                      {task.tokens}
                      <span className="text-text-muted text-[10px]">{isExpanded ? '▼' : '▶'}</span>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="bg-bg-primary p-6 border-t-2 border-border-subtle flex flex-col gap-6">
                      <div>
                        <div className="font-press text-[7px] text-text-muted tracking-widest uppercase mb-2">Prompt / Instruction</div>
                        <div className="bg-bg-surface border-2 border-border-strong p-4 font-ibm text-sm text-text-primary">
                          {task.prompt}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <div className="font-press text-[7px] text-text-muted tracking-widest uppercase mb-2">Execution Trace</div>
                          <div className="bg-samurai-dark border-2 border-border-strong p-4 font-ibm text-xs text-desk-tan/80 h-48 overflow-y-auto flex flex-col gap-2">
                            {task.trace.length > 0 ? task.trace.map((step, i) => (
                              <div key={i} className={step.includes('ERROR') ? 'text-accent-red' : ''}>{step}</div>
                            )) : <div className="text-text-muted italic">No trace available yet.</div>}
                          </div>
                        </div>
                        <div>
                          <div className="font-press text-[7px] text-text-muted tracking-widest uppercase mb-2">Final Output</div>
                          <div className="bg-bg-surface border-2 border-border-strong p-4 font-ibm text-sm text-text-primary h-48 overflow-y-auto whitespace-pre-wrap">
                            {task.output}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex justify-end gap-3">
                        <button className="btn btn-secondary text-[7px]">COPY JSON</button>
                        {task.status === 'Error' && <button className="btn btn-primary text-[7px]">RETRY TASK</button>}
                        {task.status === 'Running' && <button className="btn btn-danger text-[7px]">KILL TASK</button>}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function LogsPage() {
  const [activeTab, setActiveTab] = useState<'ALL' | 'SYSTEM' | 'AGENTS' | 'ERRORS'>('ALL');
  const { state, sendMessage } = useAppContext();
  const mockLogs = state.logs;

  const filteredLogs = mockLogs.filter(log => {
    if (activeTab === 'ALL') return true;
    if (activeTab === 'SYSTEM') return log.source === 'SYSTEM';
    if (activeTab === 'AGENTS') return log.source !== 'SYSTEM';
    if (activeTab === 'ERRORS') return log.level === 'ERROR' || log.level === 'WARN';
    return true;
  });

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto h-full">
      <div className="border-b-4 border-border-strong pb-4 mb-2 flex justify-between items-end shrink-0">
        <div>
          <h1 className="font-press text-lg text-text-primary tracking-widest mb-3">SYSTEM LOGS</h1>
          <p className="font-ibm text-sm text-text-secondary">Real-time event stream from all agents and core services.</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary text-[7px]">EXPORT CSV</button>
          <button onClick={() => sendMessage('CLEAR_LOGS')} className="btn btn-primary text-[7px]">CLEAR LOGS</button>
        </div>
      </div>

      <div className="bg-samurai-dark border-4 border-border-strong pixel-shadow flex flex-col flex-1 min-h-[500px] overflow-hidden">
        {/* Log Toolbar */}
        <div className="bg-wood-brown p-3 border-b-4 border-border-strong flex justify-between items-center shrink-0">
          <div className="flex gap-2">
            {(['ALL', 'SYSTEM', 'AGENTS', 'ERRORS'] as const).map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "font-press text-[7px] tracking-widest px-3 py-2 border-2 transition-colors",
                  activeTab === tab 
                    ? "bg-bear-mid border-bear-dark text-desk-tan pixel-shadow-wood" 
                    : "bg-transparent border-transparent text-desk-tan/70 hover:bg-white/10"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 font-ibm text-xs text-desk-tan/80">
              <div className="w-2 h-2 bg-accent-green animate-pulse"></div>
              LIVE STREAM
            </div>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Grep logs..." 
                className="bg-samurai-dark border-2 border-border-strong px-3 py-1.5 font-ibm text-xs text-desk-tan outline-none focus:border-bear-mid placeholder:text-desk-tan/40 w-48"
              />
            </div>
          </div>
        </div>

        {/* Log Viewer */}
        <div className="flex-1 overflow-y-auto p-4 font-ibm text-xs flex flex-col gap-1">
          {filteredLogs.map(log => (
            <div key={log.id} className="flex gap-4 hover:bg-white/5 px-2 py-1 rounded-sm transition-colors group">
              <div className="text-desk-tan/40 shrink-0 w-24">[{log.time}]</div>
              <div className="shrink-0 w-20">
                <span className={cn(
                  "font-press text-[6px] px-1.5 py-0.5 border",
                  log.level === 'INFO' ? "text-accent-blue border-accent-blue/30 bg-accent-blue/10" :
                  log.level === 'WARN' ? "text-accent-amber border-accent-amber/30 bg-accent-amber/10" :
                  log.level === 'ERROR' ? "text-accent-red border-accent-red/30 bg-accent-red/10" :
                  "text-desk-tan/60 border-desk-tan/20 bg-desk-tan/5"
                )}>
                  {log.level}
                </span>
              </div>
              <div className="text-bear-light font-semibold shrink-0 w-20">{log.source}</div>
              <div className={cn(
                "flex-1",
                log.level === 'ERROR' ? "text-accent-red" :
                log.level === 'WARN' ? "text-accent-amber" :
                "text-desk-tan/90"
              )}>
                {log.message}
              </div>
            </div>
          ))}
          
          {/* Blinking Cursor */}
          <div className="flex gap-4 px-2 py-1 mt-2">
            <div className="w-2 h-4 bg-desk-tan/50 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
  const { state } = useAppContext();
  const { stats, agents } = state;

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto relative">
      {selectedAgentId && (
        <AgentModal 
          agent={agents.find(a => a.id === selectedAgentId)} 
          onClose={() => setSelectedAgentId(null)} 
        />
      )}

      {/* Header Image Area */}
      <div className="border-4 border-samurai-dark pixel-shadow bg-floor-blue relative aspect-video overflow-hidden flex flex-col group">
        <img 
          src="/office-bg.png" 
          alt="Office Floor" 
          className="absolute inset-0 w-full h-full object-cover opacity-90"
          onError={(e) => {
            // Hide the broken image icon
            e.currentTarget.style.display = 'none';
            // Show the fallback message
            document.getElementById('missing-image-fallback')?.classList.remove('hidden');
            document.getElementById('missing-image-fallback')?.classList.add('flex');
          }}
        />
        
        {/* Missing Image Fallback Message */}
        <div id="missing-image-fallback" className="hidden absolute inset-0 bg-samurai-dark/90 flex-col items-center justify-center z-20 text-center p-6">
          <div className="text-6xl mb-4">🖼️</div>
          <div className="font-press text-desk-tan text-[10px] leading-relaxed tracking-widest">
            IMAGE NOT FOUND<br/><br/>
            <span className="text-accent-amber">Please upload the office image to:</span><br/>
            <span className="text-accent-green">/public/office-bg.png</span><br/><br/>
            <span className="text-text-muted text-[8px]">Drag and drop the image into the file explorer on the left.</span>
          </div>
        </div>

        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSJ0cmFuc3BhcmVudCI+PC9yZWN0Pgo8cGF0aCBkPSJNMCAwTDggOFoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIj48L3BhdGg+CjxwYXRoIGQ9Ik04IDBMMCA4WiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiPjwvcGF0aD4KPC9zdmc+')] opacity-30 pointer-events-none"></div>
        
        {/* Hotspots */}
        {agents.map(agent => (
          <button
            key={agent.id}
            className="absolute border-2 border-transparent hover:border-accent-green hover:bg-accent-green/20 transition-colors cursor-pointer z-10 flex items-center justify-center group/hotspot"
            style={{ 
              top: agent.hotspot.top, 
              left: agent.hotspot.left, 
              width: agent.hotspot.width, 
              height: agent.hotspot.height 
            }}
            onClick={() => setSelectedAgentId(agent.id)}
          >
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-bg-surface border-2 border-border-strong px-2 py-1 font-press text-[6px] opacity-0 group-hover/hotspot:opacity-100 transition-opacity whitespace-nowrap pointer-events-none pixel-shadow-sm text-text-primary">
              {agent.name}
            </div>
          </button>
        ))}

        <div className="absolute bottom-4 left-4 bg-bear-dark border-2 border-samurai-dark px-4 py-2 text-desk-tan font-press text-[8px] tracking-widest pixel-shadow-wood pointer-events-none">
          LIVE FEED: SECTOR_01 (CEO_OFFICE)
        </div>
        <div className="absolute top-4 right-4 bg-accent-red/20 border-2 border-accent-red px-3 py-1.5 text-accent-red font-press text-[8px] tracking-widest flex items-center gap-2 pointer-events-none">
          <div className="w-2 h-2 bg-accent-red rounded-full animate-pulse"></div>
          RECORDING
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map(s => (
          <StatsCard key={s.title} title={s.title} value={s.value} valueColor={s.color} />
        ))}
      </div>

      {/* Agent Grid */}
      <div>
        <div className="flex justify-between items-end mb-4 border-b-2 border-border-subtle pb-2">
          <div className="font-press text-[10px] text-text-muted tracking-[0.15em] uppercase flex items-center gap-3">
            <span className="text-bear-mid text-xs">▶</span> LIVE AGENT STATUS
          </div>
          <div className="flex gap-4 items-center">
            <div className="font-ibm text-xs text-text-secondary font-semibold">
              GLOBAL QUEUE: <span className="text-text-primary">14 TASKS</span>
            </div>
            <button className="btn btn-secondary text-[6px] py-1.5 px-2">REFRESH</button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map(agent => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="flex h-screen bg-bg-primary p-4 md:p-6 font-ibm text-text-primary">
          <div className="flex w-full h-full border-2 border-border-strong pixel-shadow bg-bg-surface overflow-hidden">
            <Sidebar />
            <div className="flex flex-col flex-1 overflow-hidden bg-bg-surface">
              <TopBar />
              <main className="flex-1 overflow-auto p-4 md:p-6">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/agents" element={<AgentsPage />} />
                  <Route path="/queue" element={<TaskQueuePage />} />
                  <Route path="/logs" element={<LogsPage />} />
                  <Route path="*" element={<div className="p-8 font-press text-sm text-text-muted">PAGE NOT FOUND</div>} />
                </Routes>
              </main>
            </div>
          </div>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
