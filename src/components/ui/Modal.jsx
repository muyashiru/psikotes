import React from 'react';
import { Button } from './Button';
import { X } from 'lucide-react';

export const Modal = ({ isOpen, title, children, onClose, onConfirm, confirmText = "Ya, Lanjutkan", cancelText = "Batal", variant = "primary" }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Dialog */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-5 text-slate-600">
          {children}
        </div>
        
        <div className="flex items-center justify-end gap-3 p-5 border-t border-slate-100 bg-slate-50">
          <Button variant="ghost" onClick={onClose} className="text-slate-600">
            {cancelText}
          </Button>
          <Button variant={variant} onClick={onConfirm}>
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
};
