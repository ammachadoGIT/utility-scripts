"""Set BeatStep (1st edition) pads 1-8 to CC 102-109, off 0, on 127, gate.

python beatstep_setup.py        changes working memory only
python beatstep_setup.py 16     also stores to memory 16 (overwrites it)
"""
import sys
import time

import mido

bank = int(sys.argv[1]) if len(sys.argv) > 1 else None
if bank is not None and not 1 <= bank <= 16:
    raise SystemExit("Memory must be 1-16")

names = mido.get_output_names()
port = next((n for n in names if "beatstep" in n.lower()), None)
if port is None:
    raise SystemExit(f"BeatStep not found. Ports: {names}")

HEADER = [0x00, 0x20, 0x6B, 0x7F, 0x42]  # mido adds F0 and F7

with mido.open_output(port) as out:
    def send(*data):
        out.send(mido.Message("sysex", data=HEADER + list(data)))
        time.sleep(0.02)

    for i in range(8):
        pad = 0x70 + i
        # (parameter, value): mode=CC switch, CC number, off, on, gate
        for param, value in ((1, 8), (3, 102 + i), (4, 0), (5, 127), (6, 1)):
            send(0x02, 0x00, param, pad, value)
        print(f"Pad {i + 1} -> CC {102 + i}")

    if bank:
        send(0x06, bank)
        print(f"Stored to memory {bank}")