import React from 'react'
import { Text } from '@wix/design-system'

interface StageProps {
  selectedElement: string | null
  onSelectElement: (el: string | null) => void
  currentPage: string
}

export function Stage({ selectedElement, onSelectElement, currentPage }: StageProps) {
  const isSelected = selectedElement === 'section'

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      background: '#F4F4F4',
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Address bar */}
      <div style={{
        height: 36,
        background: '#fff',
        borderBottom: '1px solid #EBEBEB',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: 12,
        flexShrink: 0,
      }}>
        <Text size="tiny" secondary>https://liordv.wixstudio.io/my-site-24</Text>
        <Text size="tiny" style={{ color: '#116DFF', cursor: 'pointer' }}>Connect Domain</Text>
      </div>

      {/* Canvas scroll area */}
      <div style={{
        flex: 1,
        overflow: 'auto',
        display: 'flex',
        justifyContent: 'center',
        padding: '32px 0 80px',
      }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onSelectElement(null)
        }}
      >
        {/* Page canvas */}
        <div
          style={{
            width: 1000,
            background: '#fff',
            boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
            position: 'relative',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onSelectElement(null)
          }}
        >
          {/* Blank Section */}
          <div
            style={{
              position: 'relative',
              height: 240,
              cursor: 'pointer',
            }}
            onClick={(e) => { e.stopPropagation(); onSelectElement('section') }}
          >
            {/* Section label */}
            {isSelected && (
              <div style={{
                position: 'absolute',
                top: -20,
                left: 0,
                background: '#116DFF',
                color: '#fff',
                fontSize: 11,
                fontWeight: 500,
                padding: '2px 6px',
                borderRadius: '2px 2px 0 0',
                userSelect: 'none',
              }}>
                Section
              </div>
            )}

            {/* Section border + hover/selected state */}
            <div style={{
              position: 'absolute',
              inset: 0,
              border: isSelected ? '2px solid #116DFF' : '1px dashed transparent',
              pointerEvents: 'none',
              transition: 'border-color 0.15s',
            }} />

            {/* Hover ring */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                border: '1px dashed #B0C4FF',
                opacity: isSelected ? 0 : 1,
                pointerEvents: 'none',
              }}
            />

            {/* Empty section content */}
            <div style={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Text size="small" secondary>Empty section</Text>
            </div>

            {/* Resize handles when selected */}
            {isSelected && (
              <>
                {[
                  { top: -4, left: '50%', transform: 'translateX(-50%)', cursor: 'n-resize' },
                  { bottom: -4, left: '50%', transform: 'translateX(-50%)', cursor: 's-resize' },
                  { top: '50%', left: -4, transform: 'translateY(-50%)', cursor: 'w-resize' },
                  { top: '50%', right: -4, transform: 'translateY(-50%)', cursor: 'e-resize' },
                  { top: -4, left: -4, cursor: 'nw-resize' },
                  { top: -4, right: -4, cursor: 'ne-resize' },
                  { bottom: -4, left: -4, cursor: 'sw-resize' },
                  { bottom: -4, right: -4, cursor: 'se-resize' },
                ].map((style, i) => (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      width: 8,
                      height: 8,
                      background: '#116DFF',
                      border: '1.5px solid #fff',
                      borderRadius: 2,
                      ...style,
                    }}
                  />
                ))}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Action bar (shown when element is selected) */}
      {isSelected && (
        <div style={{
          position: 'absolute',
          bottom: 20,
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#fff',
          border: '1px solid #E5E5E5',
          borderRadius: 22,
          boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 4px',
          height: 44,
          gap: 0,
          zIndex: 10,
        }}>
          {[
            { label: 'Ask AI', hasIcon: true },
            { label: 'Change Layout' },
            { label: 'Replace Background', hasColor: '#E8A87C' },
          ].map(({ label, hasIcon, hasColor }, i) => (
            <React.Fragment key={label}>
              {i > 0 && <div style={{ width: 1, height: 20, background: '#E5E5E5', margin: '0 2px' }} />}
              <div style={{
                padding: '0 12px',
                height: 36,
                display: 'flex', alignItems: 'center', gap: 6,
                cursor: 'pointer',
                borderRadius: 18,
                fontSize: 13,
                color: '#1A1A1A',
              }}
                onMouseEnter={e => (e.currentTarget.style.background = '#F7F7F7')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                {hasColor && <div style={{ width: 12, height: 12, borderRadius: '50%', background: hasColor }} />}
                {label}
              </div>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  )
}
