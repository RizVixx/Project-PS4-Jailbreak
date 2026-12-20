-- ps4_game_hack.lua (Complete)
local base_address = 0x12345678 -- Example offset
local hack_enabled = false

function toggle_hack()
    hack_enabled = not hack_enabled
    if hack_enabled then
        print("[Lua] Hack ENABLED: Infinite Money")
        -- Hook into the update loop
        hook_update(hack_loop)
    else
        print("[Lua] Hack DISABLED")
        unhook_update()
    end
end

function hack_loop()
    if hack_enabled then
        local current_val = memory.read_u32(base_address)
        if current_val < 999999 then
            memory.write_u32(base_address, 999999)
        end
    end
end

-- Error handling for dynamic offsets
function find_offset()
    local scan_result = memory.scan("xx ?? xx", 0x00000000, 0xFFFFFFFF)
    if scan_result then
        base_address = scan_result
        print("[Lua] Offset found: " .. string.format("0x%X", base_address))
    else
        print("[Lua] Scan failed. Retrying...")
        os.sleep(1000)
        find_offset()
    end
end