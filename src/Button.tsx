import type { ButtonHTMLAttributes, ComponentPropsWithRef, ReactNode } from 'react'
import { TooltipButton } from './Tooltip'
import { cx } from './cx'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
/**
 * `row` : un geste dans une ligne de panneau, 32 px (44 au doigt), en `text-xs`.
 * `tool` : la hauteur de `sm` en `text-xs`, celle des outils d'un panneau et des gestes
 * d'une tuile (« Lancer », « Terminal »).
 */
export type ButtonSize = 'row' | 'tool' | 'sm' | 'md'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-ink shadow-card transition-colors hover:bg-accent-hover',
  secondary: 'surface border border-line text-ink hover:border-line-strong',
  ghost: 'text-ink-soft hover:bg-surface-high hover:text-ink',
  danger: 'text-critical hover:bg-critical/12',
}

const SIZES: Record<ButtonSize, string> = {
  row: 'h-8 px-2 text-xs gap-1 pointer-coarse:h-11 pointer-coarse:min-w-11',
  tool: 'h-11 min-w-11 px-2.5 text-xs gap-1.5 md:h-9 md:min-w-0 pointer-coarse:h-11 pointer-coarse:min-w-11',
  sm: 'h-11 min-w-11 px-3 text-sm gap-1.5 md:h-9 md:min-w-0 pointer-coarse:h-11 pointer-coarse:min-w-11',
  md: 'tap-target px-4 text-sm gap-2',
}

const BASE = cx(
  'inline-flex items-center justify-center rounded-md font-medium whitespace-nowrap',
  'transition-[background,border-color,filter,color] duration-150',
  'disabled:pointer-events-none disabled:opacity-45',
)

/**
 * Les classes de `Button`, pour ce qui doit en avoir la forme sans être un `<button>` :
 * un lien du routeur, un lien externe. Un `<button>` prend `Button`.
 */
export function buttonClass({ variant = 'primary', size = 'md' }: { variant?: ButtonVariant; size?: ButtonSize } = {}) {
  return cx(BASE, VARIANTS[variant], SIZES[size])
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={cx(buttonClass({ variant, size }), className)}
    >
      {icon}
      {children}
    </button>
  )
}

interface IconButtonProps extends ComponentPropsWithRef<'button'> {
  /** Obligatoire : un bouton sans texte doit porter son intitulé pour les lecteurs d'écran. */
  label: string
  /**
   * `md` respecte la cible tactile de 44px ; `sm` est réservé aux listes denses ; `tool`
   * a la hauteur de `Button size="sm"`, pour la ligne d'outils d'un panneau.
   */
  size?: IconButtonSize
  /** `float` : le rond posé par-dessus un contenu qui défile (« descendre en bas »). */
  variant?: IconButtonVariant
  children: ReactNode
}

// Une classe de taille passée par className ne l'emporterait pas : Tailwind ordonne
// ses utilitaires lui-même, l'ordre dans la chaîne ne décide de rien.
const ICON_SIZES = {
  sm: 'size-11 md:size-7 pointer-coarse:size-11',
  tool: 'size-11 md:size-9 pointer-coarse:size-11',
  md: 'size-11',
} as const

export type IconButtonSize = keyof typeof ICON_SIZES

const ICON_VARIANTS = {
  plain: 'rounded-md text-ink-faint hover:bg-surface-high hover:text-ink',
  float: 'surface rounded-full border border-line text-ink-soft shadow-float hover:text-ink',
} as const

export type IconButtonVariant = keyof typeof ICON_VARIANTS

/** Les classes d'`IconButton`, pour un lien fait d'une seule icône. */
export function iconButtonClass({ size = 'md', variant = 'plain' }: { size?: IconButtonSize; variant?: IconButtonVariant } = {}) {
  return cx(
    'inline-flex shrink-0 items-center justify-center transition-colors',
    'disabled:pointer-events-none disabled:opacity-45',
    ICON_VARIANTS[variant],
    ICON_SIZES[size],
  )
}

export function IconButton({ label, size = 'md', variant = 'plain', children, className, ...props }: IconButtonProps) {
  return (
    <TooltipButton
      {...props}
      aria-label={label}
      title={props.title ?? label}
      className={cx(iconButtonClass({ size, variant }), className)}
    >
      {children}
    </TooltipButton>
  )
}
