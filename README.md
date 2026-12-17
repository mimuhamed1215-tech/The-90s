# The 90s – Rahma Gamel (KH6139MPA CW2)

An interactive 3D website about an Egyptian childhood in the 1990s and early 2000s.
You open a magic door, fly through a tunnel and arrive in a child's bedroom.
The bedroom door takes you by tuk-tuk to an old corner shop at night.

## How to run it

- Online: open https://mimuhamed1215-tech.github.io/The-90s/ in Chrome, Edge, Safari or Firefox. Turn the sound on.
- Code: https://github.com/mimuhamed1215-tech/The-90s
- On your computer: open a terminal in this folder, run `python3 -m http.server 8000`,
  then open http://localhost:8000. (It must run on a server. Opening index.html directly will not work.)
- Internet is needed, because three.js 0.160 loads from cdn.jsdelivr.net.

## Files

| File | What it does |
|---|---|
| index.html | The 3D room, TV and remote, drawers, toys, posters and the phone |
| welcome.js | The magic door, the tunnel and the room door |
| pc.js | The Windows-style computer: Photos, games, Net Surfer and MyTube |
| shop.js | The tuk-tuk ride and the 3D corner shop with Am Sayed |
| books.js | The old children's stories |
| fallback.js | The simple non-3D page |

Folders: ads (TV ads), songs (music videos), posters, posters2, photos, snacks, cds, tex (textures), fb (pictures for the simple page).

## Deploy (GitHub Pages)

Upload everything in this folder to a public GitHub repository.
Then go to Settings → Pages → Source: "Deploy from a branch" → main / root → Save.

## Known limitations

- Heavy page (more than 150 MB of video), so it can be slow on weak internet.
- Tested mainly in Chromium and on my phone.
- Some ads and songs have general names.
- Devices without WebGL get the simple non-3D page.

## Credits and AI

Full credits, asset register and AI declaration: Rahma.Gamel_KH6139MPA_CW2_Technical_Documentation.pdf.
The code was written with Claude (Anthropic) from my instructions; see Rahma.Gamel_KH6139MPA_CW2_AI_Log.pdf.
