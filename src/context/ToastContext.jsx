import React, { createContext, useContext, useState, useCallback } from 'react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, message, type, exiting: false }])
    setTimeout(() => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
      )
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, 300)
    }, 3000)
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer toasts={toasts} />
    </ToastContext.Provider>
  )
}

function ToastContainer({ toasts }) {
  if (!toasts.length) return null
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>
  )
}

function Toast({ toast }) {
  const borderColor = {
    success: 'border-l-[#10b981]',
    error: 'border-l-[#ef4444]',
    info: 'border-l-[#4f46e5]',
  }[toast.type]

  const icon = {
    success: '✅',
    error: '❌',
    info: 'ℹ️',
  }[toast.type]

  const progressColor = {
    success: 'bg-[#10b981]',
    error: 'bg-[#ef4444]',
    info: 'bg-[#4f46e5]',
  }[toast.type]

  return (
    <div
      className={`pointer-events-auto bg-white rounded-xl shadow-2xl border-l-4 ${borderColor} min-w-72 max-w-sm overflow-hidden ${
        toast.exiting ? 'toast-exit' : 'toast-enter'
      }`}
    >
      <div className="px-4 py-3 flex items-start gap-3">
        <span className="text-base flex-shrink-0 mt-0.5">{icon}</span>
        <p className="text-sm font-medium text-gray-800 flex-1">{toast.message}</p>
      </div>
      <div className="h-0.5 bg-gray-100">
        <div className={`h-full ${progressColor} progress-shrink`} />
      </div>
    </div>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
