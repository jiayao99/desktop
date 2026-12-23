# Jiayao’s desktop

[Borrow my computer](https://jiayao99.github.io/desktop/) · [Start at the logon screen](https://jiayao99.github.io/desktop/login/)

Our family computer sat in the living room. I could spend an afternoon opening Internet Explorer, playing Ballance and poking around menus just to see what happened. Somewhere along the way, I became a software engineer.

I built this for my seven-year-old self.

## Look around

My Profile has my work history, education and contact links. Start opens the application menu. Click the envelope to bring Messenger back. Try drawing in Paint, petting 旺旺 or right-clicking the desktop. If you arrived here by shutting down the computer, welcome back to reality.

## Run locally

Use Node.js 24. Run `npm ci` followed by `npm run dev`. Run `npm test` for the window manager tests and `npm run build` for TypeScript checks and a production build. Serve that build with `npm run preview`.

With Chrome installed, run `npm run test:browser` after building. Playwright starts a preview server and checks four viewport sizes. To verify a deployment, run `npm run test:browser -- https://jiayao99.github.io/desktop/`. The shutdown test requires access to GitHub.

## Architecture

- `src/main.tsx` connects the desktop, shortcuts, menus and taskbar. `src/manager.ts` manages the window stack. Dragging updates the window transform directly and commits the final coordinates on release.
- `src/ShellExtras.tsx` handles Messenger and power controls. The optional login is a static link with no authentication. Sleep, restart and shutdown affect only this browser tab.
- `src/Apps.tsx` contains the profile and utility windows. `src/content.ts` holds shared links and fictional filenames. The résumé icon opens a contact notice. No résumé is served.
- `src/Paint.tsx` loads on demand. It draws on a 160 × 96 canvas with a bounded undo history. Save PNG downloads the drawing locally. Closing Paint discards its unsaved state.
- `src/WangWang.tsx` draws 旺旺 with SVG and cycles through poses. `src/pet.css` animates individual parts. Start can hide her for the session.
- `src/Wallpaper.tsx` switches between original AI-generated Yosemite scenes at 7 am and 6 pm local time. Use Start to override the lighting. The portrait is also AI-generated. The GitHub and LinkedIn icons come from [Font Awesome Free 6](https://fontawesome.com/license/free), licensed under CC BY 4.0.

## Deployment

GitHub Pages uses [GitHub Actions](.github/workflows/pages.yml). Push to main or trigger the workflow manually to install locked dependencies, run unit tests, build and deploy only `dist/`. Browser tests run separately. Relative asset paths support the /desktop/ project URL.

The site has no backend, analytics or accounts. Keep private photos, documents and credentials out of the repository.

## Later

A music player, illustrated travel album and local file storage are possible additions. The playable pixel-art game belongs to a separate phase.
