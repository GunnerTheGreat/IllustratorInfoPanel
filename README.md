# Illustrator Information Panel Plugin

A custom Adobe Illustrator CEP Extension that automatically stamps a fully designed Information Panel (with Client Name, Job Number, Date, Print Process, Used Fonts, and Extracted Color Palettes) perfectly aligned into a predefined EPS template.

## Features
- **Auto-Extraction:** Scans the active document to extract up to 3 used fonts and automatically pulls up to 26 used colors into a neat grid.
- **Form Generation:** Features a dockable UI panel allowing users to input Version, Client Name, Job Number, Description, Date, and Print Process.
- **Perfect Alignment:** Uses precise geometric positioning to insert text and color swatches directly over `Asset 1.eps` with zero manual adjustment needed.
- **Cyber-Goth Aesthetic:** The panel UI is styled with a sleek dark-mode aesthetic to match Gunner's portfolio.

## Installation
1. Enable PlayerDebugMode in the Windows Registry to allow unsigned extensions:
   - Run `reg add "HKEY_CURRENT_USER\Software\Adobe\CSXS.11" /v PlayerDebugMode /t REG_SZ /d 1 /f` in PowerShell. (Adjust the `11` to match your Illustrator CEP version).
2. Copy this repository folder into your Adobe extensions directory:
   - Windows: `C:\Program Files (x86)\Common Files\Adobe\CEP\extensions\`
3. Restart Adobe Illustrator.
4. Open the plugin via `Window > Extensions > Information Panel`.

## Usage
> [!IMPORTANT]
> This plugin is precisely calibrated to work **only on A3 size artboards**. Using it on other artboard sizes will result in misaligned placement.

1. Open an Illustrator document with an **A3 size artboard**.
2. Click "Browse" to select your `Asset 1.eps` template, or leave it blank to automatically use the `Asset 1.eps` file included in the extension folder.
3. Fill out the fields in the Information Panel.
4. Click "Generate Info Panel".
5. The plugin will place the selected EPS template on a new layer, scale it precisely, and stamp all metadata automatically.
