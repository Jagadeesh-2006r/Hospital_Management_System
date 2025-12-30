// Simple notification system
const NotificationSystem = (function() {
  let container = null;

  function init() {
    if (container) return;
    
    container = document.createElement('div');
    container.className = 'notifications';
    container.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 1000;
      display: flex;
      flex-direction: column;
      gap: 8px;
      pointer-events: none;
    `;
    document.body.appendChild(container);
  }

  function show(message, type = 'success', duration = 3000) {
    init();
    
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    const styles = {
      success: 'background: var(--success); color: white;',
      error: 'background: var(--danger); color: white;',
      warning: 'background: var(--warning); color: white;',
      info: 'background: var(--accent); color: white;'
    };
    
    notification.style.cssText = `
      ${styles[type] || styles.success}
      padding: 12px 16px;
      border-radius: var(--radius-sm);
      font-size: 14px;
      font-weight: 500;
      box-shadow: var(--shadow-medium);
      transform: translateX(100%);
      transition: transform 0.3s ease;
      pointer-events: auto;
      max-width: 300px;
    `;
    
    container.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
      notification.style.transform = 'translateX(0)';
    });
    
    // Auto remove
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, duration);
  }

  return {
    success: (message, duration) => show(message, 'success', duration),
    error: (message, duration) => show(message, 'error', duration),
    warning: (message, duration) => show(message, 'warning', duration),
    info: (message, duration) => show(message, 'info', duration)
  };
})();

// Make it globally available
window.NotificationSystem = NotificationSystem;