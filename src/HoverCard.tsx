import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'

/** Écart entre l'ancre et l'aperçu, et marge gardée au bord de la fenêtre. */
const GAP = 6
const EDGE = 8
/** Le temps de survol avant l'aperçu : le pointeur qui ne fait que passer n'en ouvre pas. */
const HOVER_DELAY_MS = 250

type Anchor = Element | RefObject<Element | null>

function rectOf(anchor: Anchor): DOMRect | undefined {
  return ('current' in anchor ? anchor.current : anchor)?.getBoundingClientRect()
}

/**
 * L'aperçu au survol : ce qu'on sait d'une chose citée, lu sans l'ouvrir.
 *
 * Sorti du flux par un portail, en position fixe sous l'ancre, ou au-dessus quand la
 * place manque, et tenu dans la fenêtre. Posé en absolu, il agrandissait le conteneur
 * qui défile et y faisait naître une barre de défilement.
 *
 * Il se lit, il ne s'utilise pas : il ne capte pas le pointeur, et c'est l'ancre qui le
 * montre et le retire. Ce qui s'y fait passe par l'ancre (un clic qui mène à la chose)
 * ou par un `Popover`, qui reste la seule voie au doigt.
 *
 * La mesure attend un effet passif : quand l'ancre et l'aperçu montent ensemble, l'effet
 * de mise en page de l'enfant passe avant que React pose la ref de l'ancre, son parent.
 * D'ici là, il est hors de l'écran et invisible : rien ne clignote.
 */
export function HoverCard({ anchor, children }: { anchor: Anchor; children: ReactNode }) {
  const card = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null)
  useEffect(() => {
    const a = rectOf(anchor)
    const c = card.current?.getBoundingClientRect()
    if (!a || !c) return
    const below = a.bottom + GAP + c.height <= window.innerHeight - EDGE
    const top = below ? a.bottom + GAP : Math.max(EDGE, a.top - GAP - c.height)
    const left = Math.min(Math.max(EDGE, a.left), window.innerWidth - c.width - EDGE)
    setPosition({ left, top })
  }, [anchor])
  return createPortal(
    <div
      ref={card}
      role="tooltip"
      className="surface pointer-events-none fixed z-[100] w-80 max-w-[calc(100vw-1rem)] rounded-lg border border-line p-3 text-left shadow-pop"
      style={position ?? { left: -9999, top: 0, visibility: 'hidden' }}
    >
      {children}
    </div>,
    document.body,
  )
}

/**
 * Quand montrer un `HoverCard`, et sous quoi : après un temps au survol, tout de suite
 * au focus, plus du tout dès qu'on part. `value` est ce que l'aperçu montrera, pour les
 * appelants qui n'ont qu'un aperçu pour plusieurs ancres (un écouteur délégué).
 */
export function useHoverCard<T = null>() {
  const [shown, setShown] = useState<{ anchor: Element; value: T } | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  const show = useCallback((anchor: Element, value: T, { immediate = false }: { immediate?: boolean } = {}) => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setShown({ anchor, value }), immediate ? 0 : HOVER_DELAY_MS)
  }, [])
  const hide = useCallback(() => {
    if (timer.current) clearTimeout(timer.current)
    setShown(null)
  }, [])

  return { shown, show, hide }
}
