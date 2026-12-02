import React from 'react';

export default function EmptyView() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <img src={`${process.env.PUBLIC_URL}/images/gif/no_result.webp`} alt="No Results" style={{ width: '100%', maxWidth: '500px' }} />
    </div>
  );
}
