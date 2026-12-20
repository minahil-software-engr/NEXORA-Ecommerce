import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'


function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  actionLabel,
  actionHref,
  headingId,
}) {
  const isCenter = align === 'center'

  return (
    <div className={`section-header ${isCenter ? 'section-header--center' : 'section-header--left'}`}>
      {eyebrow && <p className="eyebrow section-header__eyebrow">{eyebrow}</p>}
      <div className="section-header__row">
        <div className="section-header__heading">
          <h2 className="section-header__title" id={headingId}>
            {title}
          </h2>
          {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
        </div>
        {actionLabel && actionHref && (
          <Link className="section-header__action" to={actionHref}>
            {actionLabel}
            <ArrowRight aria-hidden="true" />
          </Link>

        )}
      </div>
    </div>
  )
}

export default SectionHeader
