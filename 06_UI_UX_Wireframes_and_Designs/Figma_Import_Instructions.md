# How to bring these designs into Figma

No Figma project was created for this portfolio, because Figma was not available in the environment where the designs were made. Everything here is set up so you can recreate the designs in Figma in a few minutes.

1. Create a new Figma design file named **ZaikaGo OFDMS – Wireframes**.
2. Drag all files from `figma_import_svg/` onto the canvas. Figma converts each SVG into editable vector layers, with text kept as text.
3. Drag `ZaikaGo_Design_System_Sheet.svg` in as well. Then select each colour swatch and use **Create style** to save the palette as local colour styles.
4. For the high-fidelity look, use the PNGs in `high_fidelity_previews/` as reference images, or open `interactive_prototype/index.html` in a browser alongside Figma.
5. Optional: to capture the live HTML prototype as editable layers, use a community plugin that imports HTML into Figma (for example, an "HTML to Design" style plugin) and point it at the prototype served locally (`python3 -m http.server` inside `interactive_prototype/`).

The fonts are Inter (free on Google Fonts) for the UI and Calibri for documents.
