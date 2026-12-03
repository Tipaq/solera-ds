import * as RadixDialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { IconButton } from './Button'
import { cx } from './cx'
import { useUiLabels } from './labels'

type ContentProps = Omit<ComponentPropsWithRef<typeof RadixDialog.Content>, 'title' | 'children'>

/**
 * La coque de toute fenêtre modale : le voile, le portail, le titre.
 *
 * Elle ne pose aucune géométrie : `className` dit où la fenêtre se tient et ce qu'elle
 * mesure, parce que seules les dérogations du gabarit s'en servent directement — une
 * palette ancrée en haut, les réglages plein écran, une visionneuse. Une fenêtre
 * ordinaire prend `Dialog`, qui pose la feuille.
 *
 * Le titre est obligatoire : sans lui, un lecteur d'écran annonce une fenêtre sans nom.
 * Il est masqué par défaut, pour une fenêtre dont le contenu se nomme lui-même ; le
 * montrer, c'est lui donner une classe.
 */
export function Modal({
  open,
  onOpenChange,
  trigger,
  scrim = true,
  title,
  titleClassName = 'sr-only',
  children,
  ...content
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Le déclencheur, auquel Radix rend le focus à la fermeture. */
  trigger?: ReactNode
  /** Sans voile : pour une fenêtre qui couvre tout l'écran de son propre fond. */
  scrim?: boolean
  title: ReactNode
  titleClassName?: string
  children: ReactNode
} & ContentProps) {
  return (
    <Shell open={open} onOpenChange={onOpenChange} trigger={trigger} scrim={scrim} {...content}>
      <RadixDialog.Title className={titleClassName}>{title}</RadixDialog.Title>
      {children}
    </Shell>
  )
}

function Shell({
  open,
  onOpenChange,
  trigger,
  scrim = true,
  children,
  ...content
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  trigger?: ReactNode
  scrim?: boolean
  children: ReactNode
} & ContentProps) {
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger ? <RadixDialog.Trigger asChild>{trigger}</RadixDialog.Trigger> : null}
      <RadixDialog.Portal>
        {scrim ? <RadixDialog.Overlay className="scrim z-40" /> : null}
        <RadixDialog.Content {...content}>{children}</RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  )
}

/** Ferme la fenêtre qui le contient ; en `asChild`, sur un `Button`. */
export const DialogClose = RadixDialog.Close

/**
 * La description d'une fenêtre `Modal`, que Radix relie à `aria-describedby`. Une
 * fenêtre qui n'en a pas le dit par `aria-describedby={undefined}`.
 */
export const DialogDescription = RadixDialog.Description

const WIDTHS = {
  form: 'sm:w-[min(560px,calc(100vw-2rem))]',
  default: 'sm:w-[min(640px,calc(100vw-2rem))]',
  content: 'sm:w-[min(960px,calc(100vw-2rem))]',
  wide: 'sm:w-[min(1040px,calc(100vw-2rem))]',
} as const

const HEIGHTS = {
  fit: 'max-h-[90dvh]',
  fill: 'h-[90dvh] sm:h-[min(80dvh,760px)]',
} as const

/**
 * Le dialogue : une feuille qui monte du bas au doigt, une boîte centrée au large, et un
 * en-tête qui porte le titre et la fermeture (*Gabarits/Dialogue*).
 *
 * Le corps est libre : `DialogBody` pour la zone qui défile, `DialogFooter` pour les
 * boutons, l'un et l'autre dans un `<form>` si le dialogue en est un.
 *
 * `dismissible={false}` le retient ouvert pendant une action — Échap, le voile et la
 * croix ne ferment plus rien, et la croix se grise pour le dire.
 */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  eyebrow,
  actions,
  width = 'default',
  height = 'fit',
  dismissible = true,
  trigger,
  className,
  children,
  ...content
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  /** Sous le titre, en petit : ce que le dialogue concerne. Reliée à `aria-describedby`. */
  description?: ReactNode
  /** Au-dessus du titre, en petit : un état, une catégorie. */
  eyebrow?: ReactNode
  /** Des gestes d'en-tête, posés avant la fermeture : des `IconButton`. */
  actions?: ReactNode
  /**
   * La largeur au large, seul paramètre libre de la coque : `form` pour un formulaire
   * court, `content` et `wide` pour un dialogue qui montre du contenu.
   */
  width?: keyof typeof WIDTHS
  /** `fill` pour un contenu qui ne doit pas changer la taille de la boîte en arrivant. */
  height?: keyof typeof HEIGHTS
  dismissible?: boolean
  trigger?: ReactNode
  className?: string
  children: ReactNode
} & Omit<ContentProps, 'className'>) {
  const labels = useUiLabels()
  return (
    <Shell
      open={open}
      onOpenChange={(next) => {
        if (next || dismissible) onOpenChange(next)
      }}
      trigger={trigger}
      {...(description ? {} : { 'aria-describedby': undefined })}
      {...content}
      className={cx(
        'surface fixed inset-x-0 bottom-0 z-50 flex flex-col overflow-hidden',
        'rounded-t-xl border border-line shadow-pop outline-none',
        'sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2',
        'sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-xl',
        WIDTHS[width],
        HEIGHTS[height],
        className,
      )}
    >
      <DialogHeader
        title={title}
        eyebrow={eyebrow}
        description={description}
        actions={actions}
        close={
          <DialogClose asChild>
            <IconButton label={labels.close} disabled={!dismissible}>
              <X size={16} />
            </IconButton>
          </DialogClose>
        }
      />
      {children}
    </Shell>
  )
}

/** L'en-tête du dialogue : le même partout, sinon deux dialogues ouverts l'un après l'autre ne se ressemblent pas. */
function DialogHeader({
  title,
  eyebrow,
  description,
  actions,
  close,
}: {
  title: ReactNode
  eyebrow?: ReactNode
  description?: ReactNode
  actions?: ReactNode
  close: ReactNode
}) {
  return (
    <div className="flex shrink-0 items-start gap-2 border-b border-line px-5 py-4">
      {/* À la hauteur de la croix : un titre d'une ligne se centre sur elle, un titre plus
          long part du haut avec elle. */}
      <div className="flex min-h-11 min-w-0 flex-1 flex-col justify-center gap-1">
        {eyebrow ? <p className="text-xs font-medium text-ink-faint">{eyebrow}</p> : null}
        <RadixDialog.Title className="break-words text-heading font-semibold">{title}</RadixDialog.Title>
        {description ? (
          <RadixDialog.Description className="break-words text-xs text-ink-faint">
            {description}
          </RadixDialog.Description>
        ) : null}
      </div>
      {actions}
      {close}
    </div>
  )
}

/**
 * La zone qui défile, entre l'en-tête et les boutons. L'écart entre ses blocs, `gap-*`, est à l'appelant.
 *
 * Ses enfants ne rétrécissent jamais (`*:shrink-0`) : c'est la zone qui défile, pas eux
 * qui s'écrasent. Sans ça, un enfant en `overflow-hidden` — un `<details>`, une carte —
 * tombe à une hauteur nulle dès que le contenu dépasse.
 */
export function DialogBody({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cx('flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-5 *:shrink-0', className)}>
      {children}
    </div>
  )
}

/** Les boutons du dialogue, à droite, l'action principale en dernier. */
export function DialogFooter({ children }: { children: ReactNode }) {
  return <div className="flex shrink-0 justify-end gap-2 border-t border-line px-5 py-4">{children}</div>
}
