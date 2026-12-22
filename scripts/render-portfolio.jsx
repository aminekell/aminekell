import React from 'react';
import { renderToString } from 'react-dom/server';
import { Portfolio } from '../portfolio/portfolio.jsx';

export const markup = renderToString(<Portfolio />);
