import React, { useEffect } from 'react';
import EditorialPortfolio from './components/editorial/EditorialPortfolio';
import { analytics } from './analytics';
export default function App(){useEffect(()=>{analytics.pageView()},[]);return <EditorialPortfolio/>}
