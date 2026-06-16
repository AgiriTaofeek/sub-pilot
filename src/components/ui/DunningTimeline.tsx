import { dunningSteps } from '../../data/subpilot-content'

export function DunningTimeline() {
  return (
    <div className="dunningTimeline" aria-label="Dunning campaign timeline">
      <div className="dtSteps">
        {dunningSteps.map((step, i) => (
          <div key={step.dayOffset} className={`dtStep dtStep--${step.tone}`}>
            <div className="dtNode" aria-hidden="true">
              <span className="dtNodeInner" />
            </div>
            {i < dunningSteps.length - 1 && (
              <div className="dtLine" aria-hidden="true" />
            )}
            <div className="dtContent">
              <div className="dtDayLabel">Day {step.dayOffset}</div>
              <div className="dtStepLabel">{step.label}</div>
              <div className="dtStepDetail">{step.detail}</div>
              {step.template && (
                <div className="dtTemplate">{step.template}</div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="dtSelfCureNote" aria-label="Self-cure recovery path">
        <span className="dtSelfCureIcon" aria-hidden="true">↩</span>
        <span>
          Subscriber can self-cure at any step — every failure email includes a secure portal link that clears dunning on payment.
        </span>
      </div>
    </div>
  )
}
