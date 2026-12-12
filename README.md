# haha you read it
konata reacts to your inconsistencies in python, wow
(the text is a little off but i cba)

This is my first time using JS, no idea what im doing, just wanted this extension

## Requirements
- VS Code 1.80 or newer
- Pylance extension

## Sprites
No sprites are included. Konata belongs to her creators, so this is a
fan tribute. Put your own PNGs in the `media/` folder:
- `konata_idle.png`
- `konata_indent.png`
- `konata_error.png`
- `konata_happy.png`
- `bubble.png`

## Install
1. Add your own sprite PNGs to the `media/` folder (see above).
2. In a terminal inside this folder, run:
   ```
   npm install -g @vscode/vsce
   vsce package
   ```
3. In VS Code: Extensions panel, `...` menu, Install from VSIX..., pick the
   generated .vsix file, then reload.
4. Open a .py file and click the Konata tab in the bottom panel.

## Things that could happen
- Konata doesn't show up.
- She says "undefined" in her speech bubble.
- She reacts to an error that isn't there.
- She ignores an error that is very much there.
- She makes fun of your indentation at 3 AM.
- VS Code crashes.
- Your code still doesn't work after you fix it.

My response to all of the above: I don't care.

## License
MIT. No refunds. It was free anyway.
