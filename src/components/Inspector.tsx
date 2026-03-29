import React from 'react'
import { Text, TextButton, Divider } from '@wix/design-system'
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  More,
  Add,
  DataCollection,
  Settings,
  Edit,
  InfoCircle,
} from '@wix/wix-ui-icons-common'

interface InspectorProps {
  isOpen: boolean
  onToggle: () => void
  selectedElement: string | null
}

function ContextSection() {
  const [attachedContexts] = React.useState<string[]>([])
  const [availableContexts] = React.useState([
    { id: 'weather', name: 'Weather' },
  ])

  return (
    <div>
      {/* Attached Contexts label */}
      <div style={{ padding: '4px 18px 0' }}>
        <Text size="tiny" secondary>Attached Contexts</Text>
      </div>

      {attachedContexts.length === 0 ? (
        <div style={{ padding: '6px 18px 12px' }}>
          <Text size="tiny" secondary>
            Attach a context to allow all inner elements access to its data, actions and functionalities.
          </Text>
          <div style={{ marginTop: 8 }}>
            <TextButton
              size="small"
              prefixIcon={<Add />}
            >
              Attach Context
            </TextButton>
          </div>
        </div>
      ) : (
        <div style={{ padding: '6px 18px 12px' }}>
          {attachedContexts.map(ctx => (
            <ContextItem key={ctx} name={ctx} />
          ))}
          <div style={{ marginTop: 6 }}>
            <TextButton size="small" prefixIcon={<Add />}>Attach Context</TextButton>
          </div>
        </div>
      )}

      <Divider />

      {/* Other available contexts */}
      <div style={{ padding: '10px 18px 4px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text size="tiny" secondary>Other available contexts</Text>
        <span style={{ color: '#999', cursor: 'pointer', display: 'flex' }}>
          <InfoCircle size={16} />
        </span>
      </div>

      <div style={{ padding: '2px 18px 12px' }}>
        {availableContexts.map(ctx => (
          <ContextItem key={ctx.id} name={ctx.name} />
        ))}
      </div>
    </div>
  )
}

function ContextItem({ name }: { name: string }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '5px 8px',
        borderRadius: 6,
        cursor: 'default',
      }}
      onMouseEnter={e => (e.currentTarget.style.background = '#F7F7F7')}
      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ color: '#555', display: 'flex' }}><DataCollection size={16} /></span>
        <Text size="small">{name}</Text>
      </div>
      <div style={{ display: 'flex', gap: 6 }}>
        <span style={{ color: '#777', cursor: 'pointer', display: 'flex' }}><Settings size={16} /></span>
        <span style={{ color: '#777', cursor: 'pointer', display: 'flex' }}><Edit size={16} /></span>
      </div>
    </div>
  )
}

function CollapsibleSection({ label }: { label: string }) {
  const [open, setOpen] = React.useState(false)

  return (
    <div>
      <Divider />
      <div
        style={{
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          userSelect: 'none',
        }}
        onClick={() => setOpen(!open)}
      >
        <Text size="small" weight="normal">{label}</Text>
        {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </div>
      {open && (
        <div style={{ padding: '0 18px 14px' }}>
          <Text size="tiny" secondary>Coming soon</Text>
        </div>
      )}
    </div>
  )
}

export function Inspector({ isOpen, onToggle, selectedElement }: InspectorProps) {
  const [activeTab, setActiveTab] = React.useState<'design' | 'animations' | 'settings'>('settings')

  const elementLabel = selectedElement
    ? selectedElement.charAt(0).toUpperCase() + selectedElement.slice(1)
    : 'Page'

  return (
    <div style={{ position: 'relative', display: 'flex' }}>
      {/* Toggle chevron button */}
      <div
        style={{
          position: 'absolute',
          right: isOpen ? 240 : 0,
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 50,
          background: '#fff',
          border: '1px solid #E5E5E5',
          borderRight: 'none',
          borderRadius: '4px 0 0 4px',
          width: 20,
          height: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'right 0.2s ease',
        }}
        onClick={onToggle}
      >
        {isOpen ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </div>

      {/* Inspector panel */}
      <div style={{
        width: isOpen ? 240 : 0,
        overflow: 'hidden',
        transition: 'width 0.2s ease',
        flexShrink: 0,
        borderLeft: isOpen ? '1px solid #E5E5E5' : 'none',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {isOpen && (
          <>
            {/* Panel header */}
            <div style={{
              padding: '14px 18px 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
            }}>
              <Text size="medium" weight="bold">{elementLabel}</Text>
              <span style={{ cursor: 'pointer', color: '#555', display: 'flex' }}>
                <More size={18} />
              </span>
            </div>

            {/* Tabs */}
            <div style={{ padding: '10px 18px 0', flexShrink: 0 }}>
              <div style={{ display: 'flex', borderBottom: '1px solid #E5E5E5' }}>
                {(['Design', 'Animations', 'Settings'] as const).map(tab => {
                  const key = tab.toLowerCase() as typeof activeTab
                  const isActive = activeTab === key
                  return (
                    <div
                      key={tab}
                      style={{
                        padding: '6px 10px',
                        cursor: 'pointer',
                        borderBottom: isActive ? '2px solid #116DFF' : '2px solid transparent',
                        marginBottom: -1,
                      }}
                      onClick={() => setActiveTab(key)}
                    >
                      <Text
                        size="small"
                        weight={isActive ? 'bold' : 'normal'}
                        style={{ color: isActive ? '#116DFF' : '#555' } as React.CSSProperties}
                      >
                        {tab}
                      </Text>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Tab content */}
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {activeTab === 'settings' && (
                <>
                  {/* Context section */}
                  <div style={{
                    padding: '14px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                    <Text size="small" weight="bold">Context</Text>
                    <ChevronUp size={18} />
                  </div>
                  <Divider />
                  <ContextSection />
                  <CollapsibleSection label="Properties" />
                  <CollapsibleSection label="Advanced" />
                </>
              )}

              {activeTab === 'design' && (
                <div style={{ padding: '20px 18px' }}>
                  <Text size="small" secondary>Design options coming soon.</Text>
                </div>
              )}

              {activeTab === 'animations' && (
                <div style={{ padding: '20px 18px' }}>
                  <Text size="small" secondary>Animation options coming soon.</Text>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
