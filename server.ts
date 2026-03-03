import express from 'express';
import { createServer as createViteServer } from 'vite';
import http from 'http';
import { WebSocketServer, WebSocket } from 'ws';

async function startServer() {
  const app = express();
  const server = http.createServer(app);
  const wss = new WebSocketServer({ server });
  const PORT = 3000;

  // In-memory state
  let state = {
    stats: [
      { title: "TOTAL TOKENS", value: "1,248,502", color: "text-accent-blue" },
      { title: "AVG LATENCY", value: "342ms", color: "text-accent-amber" },
      { title: "ACTIVE AGENTS", value: "06", color: "text-accent-green" },
      { title: "UPTIME", value: "99.9%", color: "text-text-primary" },
    ],
    agents: [
      { 
        id: 'ceo', name: 'BIG BOPPA', role: 'CEO', avatar: '🗡', status: 'Running', 
        task: 'Routing incoming tasks...', progress: 100, tokens: '12.4k', latency: '450', lastHeartbeat: '2s ago',
        model: 'anthropic/claude-sonnet-4-5', history: ['Routed task #102 to BEAR-2', 'Approved PR #45', 'Sent broadcast message'],
        hotspot: { top: '30%', left: '84%', width: '8%', height: '35%' }
      },
      { 
        id: 'bear-1', name: 'LEE GRIZ', role: 'SALES', avatar: '🐻', status: 'Running', 
        task: 'Searching Brave API for AI news', progress: 68, tokens: '4.8k', latency: '820', lastHeartbeat: '1s ago',
        model: 'google/gemini-flash-1.5', history: ['Queried Brave Search', 'Parsed 5 articles', 'Generating summary'],
        hotspot: { top: '13%', left: '35%', width: '8%', height: '20%' }
      },
      { 
        id: 'bear-2', name: 'MIKE BLACK', role: 'RESEARCH', avatar: '🐻', status: 'Idle', 
        task: 'Awaiting assignment', progress: 0, tokens: '0', latency: '-', lastHeartbeat: '5s ago',
        model: 'deepseek/deepseek-coder', history: ['Completed task #101', 'Entering idle state'],
        hotspot: { top: '17%', left: '63%', width: '8%', height: '20%' }
      },
      { 
        id: 'bear-3', name: 'LARS POL', role: 'OPS - MARKETING', avatar: '🐻', status: 'Queued', 
        task: 'Drafting weekly report', progress: 0, tokens: '0', latency: '-', lastHeartbeat: '12s ago',
        model: 'anthropic/claude-sonnet-4-5', history: ['Task queued by CEO', 'Loading context from Supabase'],
        hotspot: { top: '36%', left: '9%', width: '8%', height: '20%' }
      },
      { 
        id: 'bear-4', name: 'BENNY BROWN', role: 'CONTENT', avatar: '🐻', status: 'Running', 
        task: 'Processing SQLite task history', progress: 34, tokens: '28.1k', latency: '1200', lastHeartbeat: '0s ago',
        model: 'google/gemini-pro-1.5', history: ['Executing SQL query', 'Formatting results to CSV'],
        hotspot: { top: '54%', left: '29%', width: '8%', height: '20%' }
      },
      { 
        id: 'bear-5', name: 'BEAR-5_OPS', role: 'OPS', avatar: '🐻', status: 'Error', 
        task: 'Docker API connection failed', progress: 15, tokens: '120', latency: '50', lastHeartbeat: '45s ago',
        model: 'google/gemini-flash-1.5', history: ['Attempting to connect to Docker socket', 'Connection refused', 'Retrying (3/3)'],
        hotspot: { top: '68%', left: '50%', width: '8%', height: '20%' }
      },
    ],
    tasks: [
      {
        id: 'TSK-8902', agent: 'BEAR-4', status: 'Running', priority: 8, createdAt: '10:42:05 AM', latency: '-', tokens: '12.4k',
        prompt: 'Analyze the Q3 sales data from SQLite and generate a summary chart.',
        trace: ['[10:42:06] Querying SQLite table "sales_q3"...', '[10:42:08] Extracted 4,502 rows.', '[10:42:09] Formatting data for Recharts...'],
        output: 'Processing...'
      },
      {
        id: 'TSK-8901', agent: 'BEAR-1', status: 'Complete', priority: 5, createdAt: '10:35:12 AM', latency: '4.2s', tokens: '8.1k',
        prompt: 'Search Brave for recent news on "Agentic Workflows" and summarize top 3 articles.',
        trace: ['[10:35:12] Calling Brave Search API: "Agentic Workflows"', '[10:35:14] Fetched 3 articles. Parsing content...', '[10:35:16] Generating summary using google/gemini-flash-1.5...'],
        output: '1. AutoGPT releases new framework...\n2. Enterprise adoption of AI agents rises 40%...\n3. LangChain introduces LangGraph...'
      }
    ],
    logs: [
      { id: 1, time: new Date().toLocaleTimeString(), source: 'SYSTEM', level: 'INFO', message: 'WebSocket server initialized on port 3000' }
    ]
  };

  let logIdCounter = 2;

  // Broadcast helper
  const broadcast = (type: string, payload: any) => {
    const msg = JSON.stringify({ type, payload });
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(msg);
      }
    });
  };

  // Simulation loop: update progress, add logs
  setInterval(() => {
    let stateChanged = false;

    // Simulate agent progress
    state.agents = state.agents.map(agent => {
      if (agent.status === 'Running' && agent.id !== 'ceo') {
        stateChanged = true;
        const newProgress = Math.min(100, agent.progress + Math.floor(Math.random() * 15));
        
        if (newProgress === 100 && agent.progress < 100) {
          // Agent finished a task
          state.logs.unshift({
            id: logIdCounter++,
            time: new Date().toLocaleTimeString(),
            source: agent.id.toUpperCase(),
            level: 'INFO',
            message: `Completed current task successfully.`
          });
          return { ...agent, progress: 100, status: 'Idle', task: 'Awaiting assignment' };
        }
        
        // Randomly add a log for running agents
        if (Math.random() > 0.7) {
          state.logs.unshift({
            id: logIdCounter++,
            time: new Date().toLocaleTimeString(),
            source: agent.id.toUpperCase(),
            level: 'DEBUG',
            message: `Processing chunk... [${newProgress}%]`
          });
        }
        
        return { ...agent, progress: newProgress, lastHeartbeat: '0s ago' };
      }
      
      // Update heartbeats
      const hb = parseInt(agent.lastHeartbeat) || 0;
      return { ...agent, lastHeartbeat: `${hb + 2}s ago` };
    });

    // Keep logs array manageable
    if (state.logs.length > 100) {
      state.logs = state.logs.slice(0, 100);
    }

    if (stateChanged) {
      broadcast('STATE_UPDATE', state);
    }
  }, 2000);

  wss.on('connection', (ws) => {
    console.log('Client connected to WebSocket');
    ws.send(JSON.stringify({ type: 'INIT', payload: state }));
    
    ws.on('message', (message) => {
      try {
        const data = JSON.parse(message.toString());
        if (data.type === 'FLUSH_QUEUE') {
          state.tasks = [];
          state.logs.unshift({ id: logIdCounter++, time: new Date().toLocaleTimeString(), source: 'SYSTEM', level: 'WARN', message: 'Task queue flushed by user.' });
          broadcast('STATE_UPDATE', state);
        } else if (data.type === 'CLEAR_LOGS') {
          state.logs = [];
          broadcast('STATE_UPDATE', state);
        }
      } catch (e) {
        console.error('Failed to parse WS message', e);
      }
    });
  });

  // API routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', activeConnections: wss.clients.size });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
