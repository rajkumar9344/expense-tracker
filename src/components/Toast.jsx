import React from 'react'

function Icon({ type }){
  if(type === 'success'){
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 6L9 17l-5-5" stroke="#0b3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
  if(type === 'error'){
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 6L6 18M6 6l12 12" stroke="#b00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke="#2b6" strokeWidth="1.5"/>
    </svg>
  )
}

export default function Toast({ toast }) {
  if (!toast) return null
  const cls = `toast ${toast.type || 'info'}`
  return (
    <div className={cls} role="status" aria-live="polite">
      <div className="toast-inner">
        <span className="toast-icon"><Icon type={toast.type} /></span>
        <span className="toast-text">{toast.text}</span>
      </div>
    </div>
  )
}
