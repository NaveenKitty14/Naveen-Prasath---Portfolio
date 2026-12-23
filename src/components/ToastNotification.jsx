import React, { memo } from 'react';
import { Icon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';

export const ToastNotification = memo(function ToastNotification() {
  const { toast } = usePortfolio();
  return (
    <div id="contactToast" className={`contact-toast-notification${toast.visible ? ' show' : ''}`} role="status" aria-live="polite">
      <span className="toast-icon"><Icon name="check" /></span>
      <span className="toast-message" id="toastMessage">{toast.message}</span>
    </div>
  );
});
