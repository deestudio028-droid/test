// NodeStatic Client JavaScript Logic

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const statusBadgeText = document.getElementById('status-text');
  const serverStatusBadge = document.getElementById('server-status-badge');
  const latencyMetric = document.getElementById('metric-latency');

  const counterValue = document.getElementById('counter-value');
  const btnIncrement = document.getElementById('btn-increment');
  const btnDecrement = document.getElementById('btn-decrement');
  const btnReset = document.getElementById('btn-reset');

  const btnFetchApi = document.getElementById('btn-fetch-api');
  const btnCheckApi = document.getElementById('btn-check-api');
  const apiOutputBox = document.getElementById('api-output-box');

  const copyCmdBtn = document.getElementById('copy-cmd-btn');
  const copyBtnText = document.getElementById('copy-btn-text');

  // State Variables
  let count = 0;

  // 1. Initial Health Check
  async function checkServerStatus() {
    const startTime = performance.now();
    try {
      const response = await fetch('/api/status');
      const endTime = performance.now();
      const latency = Math.round(endTime - startTime);

      if (response.ok) {
        statusBadgeText.textContent = 'Server Online';
        if (latencyMetric) {
          latencyMetric.textContent = `${latency}ms`;
        }
      } else {
        throw new Error(`HTTP ${response.status}`);
      }
    } catch (err) {
      statusBadgeText.textContent = 'Static Preview Mode';
      if (serverStatusBadge) {
        serverStatusBadge.style.borderColor = 'rgba(245, 158, 11, 0.3)';
        serverStatusBadge.style.color = '#f59e0b';
        const dot = serverStatusBadge.querySelector('.pulse-dot');
        if (dot) dot.style.backgroundColor = '#f59e0b';
      }
    }
  }

  checkServerStatus();

  // 2. Client Counter Widget
  function updateCounterDisplay() {
    counterValue.textContent = count;
    // Animate scale briefly on change
    counterValue.style.transform = 'scale(1.2)';
    setTimeout(() => {
      counterValue.style.transform = 'scale(1.0)';
    }, 150);
  }

  if (btnIncrement) {
    btnIncrement.addEventListener('click', () => {
      count++;
      updateCounterDisplay();
    });
  }

  if (btnDecrement) {
    btnDecrement.addEventListener('click', () => {
      count--;
      updateCounterDisplay();
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      count = 0;
      updateCounterDisplay();
      showToast('Counter has been reset.');
    });
  }

  // 3. Live API Fetching Demo
  async function handleFetchApi() {
    apiOutputBox.innerHTML = '<div class="placeholder-text"><i class="fa-solid fa-spinner fa-spin"></i> Fetching data from Express...</div>';
    
    try {
      const response = await fetch('/api/status');
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      
      apiOutputBox.innerHTML = `<pre><code>${JSON.stringify(data, null, 2)}</code></pre>`;
      showToast('Successfully retrieved API response!');
    } catch (error) {
      const fallbackData = {
        status: 'demo-mode',
        message: 'Static HTML served directly without server process',
        timestamp: new Date().toISOString(),
        note: 'Start server via "npm start" for active backend API'
      };
      apiOutputBox.innerHTML = `<pre><code>${JSON.stringify(fallbackData, null, 2)}</code></pre>`;
      showToast('Loaded demo API payload.');
    }
  }

  if (btnFetchApi) {
    btnFetchApi.addEventListener('click', handleFetchApi);
  }

  if (btnCheckApi) {
    btnCheckApi.addEventListener('click', () => {
      document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
      handleFetchApi();
    });
  }

  // 4. Copy Command Box
  if (copyCmdBtn) {
    copyCmdBtn.addEventListener('click', () => {
      const commands = `npm install\nnpm start`;
      navigator.clipboard.writeText(commands).then(() => {
        copyBtnText.textContent = 'Copied!';
        showToast('Commands copied to clipboard!');
        setTimeout(() => {
          copyBtnText.textContent = 'Copy';
        }, 2000);
      }).catch(() => {
        showToast('Failed to copy to clipboard.');
      });
    });
  }

  // 5. Toast Notification System
  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #10b981;"></i> <span>${message}</span>`;
    
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
});
