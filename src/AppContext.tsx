import React, { createContext, useContext, useEffect, useState } from 'react';

export type AppState = {
  stats: any[];
  agents: any[];
  tasks: any[];
  logs: any[];
};

interface AppContextType {
  state: AppState;
  connected: boolean;
  sendMessage: (type: string, payload?: any) => void;
}

const defaultState: AppState = {
  stats: [],
  agents: [],
  tasks: [],
  logs: []
};

const AppContext = createContext<AppContextType>({
  state: defaultState,
  connected: false,
  sendMessage: () => {}
});

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(defaultState);
  const [connected, setConnected] = useState(false);
  const [ws, setWs] = useState<WebSocket | null>(null);

  useEffect(() => {
    // Connect to WebSocket on the same host/port
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}`;
    
    const socket = new WebSocket(wsUrl);
    
    socket.onopen = () => {
      console.log('Connected to WebSocket');
      setConnected(true);
    };
    
    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'INIT' || data.type === 'STATE_UPDATE') {
          setState(data.payload);
        }
      } catch (e) {
        console.error('Failed to parse WS message', e);
      }
    };
    
    socket.onclose = () => {
      console.log('Disconnected from WebSocket');
      setConnected(false);
    };

    setWs(socket);

    return () => {
      socket.close();
    };
  }, []);

  const sendMessage = (type: string, payload?: any) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type, payload }));
    }
  };

  return (
    <AppContext.Provider value={{ state, connected, sendMessage }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
