import type { Meta, StoryObj } from '@storybook/react-vite'
import { useRef, useState } from 'react'
import { HoverCard, useHoverCard } from './HoverCard'

const meta = {
  title: 'Primitives/HoverCard',
  parameters: {
    docs: {
      description: {
        component:
          "L'**aperçu au survol** d'une chose citée : une carte, une session, une barre de frise. Un bloc qu'on lit sans l'ouvrir, quand un `Tooltip` n'a qu'une phrase.\n\nPortail, position fixe sous l'ancre ou au-dessus quand la place manque, tenu dans la fenêtre. Il ne capte pas le pointeur : c'est l'ancre qui le montre et le retire, et ce qui s'y ferait passe par elle — au doigt, par un `Popover`.\n\n`useHoverCard` donne le délai : 250 ms au survol, pour que le pointeur qui passe n'ouvre rien, et tout de suite au focus. Son `value` sert aux appelants qui n'ont qu'un aperçu pour plusieurs ancres, par un écouteur délégué. Un appelant qui tient déjà l'état du survol (une frise qui éclaire une chaîne) monte `HoverCard` lui-même, sous une `ref`.",
      },
    },
  },
} satisfies Meta<typeof HoverCard>

export default meta
type Story = StoryObj<typeof meta>

const ITEMS = [
  { id: 12, title: 'Refonte de la sidebar', text: "La colonne de gauche garde ses sessions, et les cartes passent dans l'Aperçu." },
  { id: 13, title: 'Corriger la connexion', text: 'Le jeton expiré renvoie à la page de connexion au lieu de casser en silence.' },
]

function Preview({ item }: { item: (typeof ITEMS)[number] }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-meta text-ink-faint">#{item.id}</span>
      <p className="text-sm font-semibold leading-snug text-ink">{item.title}</p>
      <p className="text-xs leading-relaxed text-ink-soft">{item.text}</p>
    </div>
  )
}

function WithHook() {
  const { shown, show, hide } = useHoverCard<(typeof ITEMS)[number]>()
  return (
    <p className="text-sm text-ink">
      Voir{' '}
      {ITEMS.map((item) => (
        <button
          key={item.id}
          type="button"
          className="mx-1 text-accent underline"
          onMouseEnter={(event) => show(event.currentTarget, item)}
          onMouseLeave={hide}
          onFocus={(event) => show(event.currentTarget, item, { immediate: true })}
          onBlur={hide}
        >
          #{item.id}
        </button>
      ))}
      dans le texte.
      {shown ? (
        <HoverCard anchor={shown.anchor}>
          <Preview item={shown.value} />
        </HoverCard>
      ) : null}
    </p>
  )
}

export const Defaut: Story = {
  name: 'Par défaut',
  render: () => <WithHook />,
}

function Controlled() {
  const anchor = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  return (
    <div
      ref={anchor}
      className="h-6 w-48 rounded-sm bg-accent/35"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered ? (
        <HoverCard anchor={anchor}>
          <Preview item={ITEMS[0]!} />
        </HoverCard>
      ) : null}
    </div>
  )
}

export const SousUneRef: Story = {
  name: 'Sous une ref',
  render: () => <Controlled />,
}
