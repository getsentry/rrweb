# Changelog

## 2.48.3

### Bug Fixes 🐛

- (replay) Don't crash on full snapshots without a root element by @gggritso with @sentry and @sentry-junior in [#388](https://github.com/getsentry/rrweb/pull/388)
- (replays) Mask and block text directly under a shadow root by @JoshuaKGoldberg in [#387](https://github.com/getsentry/rrweb/pull/387)

### Internal Changes 🔧

- (rrweb-snapshot) Wait for blob src in picture-blob integration test by @andreiborza and @claude in [#384](https://github.com/getsentry/rrweb/pull/384)

## 2.48.2

### Bug Fixes 🐛

#### Deps

- Bump cross-spawn to 6.0.10 to fix CVE-2026-137199 by @andreiborza and @claude in [#377](https://github.com/getsentry/rrweb/pull/377)
- Bump vitest to 4.1.12 to fix CVE-2026-84373 and CVE-2026-112949 by @andreiborza and @claude in [#373](https://github.com/getsentry/rrweb/pull/373)

#### Other

- (agents) Use a pnpm 12 command to refresh lockfile entries in the security skill by @andreiborza and @claude in [#378](https://github.com/getsentry/rrweb/pull/378)

### Documentation 📚

- Fix stale package references after package removal by @andreiborza and @claude in [#380](https://github.com/getsentry/rrweb/pull/380)

### Internal Changes 🔧

- (agents) Add fix-security-vulnerability skill via dotagents by @andreiborza and @claude in [#372](https://github.com/getsentry/rrweb/pull/372)
- (deps) Bump terser from 5.46.1 to 5.51.4 by @dependabot in [#383](https://github.com/getsentry/rrweb/pull/383)
- (release) Enable Craft auto versioning by @andreiborza and @claude in [#381](https://github.com/getsentry/rrweb/pull/381)
- (web-extension) Remove `web-extension` package by @andreiborza and @claude in [#375](https://github.com/getsentry/rrweb/pull/375)
- Remove leftover references to removed plugin packages by @andreiborza and @claude in [#382](https://github.com/getsentry/rrweb/pull/382)
- Remove unused packages and `cross-env` by @andreiborza and @claude in [#379](https://github.com/getsentry/rrweb/pull/379)
- Pack tarballs after their workspace dependencies by @gggritso with @sentry-junior in [#371](https://github.com/getsentry/rrweb/pull/371)

## 2.48.1

### Bug Fixes 🐛

- (replay) Keep mutation removals when their node is missing on seek by @gggritso with @sentry-junior in [#370](https://github.com/getsentry/rrweb/pull/370)

## 2.48.0

### Bug Fixes 🐛

- (snapshot) Switch to `postcss` for replayer CSS hover class trick by @gggritso with @sentry-junior in [#366](https://github.com/getsentry/rrweb/pull/366)

### Internal Changes 🔧

- (rrweb) Fix flaky canvas shadow DOM and hover tests by @msonnb and @claude in [#368](https://github.com/getsentry/rrweb/pull/368)
- (snapshot) Add benchmarks for the replay CSS rewrite by @gggritso with @sentry-junior in [#369](https://github.com/getsentry/rrweb/pull/369)

## 2.47.0

### New Features ✨

- (rrweb) Add getTrustedScriptURL option to CanvasManager by @msonnb and @claude in [#367](https://github.com/getsentry/rrweb/pull/367)

## 2.46.2

### Bug Fixes 🐛

- (replay) Keep the full snapshot when a canvas is tainted by @gggritso with @sentry-junior in [#365](https://github.com/getsentry/rrweb/pull/365)
- (rrweb) Skip unchanged and hidden canvases when sampling by @msonnb and @claude in [#359](https://github.com/getsentry/rrweb/pull/359)

### Other

- release: 2.46.1 by @getsentry-bot in [cc0bc5be](https://github.com/getsentry/rrweb/commit/cc0bc5be0c85117c2f5fa7b0387887671557833f)

## 2.46.1

### Bug Fixes 🐛

- (replay) Keep the full snapshot when a canvas is tainted by @gggritso with @sentry-junior in [#365](https://github.com/getsentry/rrweb/pull/365)
- (rrweb) Skip unchanged and hidden canvases when sampling by @msonnb and @claude in [#359](https://github.com/getsentry/rrweb/pull/359)

## 2.46.0

### Bug Fixes 🐛

#### Snapshot

- Clear leftover nodes when `document.open()` is skipped by @gggritso with @sentry-junior in [#350](https://github.com/getsentry/rrweb/pull/350)
- Don't record the default value of cleared inputs by @gggritso with @sentry-junior in [#349](https://github.com/getsentry/rrweb/pull/349)

#### Other

- (ci) Exclude node_modules from release artifact upload by @andreiborza and @claude in [#361](https://github.com/getsentry/rrweb/pull/361)
- (replay) Keep adopted stylesheets on seek when their first host was removed by @logaretm in [#352](https://github.com/getsentry/rrweb/pull/352)
- (rrweb) Don't throw when tearing down a locked `adoptedStyleSheets` patch by @gggritso with @sentry-junior in [#351](https://github.com/getsentry/rrweb/pull/351)

### Internal Changes 🔧

- (release) Install pnpm in the craft pre-release script by @logaretm in [#362](https://github.com/getsentry/rrweb/pull/362)
- Upgrade to TypeScript 7 by @logaretm in [#358](https://github.com/getsentry/rrweb/pull/358)
- Replace ESLint with oxlint by @logaretm in [#357](https://github.com/getsentry/rrweb/pull/357)
- Replace prettier with oxfmt by @logaretm in [#356](https://github.com/getsentry/rrweb/pull/356)
- Migrate from yarn 1 to pnpm 12 by @logaretm in [#354](https://github.com/getsentry/rrweb/pull/354)
- Remove leftover changesets setup by @logaretm in [#353](https://github.com/getsentry/rrweb/pull/353)

## 2.45.0

### New Features ✨

- (rrweb) Allow onMutation to return a filtered list of mutations by @mydea with @sentry-junior in [#341](https://github.com/getsentry/rrweb/pull/341)

### Bug Fixes 🐛

- (record) Unlock mutation buffers when a full snapshot fails by @isaacs and @claude in [#332](https://github.com/getsentry/rrweb/pull/332)
- (rrweb) Tear down shadow-DOM observers when hosts are removed by @salzahrani-salla, @claude and @Lms24 in [#337](https://github.com/getsentry/rrweb/pull/337)
- (snapshot) Mask hidden inputs when maskAllInputs is enabled by @gggritso with @sentry-junior in [#340](https://github.com/getsentry/rrweb/pull/340)

### Internal Changes 🔧

#### Deps

- Patch 10 Dependabot alerts via in-range bumps by @Lms24 and @claude in [#348](https://github.com/getsentry/rrweb/pull/348)
- Bump fast-uri from 3.1.8 to 3.1.9 by @dependabot in [#346](https://github.com/getsentry/rrweb/pull/346)
- Bump postcss-selector-parser from 6.1.4 to 6.1.5 by @dependabot in [#344](https://github.com/getsentry/rrweb/pull/344)
- Bump serialize-javascript from 7.0.5 to 7.1.4 by @dependabot in [#345](https://github.com/getsentry/rrweb/pull/345)
- Bump source-map-js from 1.2.1 to 1.2.2 by @dependabot in [#336](https://github.com/getsentry/rrweb/pull/336)

#### Other

- (deps-dev) Bump vite from 6.4.3 to 6.4.4 by @dependabot in [#347](https://github.com/getsentry/rrweb/pull/347)
- (node) Bump Node to 22.23.4 by @geoffg-sentry with @sentry-junior in [#343](https://github.com/getsentry/rrweb/pull/343)

## 2.44.1

### Bug Fixes 🐛

- (rrweb) Fall back to window timers if sandbox iframe implementation throws by @Lms24 in [#334](https://github.com/getsentry/rrweb/pull/334)
- (snapshot) Release removed shadow trees from the mirror by @andreiborza in [#331](https://github.com/getsentry/rrweb/pull/331)

### Internal Changes 🔧

- (deps) Patch 22 Dependabot advisories via in-range bumps by @Lms24 in [#333](https://github.com/getsentry/rrweb/pull/333)
- (repo) Remove CLAUDE.md symlink and changeset instruction by @Lms24 in [#335](https://github.com/getsentry/rrweb/pull/335)

## 2.44.0

### Bug Fixes 🐛

- (deps) Refresh lockfile to patch postcss path traversal by @andreiborza in [#311](https://github.com/getsentry/rrweb/pull/311)
- (masking) Propagate masking and blocking from a shadow host into its shadow root by @logaretm in [#319](https://github.com/getsentry/rrweb/pull/319)
- (rrweb) Guard cross-origin `Element` read in ShadowDomManager.obs… by @s1gr1d in [#322](https://github.com/getsentry/rrweb/pull/322)
- Don't clear live WebGL buffer during canvas snapshots by @andreiborza in [#307](https://github.com/getsentry/rrweb/pull/307)

### Internal Changes 🔧

#### Deps

- Bump ws from 8.20.0 to 8.21.2 by @dependabot in [#314](https://github.com/getsentry/rrweb/pull/314)
- Bump form-data from 4.0.5 to 4.0.6 by @dependabot in [#304](https://github.com/getsentry/rrweb/pull/304)
- Bump linkify-it from 5.0.0 to 5.0.2 by @dependabot in [#309](https://github.com/getsentry/rrweb/pull/309)
- Bump @babel/core from 7.26.0 to 7.29.7 by @dependabot in [#305](https://github.com/getsentry/rrweb/pull/305)
- Bump fast-uri from 3.0.3 to 3.1.5 by @dependabot in [#312](https://github.com/getsentry/rrweb/pull/312)

#### Deps Dev

- Bump vite from 6.4.2 to 6.4.3 by @dependabot in [#306](https://github.com/getsentry/rrweb/pull/306)
- Bump vitest from 3.2.4 to 3.2.6 by @dependabot in [#302](https://github.com/getsentry/rrweb/pull/302)

#### Dev Deps

- Bump turbo to 2.10.8 and unmask the tests it hid by @Lms24 in [#317](https://github.com/getsentry/rrweb/pull/317)
- Patch 12 Dependabot advisories in build tooling by @Lms24 in [#316](https://github.com/getsentry/rrweb/pull/316)
- Pin `shell-quote` to `^1.10.0` to patch op injection by @Lms24 in [#315](https://github.com/getsentry/rrweb/pull/315)
- Bump `brace-expansion` to `1.1.18` by @Lms24 in [#313](https://github.com/getsentry/rrweb/pull/313)

## 2.43.2

### Internal Changes 🔧

- Publish renamed rrweb packages publicly by @logaretm in [#303](https://github.com/getsentry/rrweb/pull/303)
- Rename Sentry rrweb packages by @logaretm in [#301](https://github.com/getsentry/rrweb/pull/301)

## 2.43.0

### New Features ✨

- (rrweb) Expose canvas manager subpath by @logaretm in [#294](https://github.com/getsentry/rrweb/pull/294)

## 2.42.0

### Breaking Changes 🛠

- (rrvideo) Remove `rrvideo` package by @chargome in [#276](https://github.com/getsentry/rrweb/pull/276)

### Bug Fixes 🐛

#### Deps

- Bump size-limit to 11.2 and resolve tmp vulnerability by @logaretm in [#293](https://github.com/getsentry/rrweb/pull/293)
- Bump vitest and vite-plugin-web-extension to clear vite alert by @logaretm in [#291](https://github.com/getsentry/rrweb/pull/291)
- Refresh lockfile to patch postcss and minimatch 3.x by @logaretm in [#290](https://github.com/getsentry/rrweb/pull/290)
- Update vite and transitive deps by @logaretm in [#287](https://github.com/getsentry/rrweb/pull/287)
- Refresh lockfile pins for vulnerable transitive deps by @chargome in [#285](https://github.com/getsentry/rrweb/pull/285)
- Bump markdownlint-cli from ^0.31.1 to ^0.48.0 by @chargome in [#284](https://github.com/getsentry/rrweb/pull/284)
- Bump concurrently from ^7.1.0 to ^9.0.0 by @chargome in [#281](https://github.com/getsentry/rrweb/pull/281)

#### Other

- (rrweb-snapshot) Rewrite vulnerable regexes flagged by CodeQL by @logaretm in [#289](https://github.com/getsentry/rrweb/pull/289)
- (rrweb-worker) Bump @rollup/plugin-terser to ^1.0.0 by @chargome in [#283](https://github.com/getsentry/rrweb/pull/283)
- (security) Vulnerabilities in GHA workflows by @billyvg in [#270](https://github.com/getsentry/rrweb/pull/270)
- (web-extension) Bump react-router-dom and nanoid by @chargome in [#282](https://github.com/getsentry/rrweb/pull/282)
- Use CSS Declaration `replaceSync` to parse styles to avoid CSP violations by @logaretm in [#286](https://github.com/getsentry/rrweb/pull/286)
- Wrap iframe contentWindow access in try-catch by @andreiborza in [#275](https://github.com/getsentry/rrweb/pull/275)

### Documentation 📚

- Add AGENTS.md and symlink CLAUDE.md by @chargome in [#271](https://github.com/getsentry/rrweb/pull/271)

### Internal Changes 🔧

- (build) Bump vite 5→6, vitest 1→2, vite-plugin-dts 3→4 by @chargome in [#273](https://github.com/getsentry/rrweb/pull/273)
- (rrweb) Replace fast-mhtml with inline MHTML parser by @chargome in [#274](https://github.com/getsentry/rrweb/pull/274)
- (rrweb-player) Migrate to Svelte 5 and bump deps to resolve security alerts by @chargome in [#280](https://github.com/getsentry/rrweb/pull/280)
- Declare least-privilege permissions on workflow jobs by @logaretm in [#288](https://github.com/getsentry/rrweb/pull/288)
- Bump Puppeteer to v24 by @chargome in [#278](https://github.com/getsentry/rrweb/pull/278)
- Replace vendored yarn with volta-managed yarn `1.22.22` by @chargome in [#277](https://github.com/getsentry/rrweb/pull/277)
- Replace lerna with lightweight versioning script by @chargome in [#272](https://github.com/getsentry/rrweb/pull/272)

## 2.41.0

### New Features ✨

- (replay) Catch rejections from `play()` by @billyvg in [#254](https://github.com/getsentry/rrweb/pull/254)
- Upgrade playwright to 1.56.1 by @billyvg in [#255](https://github.com/getsentry/rrweb/pull/255)

### Bug Fixes 🐛

- (rrweb) Do not call setAttribute on TEXT nodes by @billyvg in [#253](https://github.com/getsentry/rrweb/pull/253)
- Ignore customElements.define exceptions so that it does not break replays by @billyvg in [#267](https://github.com/getsentry/rrweb/pull/267)
- Update style-check workflow to use latest version from upstream by @AaronDewes in [#259](https://github.com/getsentry/rrweb/pull/259)

### Internal Changes 🔧

- Fix craft pre-release by @billyvg in [#268](https://github.com/getsentry/rrweb/pull/268)

## 2.39.0

### Various fixes & improvements

- feat(rrweb): Extend `ignoreCSSAttributes` to support inline styles (#252) by @billyvg
- fix(rrweb-player): Remove duplicate playback ui (#251) by @billyvg

## 2.38.0

### Various fixes & improvements

- fix(replay): handle fast forwarding for arbitrary position jumps in replayer (#248) by @srest2021

## 2.37.0

### Various fixes & improvements

- feat(replay): Manual snapshots can skip rAF (#247) by @billyvg

## 2.36.0

### Various fixes & improvements

- feat(snapshot): Update blocked image dimensions after load (#246) by @billyvg
- fix: Check for `node.childNodes` before accessing them (#244) by @mydea

## 2.35.0

### Various fixes & improvements

- fix(utils): Safely access `node.nodeType` (#243) by @chargome

## 2.34.0

### Various fixes & improvements

- fix(record): Catch exceptions when accessing `window.document` (#242) by @billyvg

## 2.33.0

### Various fixes & improvements

- fix(snapshot): Do not create CDATA node on HTMLDocument (#241) by @billyvg
- fix(snapshot): Do not attempt to load iframe at all if it is blocked (#240) by @billyvg

## 2.32.0

### Various fixes & improvements

- fix: lastSnapshotTime is always 0 when using manual snapshots (#239) by @c298lee
- fix: some nested cross-origin iframes can't be recorded (#237) by @billyvg
- ci: fix `download-artifact` deprecation, upgrade eslint-annotate-action (#238) by @billyvg
- ref: tweaks to tasks to get builds/pkg names working for Sentry (#234) by @billyvg
- Chore: Fix yarn dev (#1501) by @billyvg
- Chore: Ignore generated files from .svelte-kit for prettier & make video tests more stable (#1500) by @billyvg
- Chore: Migrate build to vite (#1033) by @billyvg
- fix: inserted styles lost when moving elements (#233) by @billyvg
- test(rrweb): Re-enable skipped test (#229) by @billyvg

## 2.31.0

### Various fixes & improvements

- fix(snapshot): Change to ignore all `link[rel="modulepreload"]` (#228) by @billyvg
- fix: remote CSS does not get rebuilt properly (#226) by @billyvg
- fix(snapshot): Set `<link>` attributes to null for remote CSS (#227) by @billyvg

## 2.30.0

### Various fixes & improvements

- fix(snapshot): Fix CSS expansion of `add` CSS property (#223) by @billyvg
- Replace release bot with GH app (#225) by @Jeffreyhung
- fix: Catch calls to iframe content document (#222) by @chargome

## 2.29.0

### Various fixes & improvements

- fix(rrweb): Do not re-initialize worker in CanvasManager.reset (#221) by @billyvg

## 2.28.0

### Various fixes & improvements

- Apply formatting changes (#219) by @billyvg
- meta: Update default branch for merge target (#217) by @billyvg
- perf(mutation): refactor parent removed detection to iterative procedure (#1489) by @JonasBa
- Refactor to preclude the need for a continuous raf loop (#1328) by @eoghanmurray
- No neg lookbehind (#1493) by @eoghanmurray
- Removing global document references (#1482) by @AlfieJones
- Return early for child same origin frames (#1295) by @colingm
- inlineImages: Setting of `image.crossOrigin` is not always necessary (#1468) by @eoghanmurray
- Version Packages (alpha) (#1453) by @github-actions

## 2.27.0

### Various fixes & improvements

- skipping tests (#216) by @billyvg
- remove mirror export (#216) by @billyvg
- Apply formatting changes (#216) by @billyvg
- Replace Array.from with clean implementation (#1464) by @billyvg
- Fix and test for bug #1457 (#1481) by @eoghanmurray
- Replace Array.from with clean implementation (#1464) by @colingm
- Fixup for background-clip replacement (#1476) by @eoghanmurray
- yarn format - prettier improvements & add .editorconfig (#1471) by @eoghanmurray
- Fix that blob urls persist on the shared anchor element and can't be later modified (#1467) by @eoghanmurray
- perf(snapshot): avoid recreate element `a` every time (#1387) by @H4ad
- Ensure there is separation of timestamps (#1455) by @eoghanmurray

## 2.26.0

### Various fixes & improvements

- fix(rrdom): Ignore invalid DOM attributes when diffing (#213) by @billyvg
- fix: manual snapshot in rAF loop (#210) by @ShinyChang
- feat: Fix blocking dynamically added iframes (#212) by @billyvg

## 2.25.0

### Various fixes & improvements

- fix(rrweb): clean up pointer tap circles when seeking by breadcrumb (#209) by @michellewzhang

## 2.24.0

### Various fixes & improvements

- fix(rrweb): null check for pointer (#208) by @michellewzhang

## 2.23.0

### Various fixes & improvements

- fix(rrweb): check if pointer is undefined before accessing pointerEl (#207) by @michellewzhang

## 2.22.0

### Various fixes & improvements

- fix: Missed downlevel-dts dep in types, update git sha (#206) by @billyvg

## 2.21.0

### Various fixes & improvements

- feat(snapshot): Check "blocked" status of iframes before accessing `contentDocument` (#201) by @billyvg
- fix(canvas): Fix missing `addWindow` call when `enableManualSnapshot==true` (#203) by @billyvg
- fix: Move `downlevel-dts` to devDeps (#204) by @billyvg
- feat(snapshot): Use unpatched `setTimeout` and `clearTimeout` (#200) by @billyvg

## 2.20.0

### Various fixes & improvements

- fix(rrweb): null check for pointerEl (#202) by @michellewzhang
- fix(ts): Forgot to include 3.8 typings dirs in `files` (#199) by @billyvg
- feat: Generate types for ts < 3.8 (#198) by @billyvg

## 2.19.0

### Various fixes & improvements

- use object.values (#196) by @michellewzhang
- use spread' (#196) by @michellewzhang
- add test (#196) by @michellewzhang
- remove canvas on touchEnd (#196) by @michellewzhang
- use flatMap (#196) by @michellewzhang
- modify tests (#196) by @michellewzhang
- some ref (#196) by @michellewzhang
- working tails (#196) by @michellewzhang
- ref (#196) by @michellewzhang
- mousetail for each pointer (#196) by @michellewzhang
- fix(rrweb): allow for drawing multiple mousetails (#196) by @michellewzhang

## 2.18.0

### Various fixes & improvements

- Replace Array.from with clean implementation (#1464) by @billyvg
- disable some tests that fail for our css parser (#195) by @billyvg
- revert https://github.com/getsentry/rrweb/pull/182 (#195) by @billyvg
- Revert "Fix some css issues with :hover and rewrite max-device-width (#1431)" (#195) by @billyvg

## 2.17.0

### Various fixes & improvements

- rm play() from tests (#190) by @michellewzhang
- add touch-device class inside createPointer (#190) by @michellewzhang
- rm code for creating pointers upfront (#190) by @michellewzhang
- tests that pass (#190) by @michellewzhang
- TESTS. (#190) by @michellewzhang
- move func out of the class (#190) by @michellewzhang
- :white-check-mark: add test (#190) by @michellewzhang
- add tests (#190) by @michellewzhang
- update snapshots for failing tests (#190) by @michellewzhang
- rm -1 (#190) by @michellewzhang
- optimizations (#190) by @michellewzhang
- feat(ci): Add `Replayer` to size limit check (#192) by @billyvg
- add size limit entry for Replayer (#190) by @michellewzhang
- Update packages/rrweb/src/replay/index.ts (#190) by @michellewzhang
- turn "run for branch" on for size limit GHA (#190) by @michellewzhang
- fix delete (#190) by @michellewzhang
- ts (#190) by @michellewzhang
- rm changes to package.json and yarn.lock (#190) by @michellewzhang
- rm export (#190) by @michellewzhang
- forgot a spot (#190) by @michellewzhang
- some fixes (#190) by @michellewzhang
- update snapshots (#168) by @p-mazhnik
- types (#190) by @michellewzhang
- name changes (#190) by @michellewzhang

_Plus 24 more_

## 2.16.0

### Various fixes & improvements

- fix merge conflict (#189) by @billyvg
- Revert "Masking: Avoid the repeated calls to `closest` when recursing through the DOM (#1349)" (#186) by @billyvg
- Revert "Full overhawl of video & audio playback to make it more complete (#1432)" (#186) by @billyvg
- Revert "Fix serialization and mutation of <textarea> elements (#1351)" (#186) by @billyvg
- Revert "Enable preserveSource (#1309)" (#186) by @billyvg
- upstream: Add config option to turn off all snapshotting and related observers (#163) by @billyvg
- optional (#183) by @billyvg
- fix: Change `maxCanvasSize` to be optional (#183) by @billyvg
- sentry fix (#180) by @billyvg
- perf: Avoid an extra function call and object clone during event emission (#1441) by @billyvg
- perf: Avoid an extra function call and object clone during event emission (#1441) by @eoghanmurray
- better splitting of selectors (#1440) by @daibhin
- Version Packages (alpha) (#1436) by @github-actions
- Add "types" field to fix error when using "moduleResolution": "NodeNext" (#1369) by @stefansundin
- Fix for test cases mentioned in #1379 (#1401) by @dengelke
- Full overhawl of video & audio playback to make it more complete (#1432) by @Juice10
- I forgot to pay attention to `yarn format` during merge of #1408 (#1452) by @eoghanmurray
- Expose constant SKIP_TIME_THRESHOLD as inactivePeriodThreshold in replayer (#1408) by @avillegasn
- protect against no parent node (#1445) by @daibhin
- fix: createImageBitmap throws DOMException if source is 0 (#1422) by @marandaneto
- Chore: Make inject script more robust on repl & stream (#1429) by @Juice10
- Version Packages (alpha) (#1291) by @github-actions
- Add HowdyGo to Who's using rrweb (#1423) by @dengelke
- Fix some css issues with :hover and rewrite max-device-width (#1431) by @eoghanmurray

_Plus 30 more_

## 2.14.0

### Various fixes & improvements

- sentry: add existing sentry tests (#182) by @billyvg
- better splitting of selectors (#1440) by @billyvg
- Fix for test cases mentioned in #1379 (#1401) by @billyvg
- Revert "fix: Incorrect parsing of functional pseudo class css selector (#169)" (#182) by @billyvg
- upstream: perf: only call `createHTMLDocument` where it is needed (#179) by @billyvg
- upstream: perf(rrweb): attribute mutation optimization (#178) by @billyvg
- upstream: Extended text masking function to include relevant HTMLElement (#164) by @billyvg
- fix(player): Update import path to use sentry namespace (#177) by @billyvg
- feat: Ensure to use unwrapped versions of `setTimeout` / `clearTimeout` (#176) by @mydea

## 2.13.0

### Various fixes & improvements

- feat(canvas): Add "maxCanvasSize" option for canvas (#174) by @billyvg
- test: skip flakey test (cross origin iframe) (#172) by @billyvg

## 2.12.0

### Various fixes & improvements

- fix(canvas): `createImageBitmap` throws when canvas size is 0 (#170) by @billyvg
- fix: fixes several cases where we access an undefined value (#171) by @billyvg
- fix: Incorrect parsing of functional pseudo class css selector (#169) by @billyvg

## 2.11.0

- feat: Enforce masking of credit card fields (https://github.com/getsentry/rrweb/pull/166)
- upstream: Feat: Add support for replaying :defined pseudo-class of custom elements (rrweb-io#1155) (https://github.com/getsentry/rrweb/pull/138)

## 2.10.0

### Various fixes & improvements

- fix(replayer): `<style>` node `rules` attr can be undefined (#162) by @billyvg
- feat: Register `errorHandler` inside of CanvasManager (#161) by @billyvg
- fix(snaptshot): Ensure `attr.name` is defined when collecting element attributes (#160) by @Lms24

## 2.9.0

- fix: Rename isManualSnapshot to enableManualSnapshot (#158)

## 2.8.0

- feat: Add manual canvas snapshot function (#149)
- feat: Remove getCanvasManager, export CanvasManager class directly (#153)
- fix: Protect against `matches()` being undefined (#154)

## 2.7.3

- Fix build issue with rrweb & rrweb-worker

## 2.7.2

- fix(rrweb): Use unpatched requestAnimationFrame when possible [#150](https://github.com/getsentry/rrweb/pull/150)

## 2.7.1

- build: Do not build rrweb-worker package (#147)

## 2.7.0

- ref: Avoid async in canvas (#143)
- feat: Bundle canvas worker manually (#144)
- build: Build for ES2020 (#142)

## 2.6.0

### Various fixes & improvements

- feat(canvas): Bind `mutationCb` outside of `getCanvasManager` (#141) by @billyvg

## 2.5.0

- Revert "fix: isCheckout is not included in fullsnapshot event (#1141)"

## 2.4.0

- revert: feat: Remove plugins related code, which is not used [#123](https://github.com/getsentry/rrweb/pull/123)
- feat: Export additional canvas-related types and functions (#134)

## 2.3.0

- feat: Skip addHoverClass when stylesheet is >= 1MB [#130](https://github.com/getsentry/rrweb/pull/130)

## 2.2.0

- feat: Export getCanvasManager & allow passing it to record() [#122](https://github.com/getsentry/rrweb/pull/122)
- feat: Remove hooks related code, which is not used [#126](https://github.com/getsentry/rrweb/pull/126)
- feat: Remove plugins related code, which is not used [#123](https://github.com/getsentry/rrweb/pull/123)
- feat: Refactor module scope vars & export mirror & `takeFullSnapshot` directly [#113](https://github.com/getsentry/rrweb/pull/113)
- fix(rrweb): Fix rule.style being undefined [#121](https://github.com/getsentry/rrweb/pull/121)
- ref: Avoid unnecessary cloning of objects or arrays [#125](https://github.com/getsentry/rrweb/pull/125)
- ref: Avoid cloning events to add timestamp [#124](https://github.com/getsentry/rrweb/pull/124)

## 2.1.1

- fix: dimensions not being applied [#117](https://github.com/getsentry/rrweb/pull/117)

## 2.1.0

- feat: Add build flags to allow noop iframe/canvas/shadow dom managers [#114](https://github.com/getsentry/rrweb/pull/114)

## 2.0.1

- fix: Fix checking for patchTarget in initAdoptedStyleSheetObserver [#110](https://github.com/getsentry/rrweb/pull/110)

## 2.0.0

- Sentry fork of rrweb@2.0.0-alpha.11 with enhanced privacy features

## v1.0.0

### Features & Improvements

- Support record same-origin non-sandboxed iframe.
- Support record open-mode shadow DOM.
- Implement the plugin API.
- Export `record.takeFullSnapshot` as a public API
- Record and replay drag events.
- Add options to mask texts (#540).

### Fixes

- Get the original MutationObserver when Angular patched it.
- Fix RangeError: Maximum call stack size exceeded (#479).
- Fix the linked-list implementation in the recorder.
- Don't perform newly added actions if the player is paused (#539).
- Fix inaccurate mouse position (#522)

### Breaking Changes

- Deprecated the usage of `rrweb.mirror`. Please use `record.mirror` and `replayer.getMirror()` instead.
- Deprecated the record option `recordLog `. See the new plugin API [here](./docs/recipes/console.md).
- Deprecated the replay option ` `. See the new plugin API [here](./docs/recipes/console.md).
