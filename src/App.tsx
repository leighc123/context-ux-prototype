import React from 'react'
import { WixDesignSystemProvider } from '@wix/design-system'
import { TopBar } from './components/TopBar'
import { Sidebar } from './components/Sidebar'
import { Stage } from './components/Stage'
import { Inspector } from './components/Inspector'

const PAGES = [
  'Homepage',
  'Service Page',
]

export default function App() {
  const [currentPage, setCurrentPage] = React.useState('Homepage')
  const [selectedElement, setSelectedElement] = React.useState<string | null>(null)
  const [inspectorOpen, setInspectorOpen] = React.useState(true)

  return (
    <WixDesignSystemProvider features={{ newColorsBranding: true }}>
      <div style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        fontFamily: 'HelveticaNeueW01-45Ligh, HelveticaNeueW02-45Ligh, HelveticaNeueW10-45Ligh, Helvetica Neue, sans-serif',
      }}>
        <TopBar
          currentPage={currentPage}
          pages={PAGES}
          onPageChange={(page) => {
            setCurrentPage(page)
            setSelectedElement(null)
          }}
        />

        <div style={{
          flex: 1,
          display: 'flex',
          overflow: 'hidden',
          position: 'relative',
        }}>
          <Sidebar />
          <Stage
            currentPage={currentPage}
            selectedElement={selectedElement}
            onSelectElement={setSelectedElement}
          />
          <Inspector
            isOpen={inspectorOpen}
            onToggle={() => setInspectorOpen(!inspectorOpen)}
            selectedElement={selectedElement}
          />
        </div>
      </div>
    </WixDesignSystemProvider>
  )
}
