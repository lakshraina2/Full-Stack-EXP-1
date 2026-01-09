import React from 'react'
import Card from './Card'

function Content({ theme }) {
  const themeDisplay = theme.charAt(0).toUpperCase() + theme.slice(1) + ' Mode'

  return (
    <main>
      <section className="content">
        <h2>Welcome to Theme Toggle</h2>
        <p>This Single Page Application demonstrates dynamic theme switching between light and dark modes.</p>
        
        <Card title="Features">
          <ul>
            <li>State-based theme tracking</li>
            <li>Dynamic style changes</li>
            <li>Smooth transitions</li>
            <li>Persistent theme preference</li>
          </ul>
        </Card>
        
        <Card title="Current Theme">
          <p className="current-theme">{themeDisplay}</p>
        </Card>
        
        <Card title="Instructions">
          <p>Click the toogle icon in the top right corner to toggle between light and dark themes.</p>
        </Card>
      </section>
    </main>
  )
}

export default Content

