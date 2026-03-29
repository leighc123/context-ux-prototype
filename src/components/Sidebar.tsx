import React from 'react'
import {
  Add,
  AIFilled,
  TextColor,
  Layers,
  Page,
  SiteMap,
  LayoutGallery,
  DataCollection,
  HelpCircle,
} from '@wix/wix-ui-icons-common'

function IconBtn({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div
      title={label}
      style={{
        width: 44, height: 44,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer',
        color: '#555',
        borderRadius: 4,
        flexShrink: 0,
      }}
      onMouseEnter={e => (e.currentTarget.style.background = '#F0F0F0')}
      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
    >
      {icon}
    </div>
  )
}

export function Sidebar() {
  return (
    <div style={{
      width: 44,
      background: '#fff',
      borderRight: '1px solid #E5E5E5',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '4px 0',
      flexShrink: 0,
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <IconBtn icon={<Add size={22} />} label="Add" />
        <IconBtn icon={<AIFilled size={22} />} label="AI" />
        <IconBtn icon={<TextColor size={22} />} label="Text" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <IconBtn icon={<Layers size={22} />} label="Layers" />
        <IconBtn icon={<Page size={22} />} label="Pages" />
        <IconBtn icon={<SiteMap size={22} />} label="Sitemap" />
        <IconBtn icon={<LayoutGallery size={22} />} label="Layouts" />
        <IconBtn icon={<DataCollection size={22} />} label="Data" />
        <IconBtn icon={<HelpCircle size={22} />} label="Help" />
      </div>
    </div>
  )
}
