import type { ReactNode } from 'react'

interface SectionProps {
  id?: string
  /** Texte mono affiché dans la marge technique (cartouche) */
  rail: string
  /** Coordonnée mono affichée en bas de marge (repère de lecture du « plan ») */
  coord?: string
  className?: string
  children: ReactNode
}

/**
 * Primitive de layout « Plan à marge technique ».
 * Grille [marge | contenu] sur desktop ; la marge se replie en mobile
 * et son libellé passe au-dessus du contenu.
 */
export function Section({ id, rail, coord, className, children }: SectionProps) {
  return (
    <section id={id} className={`section${className ? ` ${className}` : ''}`}>
      <div className="section__grid">
        <aside className="rail" aria-hidden="true">
          <span className="rail__tag">{rail}</span>
          {coord && <span className="rail__coord">{coord}</span>}
        </aside>
        <div className="section__content">{children}</div>
      </div>
    </section>
  )
}
