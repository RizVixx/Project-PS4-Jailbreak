// main.js
let worker;

function startJB() {
    const btn = document.getElementById('jbBtn');
    const status = document.getElementById('status');
    const progContainer = document.getElementById('progContainer');
    const progBar = document.getElementById('progBar');
    const fwSelect = document.getElementById('fwSelect');
    const logConsole = document.getElementById('logConsole');

    if (btn.disabled) return;
    btn.disabled = true;
    btn.innerText = "INITIALIZING...";
    status.innerText = "Starting Worker...";
    progContainer.style.display = 'block';
    progBar.style.width = '0%';
    logConsole.innerHTML = '';

    // Get selected firmware
    let fw = fwSelect.value;
    if (fw === 'auto') {
        fw = detectFirmware();
    }

    // Update badge
    document.getElementById('detectedFw').innerText = `Target: ${fw}`;

    // Initialize Worker
    worker = new Worker('exploit-worker.js');
    
    worker.onmessage = function(e) {
        if (e.data.type === 'log') {
            logConsole.innerHTML += `<div>${e.data.message}</div>`;
            logConsole.scrollTop = logConsole.scrollHeight;
        } else if (e.data.type === 'success') {
            status.innerText = "Triggered! Waiting for PS4...";
            progBar.style.width = '100%';
            
            // Notify server
            fetch(`http://${location.hostname}:8080/callback`, { mode: 'no-cors' }).catch(() => {});

            // Wait a moment then redirect
            setTimeout(() => {
                window.location.href = `http://${location.hostname}:9000`;
            }, 1500);

        } else if (e.data.type === 'error') {
            status.innerText = "Error: " + e.data.error;
            btn.disabled = false;
            btn.innerText = "TRY AGAIN";
            progBar.style.background = '#ff4444';
        }
    };

    // Start the worker
    worker.postMessage({ firmware: fw });

    // Visual progress simulation
    let width = 0;
    const interval = setInterval(() => {
        if (width >= 90) clearInterval(interval);
        else width += 5;
        progBar.style.width = width + '%';
    }, 100);
}

function detectFirmware() {
    const ua = navigator.userAgent;
    if (ua.includes('PS4')) {
        return '14.04';
    }
    return '14.04';
}