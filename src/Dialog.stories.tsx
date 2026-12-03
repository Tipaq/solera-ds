import type { Meta, StoryObj } from '@storybook/react-vite'
import { RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { Button, IconButton } from './Button'
import { Dialog, DialogBody, DialogFooter } from './Dialog'
import { Field } from './Field'

const meta = {
  title: 'Primitives/Dialog',
  parameters: {
    docs: {
      description: {
        component:
          "Le dialogue de *Gabarits/Dialogue* : une **feuille** qui monte du bas au doigt, une **boîte centrée** au large.\n\nL'en-tête est posé par le composant — titre, description, gestes, fermeture — parce que c'est lui qui dérivait d'un dialogue à l'autre. Le corps est libre : `DialogBody` défile, `DialogFooter` porte les boutons.\n\n`width` est le seul paramètre libre de la coque. `dismissible={false}` retient le dialogue ouvert pendant une action.\n\n`Modal` est la coque nue, sans géométrie : pour les dérogations du gabarit seulement (palette, réglages plein écran, visionneuse).",
      },
    },
  },
  args: { open: false, onOpenChange: () => {}, title: '', children: null },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

function Formulaire() {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Nouvelle carte
      </Button>
      <Dialog open={open} onOpenChange={setOpen} title="Nouvelle carte" width="form" dismissible={!busy}>
        <form
          className="flex min-h-0 flex-col"
          onSubmit={(event) => {
            event.preventDefault()
            setBusy(true)
            setTimeout(() => {
              setBusy(false)
              setOpen(false)
            }, 1200)
          }}
        >
          <DialogBody className="gap-4">
            <Field label="Titre" defaultValue="Un Dialog partagé" />
            <p className="text-xs text-ink-faint">Pendant l'envoi, ni Échap ni la croix ne ferment.</p>
          </DialogBody>
          <DialogFooter>
            <Button type="button" variant="ghost" disabled={busy} onClick={() => setOpen(false)}>
              Annuler
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? 'Création…' : 'Créer'}
            </Button>
          </DialogFooter>
        </form>
      </Dialog>
    </>
  )
}

export const Formulaire_: Story = {
  name: 'Formulaire',
  render: () => <Formulaire />,
}

function Contenu() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Mise à jour
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Mettre à jour « relire-une-pr »"
        description="catalogue · a1b2c3d → e4f5a6b"
        eyebrow="Mise à jour disponible"
        actions={
          <IconButton label="Relire">
            <RefreshCw size={16} />
          </IconButton>
        }
        width="content"
        height="fill"
      >
        <DialogBody className="gap-3">
          {Array.from({ length: 40 }, (_, line) => (
            <p key={line} className="font-mono text-xs text-ink-soft">
              + ligne {line + 1}
            </p>
          ))}
        </DialogBody>
      </Dialog>
    </>
  )
}

export const Contenu_: Story = {
  name: 'Contenu',
  render: () => <Contenu />,
}
