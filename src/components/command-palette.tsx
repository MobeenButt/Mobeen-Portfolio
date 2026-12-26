import { Command } from 'cmdk'
import { ArrowUpRight, Search } from 'lucide-react'
import { navItems, profile } from '@/content'

export default function CommandPalette({ onClose }: { onClose: () => void }) {
  return (
    <Command.Dialog open onOpenChange={onClose} label="Quick navigation" loop>
      <div className="palette-input">
        <Search size={18} />
        <Command.Input autoFocus placeholder="Find a page or link" />
        <kbd>Esc</kbd>
      </div>
      <Command.List>
        <Command.Empty>No matching pages or links</Command.Empty>
        {navItems.map(item => (
          <Command.Item key={item.id} onSelect={() => {
            onClose()
            window.location.assign(item.href)
          }}>
            {item.label} <ArrowUpRight size={16} />
          </Command.Item>
        ))}
        {profile.socials.map(social => (
          <Command.Item key={social.name} onSelect={() => {
            onClose()
            window.location.assign(social.url)
          }}>
            {social.name} <social.icon size={16} />
          </Command.Item>
        ))}
      </Command.List>
    </Command.Dialog>
  )
}
