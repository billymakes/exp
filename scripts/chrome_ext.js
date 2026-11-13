// Optional /exp uat Apple Events helper for everyday Google Chrome on macOS.
// Uses chrome.developerPrivate on chrome://extensions for unpacked extension debugging.
// Prerequisites: Chrome's View > Developer > Allow JavaScript from Apple Events is enabled;
// the extension was already loaded unpacked at least once; the host authorizes this channel.
// This helper does not enable permissions or guarantee approval/sandbox access.
// Resolve <script> from the actual installed exp directory, not a fixed user path:
//   osascript -l JavaScript <script> list                    list unpacked extensions
//   osascript -l JavaScript <script> info <extension-id-or-directory>
//   osascript -l JavaScript <script> reload <extension-id-or-directory>
//   osascript -l JavaScript <script> reload-tab <url-prefix>
// Output: one JSON line; inspect ok. Common errors:
//   chrome_not_running                       Chrome is not running
//   timeout_or_apple_events_js_disabled       check the setting and execution permissions
//   extension_not_found                      extension not loaded in this Chrome
//   Application can't be found (-2700)        check application availability and host permissions
ObjC.import('stdlib');

function run(argv) {
  const [cmd, arg] = argv;
  const chrome = Application('Google Chrome');
  if (!chrome.running()) return out({ ok: false, error: 'chrome_not_running' });

  if (cmd === 'reload-tab') return out(reloadTab(chrome, arg));

  const tab = extensionsTab(chrome);
  // execute returns null when Apple Events JavaScript is disabled or injected code throws.
  const exec = (js) => tab.execute({ javascript: js });
  // execute is synchronous: retain the Promise result in the page, then poll it.
  const call = (expr) => {
    exec(`window.__cx='__pending';Promise.resolve().then(()=>${expr}).then(v=>{window.__cx=JSON.stringify({ok:true,v})}).catch(e=>{window.__cx=JSON.stringify({ok:false,error:String(e&&e.message||e)})});0`);
    for (let i = 0; i < 100; i++) {
      const r = exec('window.__cx');
      if (r && r !== '__pending') return JSON.parse(r);
      delay(0.1);
    }
    return { ok: false, error: 'timeout_or_apple_events_js_disabled' };
  };

  const all = call(`chrome.developerPrivate.getExtensionsInfo({includeDisabled:true,includeTerminated:true})`);
  if (!all.ok) return out(all);
  const home = $.getenv('HOME');
  const norm = (p) => (p || '').replace(/^~/, home).replace(/\/+$/, '');
  const pick = (a) => all.v.find((e) => e.id === a || (e.location === 'UNPACKED' && norm(e.prettifiedPath) === norm(a)));
  const brief = (e) => ({ id: e.id, name: e.name, version: e.version, state: e.state, location: e.location, path: e.prettifiedPath });
  const errs = (e) => ({
    manifestErrors: e.manifestErrors.map((x) => x.message),
    runtimeErrors: e.runtimeErrors.map((x) => `${x.severity} ${x.message} @${x.source}`),
  });

  if (cmd === 'list') return out({ ok: true, unpacked: all.v.filter((e) => e.location === 'UNPACKED').map(brief) });

  const ext = pick(arg);
  if (!ext) return out({ ok: false, error: 'extension_not_found', arg });

  if (cmd === 'info') return out({ ok: true, ...brief(ext), ...errs(ext) });

  if (cmd === 'reload') {
    // Install one listener per page to avoid duplicate events across calls.
    exec(`window.__ev=[];window.__evId='${ext.id}';if(!window.__evOn){window.__evOn=true;chrome.developerPrivate.onItemStateChanged.addListener(e=>{if(e.item_id===window.__evId)window.__ev.push(e.event_type)})};0`);
    const r = call(`chrome.developerPrivate.reload('${ext.id}',{failQuietly:true,populateErrorForUnpacked:true})`);
    delay(1);
    const events = JSON.parse(exec('JSON.stringify(window.__ev)') || '[]');
    const after = call(`chrome.developerPrivate.getExtensionInfo('${ext.id}')`);
    return out({
      ok: r.ok && !r.v && events.includes('LOADED'),
      loadError: r.ok ? r.v || null : r.error,
      events,
      after: after.ok ? { ...brief(after.v), ...errs(after.v) } : after.error,
    });
  }
  return out({ ok: false, error: 'unknown_command', cmd });
}

function extensionsTab(chrome) {
  for (const w of chrome.windows()) for (const t of w.tabs()) if (t.url().startsWith('chrome://extensions')) return t;
  if (!chrome.windows.length) chrome.Window().make();
  const w = chrome.windows[0];
  w.tabs.push(chrome.Tab({ url: 'chrome://extensions/' }));
  const t = w.tabs[w.tabs.length - 1];
  for (let i = 0; i < 50 && t.loading(); i++) delay(0.1);
  return t;
}

function reloadTab(chrome, prefix) {
  if (!prefix) return { ok: false, error: 'missing_url_prefix' };
  for (const w of chrome.windows()) for (const t of w.tabs()) {
    if (t.url().startsWith(prefix)) {
      t.reload();
      for (let i = 0; i < 100 && t.loading(); i++) delay(0.1);
      return { ok: true, url: t.url(), title: t.title() };
    }
  }
  return { ok: false, error: 'tab_not_found', prefix };
}

function out(o) { return JSON.stringify(o); }
