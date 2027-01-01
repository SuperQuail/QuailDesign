import { useEffect, useState } from 'react';
import { App as AntdApp } from 'antd';
import { NeoThemeProvider, defaultThemeId, getTheme, themeList, themeMap } from '@super-quail/quail-design';
import { HudBackdrop } from './components/HudBackdrop';
import { Showcase } from './Showcase';

const STORAGE_KEY = 'neodesign.theme';

function pickInitialTheme(): string {
  if (typeof window === 'undefined') return defaultThemeId;
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get('theme');
    if (fromUrl && themeMap[fromUrl]) return fromUrl;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && themeMap[stored]) return stored;
  } catch {
    // Storage can be unavailable on locked-down file:// viewers; fall back to the default theme.
  }
  return defaultThemeId;
}

export function ShowcaseApp() {
  const [themeId, setThemeId] = useState<string>(pickInitialTheme);
  const theme = themeMap[themeId] ?? getTheme(defaultThemeId);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, themeId);
    } catch {
      // Persistence is optional.
    }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('theme', themeId);
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Some file:// hosts disallow history writes; the page still works.
    }
    document.title = 'NeoDesign Components — ' + theme.name;
  }, [themeId, theme.name]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return;
      if (event.key >= '1' && event.key <= '9') {
        const index = Number(event.key) - 1;
        const themeAtIndex = themeList[index];
        if (themeAtIndex) {
          event.preventDefault();
          setThemeId(themeAtIndex.id);
        }
        return;
      }
      if (event.key === '[' || event.key === ']') {
        event.preventDefault();
        setThemeId((current) => {
          const index = themeList.findIndex((item) => item.id === current);
          const direction = event.key === ']' ? 1 : -1;
          const next = themeList[(Math.max(index, 0) + direction + themeList.length) % themeList.length];
          return next ? next.id : current;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <NeoThemeProvider theme={theme} className={'nd-shell nd-shell--' + theme.mode}>
      <AntdApp className="nd-app" message={{ top: 78, maxCount: 3 }}>
        <HudBackdrop accent={theme.preview.accent} mode={theme.mode} />
        <Showcase
          theme={theme}
          themeIndex={Math.max(0, themeList.findIndex((item) => item.id === theme.id))}
          themeCount={themeList.length}
          onThemeChange={setThemeId}
        />
      </AntdApp>
    </NeoThemeProvider>
  );
}
