import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Checkbox } from './Checkbox'

const meta = {
  title: 'Primitives/Checkbox',
  parameters: {
    docs: {
      description: {
        component:
          "Une case à cocher native, teintée de l'accent, et sa phrase à côté : toute l'étiquette est la cible, et la case se centre sur la première ligne du texte.\n\nElle sert ce qu'on coche avant de valider — une portée, une sélection par lot, une option de dialogue. Ce qui prend effet au clic et s'allume revient à `SwitchRow`.",
      },
    },
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

function Demo({ initial = false, disabled = false, text = 'Fermer aussi les cartes', description }: {
  initial?: boolean
  disabled?: boolean
  text?: string
  description?: string
}) {
  const [checked, setChecked] = useState(initial)
  return (
    <Checkbox checked={checked} onCheckedChange={setChecked} disabled={disabled} description={description} className="text-sm text-ink">
      {text}
    </Checkbox>
  )
}

/** Cochée, décochée, et grisée pendant un aller-retour serveur. */
export const Etats: Story = {
  name: 'États',
  render: () => (
    <div className="flex w-80 flex-col gap-3">
      <Demo initial />
      <Demo />
      <Demo initial disabled text="Pendant l'enregistrement" />
    </div>
  ),
}

/** Un intitulé, et la phrase qui dit ce que cocher change. */
export const AvecDescription: Story = {
  name: 'Avec description',
  render: () => (
    <div className="w-80">
      <Demo
        text="Repartir dans une nouvelle conversation"
        description="La conversation actuelle reste telle quelle ; la restauration part d'une copie."
      />
    </div>
  ),
}

/** La case se tient sur la première ligne, quelle que soit la taille du texte. */
export const LongIntitule: Story = {
  name: 'Intitulé sur plusieurs lignes',
  render: () => (
    <div className="flex w-64 flex-col gap-3">
      <Demo text="Écraser les modifications locales de la compétence par la version du catalogue" />
      <div className="text-xs text-ink-soft">
        <Demo initial text="En petit : la case suit la hauteur de ligne du texte, sans marge à régler" />
      </div>
    </div>
  ),
}

function Selection() {
  const names = ['tdd', 'diagnosing-bugs', 'code-review']
  const [selected, setSelected] = useState(new Set(['tdd']))
  return (
    <ul className="w-72 divide-y divide-line">
      {names.map((name) => (
        <li key={name} className="flex items-center gap-2">
          <Checkbox
            label={`Sélectionner ${name}`}
            checked={selected.has(name)}
            onCheckedChange={(checked) => setSelected((previous) => {
              const next = new Set(previous)
              if (checked) next.add(name)
              else next.delete(name)
              return next
            })}
          />
          <span className="text-sm">{name}</span>
        </li>
      ))}
    </ul>
  )
}

/** Seule, dans une colonne de sélection : la ligne porte l'intitulé, `label` le nom accessible. */
export const Seule: Story = {
  name: 'Seule, en colonne de sélection',
  render: () => <Selection />,
}

function Scopes() {
  const [scopes, setScopes] = useState(new Set<string>(['read']))
  return (
    <div className="grid w-[28rem] grid-cols-2 gap-2">
      {([['read', 'Lire le board'], ['write', 'Écrire sur le board']] as const).map(([scope, hint]) => (
        <Checkbox
          key={scope}
          checked={scopes.has(scope)}
          onCheckedChange={(checked) => setScopes((previous) => {
            const next = new Set(previous)
            if (checked) next.add(scope)
            else next.delete(scope)
            return next
          })}
          description={hint}
          className="rounded-md border border-line px-3 py-2 text-sm text-ink hover:border-line-strong has-checked:border-accent has-checked:bg-accent-wash"
        >
          <code className="font-mono text-xs">{scope}</code>
        </Checkbox>
      ))}
    </div>
  )
}

/** Native, elle laisse son hôte teinter toute la ligne par `has-checked:`. */
export const EnTuile: Story = {
  name: 'En tuile',
  render: () => <Scopes />,
}
