import React from 'react';
import { ENABLE_PREVIEW_CONFIG } from './config';
import { PreviewControlDrawer } from './PreviewControlDrawer';

export const PreviewConfigModule: React.FC = () => {
  if (!ENABLE_PREVIEW_CONFIG) return null;
  return React.createElement(PreviewControlDrawer);
};

export { ENABLE_PREVIEW_CONFIG };
