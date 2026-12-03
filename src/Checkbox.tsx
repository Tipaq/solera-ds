import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from './cx'

/**
 * Une case à cocher : la case native, teintée de l'accent, et sa phrase à côté.
 *
 * Native, et non dessinée : elle garde le clavier, le formulaire et le sélecteur
 * `:checked` — un hôte peut teinter toute sa ligne par `has-checked:`. Toute
 * l'étiquette est la cible, et la case se centre sur la **première ligne** du texte
 * (`h-[1lh]`), quelle que soit sa taille : un intitulé qui passe à la ligne ne la
 * fait pas descendre au milieu du paragraphe.
 *
 * Case ou interrupteur : la case se coche dans un formulaire ou une sélection qu'on
 * valide ensuite — une portée, des éléments à traiter par lot, une option de dialogue.
 * Ce qui prend effet au clic et s'allume, c'est `SwitchRow`.
 *
 * Sans `children`, la case est seule — une colonne de sélection, où la ligne dit déjà
 * ce qu'on coche — et `label` devient son nom accessible ; la cible fait alors 44 px
 * de haut.
 */
export function Checkbox({
  checked,
  onCheckedChange,
  disabled = false,
  label,
  description,
  children,
  className,
  ...props
}: Omit<ComponentPropsWithRef<'label'>, 'onChange'> & {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
  /** Nom accessible de la case seule. Avec `children`, c'est eux qui la nomment. */
  label?: string
  /** La phrase qui précise l'intitulé, dessous, en plus discret. */
  description?: ReactNode
  children?: ReactNode
}) {
  const box = (
    <input
      type="checkbox"
      checked={checked}
      disabled={disabled}
      aria-label={children ? undefined : label}
      onChange={(event) => onCheckedChange(event.target.checked)}
      className="size-4 shrink-0 accent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-default"
    />
  )
  if (!children) {
    return (
      <label {...props} className={cx('flex min-h-11 min-w-7 shrink-0 items-center justify-center', disabled && 'opacity-45', className)}>
        {box}
      </label>
    )
  }
  return (
    <label {...props} className={cx('flex items-start gap-2', disabled ? 'opacity-45' : 'cursor-pointer', className)}>
      <span className="flex h-[1lh] shrink-0 items-center">{box}</span>
      <span className="min-w-0 flex-1">
        {children}
        {description ? <span className="mt-0.5 block text-meta text-ink-faint">{description}</span> : null}
      </span>
    </label>
  )
}
