import { useState } from 'react';
import Landing from './components/Landing.jsx';
import Tracker from './components/Tracker.jsx';

export default function App() {
  const [view, setView] = useState('landing');

  if (view === 'app') {
    return <Tracker onBack={() => setView('landing')} />;
  }
  return <Landing onStart={() => setView('app')} />;
}
