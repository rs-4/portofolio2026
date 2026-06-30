export function ThemeScript() {
  const themeScript = `
    (function() {
      function getTheme() {
        const theme = localStorage.getItem('theme');
        if (theme === 'dark' || theme === 'light') return theme;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
      
      const theme = getTheme();
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
}
