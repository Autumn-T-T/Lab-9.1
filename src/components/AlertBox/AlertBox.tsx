// src/components/AlertBox/AlertBox.tsx
import React from 'react';
import type { AlertBoxProps } from '../../types';

export const AlertBox: React.FC<AlertBoxProps> = ({
  type,
  message,
  onClose,
  children,
}) => {
  const colors: Record<string, { bg: string; border: string; text: string }> = {
    success: { bg: '#d4edda', border: '#28a745', text: '#155724' },
    error: { bg: '#f8d7da', border: '#dc3545', text: '#721c24' },
    warning: { bg: '#fff3cd', border: '#ffc107', text: '#856404' },
    info: { bg: '#d1ecf1', border: '#17a2b8', text: '#0c5460' },
  };

  const style = {
    backgroundColor: colors[type].bg,
    borderLeft: `5px solid ${colors[type].border}`,
    color: colors[type].text,
    padding: '12px',
    borderRadius: '4px',
    marginBottom: '10px',
  };

  return (
    <div style={style}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>{message}</span>
        {onClose && (
          <button onClick={onClose} style={{ marginLeft: '10px', cursor: 'pointer' }}>
            ×
          </button>
        )}
      </div>
      {children && <div style={{ marginTop: '8px', fontSize: '0.85rem' }}>{children}</div>}
    </div>
  );
};