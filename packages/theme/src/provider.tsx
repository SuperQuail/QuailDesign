import { ConfigProvider } from 'antd';
import { useEffect, useLayoutEffect, useMemo, type CSSProperties, type ReactNode } from 'react';
import { resolveTheme } from './registry';
import type { ThemeInput } from './types';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export interface NeoThemeProviderProps {
  /** Theme id or a custom ThemeDefinition. Defaults to the first registered theme (mono). */
  theme?: ThemeInput;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Optional extra ConfigProvider props are intentionally not forwarded; use `antdTheme` for advanced composition. */
}

/**
 * Drop-in theme provider. Wraps Ant Design's ConfigProvider with official tokens and
 * mirrors the HUD CSS variables onto <html> so portalled overlays inherit them too.
 */
export function NeoThemeProvider({ theme: themeInput, children, className, style }: NeoThemeProviderProps) {
  const theme = useMemo(() => resolveTheme(themeInput), [themeInput]);

  useIsomorphicLayoutEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const previousTheme = root.getAttribute('data-neo-theme');
    const previousColorScheme = root.style.colorScheme;
    const previous = new Map<string, string>();
    for (const [name, value] of Object.entries(theme.vars)) {
      previous.set(name, root.style.getPropertyValue(name));
      root.style.setProperty(name, value);
    }
    root.setAttribute('data-neo-theme', theme.id);
    root.style.colorScheme = theme.mode;
    return () => {
      for (const [name, value] of previous) {
        if (value) root.style.setProperty(name, value);
        else root.style.removeProperty(name);
      }
      if (previousTheme === null) root.removeAttribute('data-neo-theme');
      else root.setAttribute('data-neo-theme', previousTheme);
      root.style.colorScheme = previousColorScheme;
    };
  }, [theme]);

  const rootStyle = useMemo(() => ({ ...theme.vars, ...style }) as CSSProperties, [theme, style]);

  return (
    <div className={className ? 'neo-theme-root ' + className : 'neo-theme-root'} data-neo-theme={theme.id} style={rootStyle}>
      <ConfigProvider theme={theme.antd} wave={{ disabled: true }}>
        {children}
      </ConfigProvider>
    </div>
  );
}
