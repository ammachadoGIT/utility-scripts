# BeatStep CC Pads

Originally published as a gist: [beatstep_setup.py](https://gist.github.com/ammachadoGIT/607761e558bf2dee281146315956e8de).

Configures an Arturia BeatStep (1st edition) so pads 1-8 send CC 102-109 (off 0, on 127, gate mode), e.g. to control the current arp parameters.

## Requirements

- Python 3
- [`mido`](https://mido.readthedocs.io/): `pip install mido`

## Usage

```sh
python beatstep_setup.py        # changes working memory only
python beatstep_setup.py 16     # also stores to memory slot 16 (overwrites it)
```

The script finds the MIDI output port whose name contains `beatstep` and exits with an error if none is found.
