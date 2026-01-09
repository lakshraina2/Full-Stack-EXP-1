import React from 'react'

function Header({ theme, onToggleTheme }) {
  const isDark = theme === 'dark'
  const ariaLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <header>
      <h1>Theme Toggle SPA</h1>
      <label className="theme-toggle-container" aria-label={ariaLabel}>
        <input
          type="checkbox"
          className="theme-toggle-input"
          checked={isDark}
          onChange={onToggleTheme}
          aria-label={ariaLabel}
        />
        <span className="theme-toggle-slider"></span>
      </label>
    </header>
  )
}

export default Header

