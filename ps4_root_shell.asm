; ps4_root_shell.asm
; Assembled for x86-64 Little Endian
; Target: PS4 Kernel (kern)

section .text
global _start

_start:
    ; 1. Disable Write Protection (CR0 register)
    mov rax, cr0
    and rax, 0xFFFBFFFFh  ; Clear bit 16 (WP bit)
    mov cr0, rax

    ; 2. Find the 'sysctl' function to change permissions
    mov rdi, 0xFFFFFFFF80000000 ; Base kernel address (example)
    call find_sysctl

    ; 3. Execute shellcode to spawn /usr/bin/ps4shell
    mov rax, 0x1B           ; sys_execve syscall number
    syscall                 ; Trigger kernel execution

    ; 4. Re-enable Write Protection
    mov rax, cr0
    or rax, 0x10000         ; Set bit 16 (WP bit)
    mov cr0, rax

find_sysctl:
    ; Simple stub to locate the sysctl handler
    ret