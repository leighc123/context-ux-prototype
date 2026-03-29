import React from 'react'
import { Text, TextButton } from '@wix/design-system'
import {
  ChevronDown,
  AIFilled,
  Page,
  Desktop,
  Mobile,
  Undo,
  Redo,
  Visible,
  Confirm,
} from '@wix/wix-ui-icons-common'

interface TopBarProps {
  currentPage: string
  pages: string[]
  onPageChange: (page: string) => void
}

export function TopBar({ currentPage, pages, onPageChange }: TopBarProps) {
  const [pageDropdownOpen, setPageDropdownOpen] = React.useState(false)

  return (
    <div style={{
      height: 44,
      background: '#fff',
      borderBottom: '1px solid #E5E5E5',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 12px',
      flexShrink: 0,
      position: 'relative',
      zIndex: 100,
    }}>
      {/* Left: Logo + Design Mode + Ask AI */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, minWidth: 220 }}>
        <div style={{
          width: 32, height: 32,
          background: '#000',
          borderRadius: 6,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          marginRight: 4,
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1L13 7L7 13L1 7L7 1Z" fill="white" />
          </svg>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 4,
          padding: '5px 8px',
          borderRadius: 6,
          cursor: 'pointer',
          color: '#1A1A1A',
        }}
          onMouseEnter={e => (e.currentTarget.style.background = '#F0F0F0')}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        >
          <Text size="small">Design Mode</Text>
          <ChevronDown size={18} />
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 4,
          padding: '5px 8px',
          borderRadius: 6,
          cursor: 'pointer',
          color: '#1A1A1A',
        }}
          onMouseEnter={e => (e.currentTarget.style.background = '#F0F0F0')}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        >
          <AIFilled size={18} />
          <Text size="small">Ask AI</Text>
        </div>
      </div>

      {/* Center: Page selector + device toggles */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative' }}>
        <div
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '5px 10px',
            borderRadius: 6,
            border: '1px solid #E5E5E5',
            cursor: 'pointer',
            userSelect: 'none',
          }}
          onClick={() => setPageDropdownOpen(!pageDropdownOpen)}
        >
          <Text size="small">{currentPage}</Text>
          <ChevronDown size={18} />
        </div>

        {pageDropdownOpen && (
          <>
            {/* Backdrop */}
            <div
              style={{ position: 'fixed', inset: 0, zIndex: 150 }}
              onClick={() => setPageDropdownOpen(false)}
            />
            <div style={{
              position: 'absolute',
              top: 38,
              left: 0,
              background: '#fff',
              border: '1px solid #E5E5E5',
              borderRadius: 8,
              boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
              zIndex: 200,
              minWidth: 200,
              padding: '4px 0',
            }}>
              {pages.map(page => (
                <div
                  key={page}
                  style={{
                    padding: '8px 16px',
                    cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 8,
                    background: page === currentPage ? '#F0F4FF' : 'transparent',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = page === currentPage ? '#E8EFFF' : '#F7F7F7')}
                  onMouseLeave={e => (e.currentTarget.style.background = page === currentPage ? '#F0F4FF' : 'transparent')}
                  onClick={() => { onPageChange(page); setPageDropdownOpen(false) }}
                >
                  <Page size={18} />
                  <Text size="small">{page}</Text>
                  {page === currentPage && <Confirm size={16} style={{ marginLeft: 'auto' }} />}
                </div>
              ))}
            </div>
          </>
        )}

        <div style={{ width: 1, height: 20, background: '#E5E5E5' }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {[
            { icon: <Desktop size={18} />, label: 'Desktop', active: true },
            { icon: <Mobile size={18} />, label: 'Mobile', active: false },
          ].map(({ icon, label, active }) => (
            <div
              key={label}
              title={label}
              style={{
                width: 28, height: 28,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: 4,
                cursor: 'pointer',
                background: active ? '#F0F0F0' : 'transparent',
              }}
            >
              {icon}
            </div>
          ))}
        </div>
      </div>

      {/* Right: Avatar + Undo/Redo + Zoom + Preview + Upgrade + Publish */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 220, justifyContent: 'flex-end' }}>
        <div style={{
          width: 24, height: 24, borderRadius: '50%',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          flexShrink: 0,
        }} />
        <div style={{ display: 'flex', gap: 2 }}>
          {[
            { icon: <Undo size={18} />, label: 'Undo' },
            { icon: <Redo size={18} />, label: 'Redo' },
          ].map(({ icon, label }) => (
            <div
              key={label}
              title={label}
              style={{ width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', borderRadius: 4, color: '#555' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#F0F0F0')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              {icon}
            </div>
          ))}
        </div>
        <Text size="small" secondary>80%</Text>
        <div style={{ color: '#555' }}>
          <Visible size={18} />
        </div>
        <div style={{ width: 1, height: 20, background: '#E5E5E5' }} />
        <TextButton size="small">Upgrade</TextButton>
        <div style={{
          padding: '5px 16px',
          background: '#116DFF',
          borderRadius: 18,
          cursor: 'pointer',
        }}>
          <span style={{ color: '#fff', fontSize: 13, fontWeight: 500 }}>Publish</span>
        </div>
      </div>
    </div>
  )
}
