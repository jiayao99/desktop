import assert from "node:assert/strict";
import { preview } from "vite";
import { chromium } from "playwright";
const base = process.argv[2];
const server = base ? null : await preview({ preview: { host: "127.0.0.1" } });
const b = await chromium.launch({ channel: "chrome" });
try {
  for (const [width, height] of [
    [1280, 800],
    [390, 844],
    [320, 568],
    [844, 390],
  ]) {
    const p = await b.newPage({ viewport: { width, height } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    p.setDefaultTimeout(6000);
    const url = base || server.resolvedUrls.local[0];
    await p.goto(url + "login/");
    await p.getByText("Log on").click();
    await p.getByText("View Profile").waitFor();
    await p.waitForLoadState("networkidle");
    if (process.env.CAPTURE)
      await p.screenshot({ path: "node_modules/" + width + ".png" });
    await p.getByLabel("Pet Wang Wang").click({ trial: true });
    await p.getByText("View Profile").click();
    await p.getByText("University of Colorado Boulder").waitFor();
    await p.getByLabel("Close My Profile").click();
    await p.getByLabel("Pet Wang Wang").click();
    await p.locator(".happy").waitFor();
    for (const app of ["Paint", "Resume.pdf", "About This PC", "Recycle Bin"]) {
      await p.locator("nav").getByText(app).click();
      if (app === "Paint") {
        const c = p.locator("canvas");
        await c.click();
        await p.getByText("Undo").click();
        const saved = p.waitForEvent("download");
        await p.getByText("Save PNG").click();
        assert.equal((await saved).suggestedFilename(), "Untitled.png");
      }
      if (app === "Resume.pdf") await p.getByText(/Access Denied/).waitFor();
      await p.getByLabel("Minimize " + app).click();
      await p.locator("footer").getByLabel(app).click();
      await p.getByLabel("Close " + app).click();
    }
    if (width === 1280) {
      await p.getByText("Start").click();
      await p.getByText(/Turn off computer/).click();
      await p.getByText("Shut Down", { exact: true }).click();
      await p.waitForURL("https://github.com/jiayao99/desktop", {
        waitUntil: "commit",
      });
    }
    assert.deepEqual(errors, []);
    console.log(width, "ok");
    await p.close();
  }
} finally {
  await b.close();
  server?.httpServer.close();
}
