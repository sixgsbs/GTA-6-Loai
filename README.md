# San Francisco Life

A browser-based 3D driving and hangout game set in San Francisco. The city scene includes the Golden Gate Bridge, Alcatraz, Coit Tower and San Francisco-style downtown landmarks.

## Play
Open the GitHub Pages site: https://sixgsbs.github.io/GTA-6-Loai/

For the best view, rotate your phone to landscape and allow the 3D libraries to load.

## Features
- San Francisco-inspired open city with the Golden Gate Bridge, Alcatraz Island, Transamerica Pyramid, Salesforce Tower and Coit Tower.
- Custom supercar, traffic vehicles, paint choices and character outfits.
- Day, sunset and night lighting, graphics presets and multiple camera views.
- Walking, flying and vehicle controls, plus mobile touch controls.
- Friends rooms, player name tags, quick chat and drag races using PeerJS.

## Controls
- Keyboard: arrow keys steer / accelerate / brake; Space drifts; R revs.
- Touch: use the on-screen steering and pedal buttons or the joystick.
- Use the menu for Garage, Skins, Friends, Graphics, Settings and Camera options.

## Notes
Multiplayer uses PeerJS peer-to-peer connections and requires an internet connection. Both players need the same room code and the host must keep the game open. Browser privacy settings, school/work networks or blocked peer connections can prevent joining. The game remains playable in single-player if multiplayer cannot connect.

The game loads Three.js and PeerJS from public CDNs, so the first visit requires an internet connection. The service worker caches the game shell for faster repeat visits, but it does not make the external 3D engine available offline.
