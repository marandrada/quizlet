import './assets/main.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import FlashCard from '@/components/FlashCard';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FlashCard />
  </StrictMode>
);
