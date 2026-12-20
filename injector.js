// injector.js - Universal Payload Generator
class PayloadInjector {
    constructor() {
        this.firmware = '14.04';
        this.logs = [];
    }

    log(msg) {
        const consoleDiv = document.getElementById('logConsole');
        if (consoleDiv) {
            consoleDiv.innerHTML += `<div>> ${msg}</div>`;
            consoleDiv.scrollTop = consoleDiv.scrollHeight;
        }
        console.log(msg);
    }

    setFirmware(fw) {
        this.firmware = fw;
        this.log(`Target FW: ${fw}`);
        
        // Update badge
        const badge = document.getElementById('detectedFw');
        if (badge) badge.innerText = `Target: ${fw}`;
    }

    generateShellcode() {
        this.log("Generating Shellcode...");
        // Create a larger buffer for more robustness
        const shellcode = new Uint8Array(0x2000); 
        
        // NOP Sled for stability
        for (let i = 0; i < 0x2000; i += 4) {
            shellcode[i] = 0x90; 
        }

        // Dynamic Opcode based on FW
        let opcode = 0xE9; // JMP
        if (this.firmware.startsWith('1.')) opcode = 0xE8; // CALL for older versions
        
        shellcode[0] = opcode;
        this.log(`Opcode generated: 0x${opcode.toString(16).toUpperCase()}`);
        
        return shellcode;
    }

    createExploitObject(shellcode) {
        this.log("Creating Heap Spray Objects...");
        const obj = {};
        
        // Define getter to trigger allocation
        Object.defineProperty(obj, 'payload', { 
            get: () => shellcode 
        });

        // Return the object and its key for the exploit to use
        return { obj, key: 'payload' };
    }
}

// Global instance
const jbEngine = new PayloadInjector();