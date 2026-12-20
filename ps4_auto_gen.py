# ps4_auto_gen.py
import struct
import os

def generate_shellcode(firmware_version):
    """Generates a simple NOP sled + JMP instruction based on FW."""
    print(f"[AutoGen] Generating shellcode for FW {firmware_version}")
    
    # Create a 1KB NOP sled
    shellcode = b'\x90' * 1000
    
    # Add a simple exit syscall for testing
    # sys_exit(0) on x86_64 Linux
    shellcode += struct.pack('<I', 0xb8000000) # mov eax, 0
    shellcode += struct.pack('<I', 0x05b80000) # syscall
    
    return shellcode

def detect_ps4_fw():
    """Simulates detecting the PS4 firmware via HTTP headers."""
    user_agent = "PlayStation/4.00 (CFNetwork/..." 
    if "14.04" in user_agent:
        return "14.04"
    elif "14.05" in user_agent:
        return "14.05"
    else:
        return "Unknown"

if __name__ == "__main__":
    fw = detect_ps4_fw()
    sc = generate_shellcode(fw)
    
    # Save to binary file for the C bridge to use
    with open("payload.bin", "wb") as f:
        f.write(sc)
    
    print(f"[AutoGen] Saved payload.bin ({len(sc)} bytes)")