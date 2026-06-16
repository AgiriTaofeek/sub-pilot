import { eventStreamItems } from '../../data/subpilot-content'

const statusIcon = {
  success: '✓',
  danger: '✗',
  warning: '⚠',
  pending: '●',
}

const statusClass = {
  success: 'estSuccess',
  danger: 'estDanger',
  warning: 'estWarning',
  pending: 'estPending',
}

export function EventStreamTerminal() {
  return (
    <div className="eventTerminal" aria-label="Subscription lifecycle event stream">
      <div className="estHeader">
        <span className="estLiveDot" aria-hidden="true" />
        <span className="estHeaderLabel">Live</span>
        <span className="estHeaderTitle">Subscription lifecycle</span>
      </div>
      <div className="estBody">
        {eventStreamItems.map((item, i) => (
          <div key={`${item.event}-${i}`}>
            {item.separator && (
              <div className="estSeparator" aria-hidden="true">
                <span />
                <span className="estSeparatorLabel">next cycle</span>
                <span />
              </div>
            )}
            <div
              className={`estRow ${statusClass[item.status]}`}
              style={{ animationDelay: `${i * 180}ms` }}
            >
              <span className="estTime">{item.time}</span>
              <span className="estEvent">{item.event}</span>
              <span className="estMeta">{item.meta}</span>
              <span className="estIcon" aria-hidden="true">{statusIcon[item.status]}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="estFooter">
        <span className="estNomba">Powered by Nomba</span>
        <span className="estFootNote">Charge + Transfers API</span>
      </div>
    </div>
  )
}
