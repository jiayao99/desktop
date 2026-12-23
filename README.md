# Jiayao Li’s portfolio desktop

[Open the website](https://jiayao99.github.io/desktop/)

Open the desktop directly or try the [optional logon screen](https://jiayao99.github.io/desktop/login/). It is a static link and never asks for credentials. Right-click the wallpaper or use Start to change the lighting. The default follows local time, with daylight from 7 am to 6 pm. Click or tap a shortcut to launch an app. Use the title bar to drag windows on a desktop, the taskbar to switch or restore them, and Start to reopen My Profile. On phones, shortcuts sit above the active window.

## Local development

Use Node.js 24 and npm. Run `npm ci` to install the locked dependencies, then `npm run dev` to start Vite. Run `npm test` for window state tests and `npm run build` for type checking and a production build. Serve the build locally with `npm run preview`.

## Architecture

- `src/main.tsx` renders the React desktop, shortcuts, window frames, Start menu and taskbar.
- `src/manager.ts` manages the window stack, visibility and drag positions. The last visible window has focus.
- `src/Apps.tsx` renders the app views. Edit `src/content.ts` for public links, journal entries and fictional deleted filenames.
- `src/Wallpaper.tsx` selects between two original AI-generated Yosemite illustrations and adds subtle motion. `src/Icon.tsx` contains the artwork and `src/style.css` handles the glass theme and mobile layout.
- GitHub and LinkedIn icons come from [Font Awesome Free 6](https://fontawesome.com/license/free), licensed under CC BY 4.0.

## Deployment

Pages uses GitHub Actions as its publishing source. A push to main or a manual run of [Deploy portfolio](../../actions/workflows/pages.yml) installs dependencies, runs tests, builds and publishes only `dist/`. Relative asset paths support the /desktop/ project URL. No custom domain, server, database or personal access token is required. Check the workflow result and load the public URL in a fresh browser after deployment.

Keep personal documents, private contact details and credentials out of the repository. Only include verified public highlights.

## Future phases

Phase two is reserved for an original playable 2D pixel-art game. The current release contains no game or game engine.

