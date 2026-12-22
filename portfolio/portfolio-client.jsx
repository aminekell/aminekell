import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { Portfolio } from './portfolio.jsx';

hydrateRoot(document.getElementById('root'), <Portfolio />);
