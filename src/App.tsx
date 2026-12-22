import React, { useEffect } from 'react';
import FounderPortfolio from './components/founder/FounderPortfolio';
import { analytics } from './analytics';

export default function App() {
  useEffect(() => { analytics.pageView(); }, []);
  return <FounderPortfolio />;
}
