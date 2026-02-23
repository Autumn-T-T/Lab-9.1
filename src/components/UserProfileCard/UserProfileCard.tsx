// src/components/UserProfileCard/UserProfileCard.tsx
import React from 'react';
import type { UserProfileCardProps } from '../../types';

export const UserProfileCard: React.FC<UserProfileCardProps> = ({
  user,
  showEmail = false,
  showRole = false,
  onEdit,
  children,
}) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '6px',
      padding: '12px',
      maxWidth: '300px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {user.avatarUrl && <img src={user.avatarUrl} alt={user.name} style={{ width: '50px', height: '50px', borderRadius: '50%' }} />}
        <div>
          <h2 style={{ margin: 0 }}>{user.name}</h2>
          {showEmail && <div style={{ fontSize: '0.85rem', color: '#555' }}>{user.email}</div>}
          {showRole && <div style={{ fontSize: '0.85rem', color: '#777' }}>{user.role}</div>}
        </div>
      </div>

      {children && <div style={{ marginTop: '8px' }}>{children}</div>}

      {onEdit && (
        <button
          onClick={() => onEdit(user.id)}
          style={{
            marginTop: '10px',
            padding: '6px 12px',
            cursor: 'pointer',
            border: 'none',
            backgroundColor: '#007bff',
            color: '#fff',
            borderRadius: '4px',
          }}
        >
          Edit Profile
        </button>
      )}
    </div>
  );
};