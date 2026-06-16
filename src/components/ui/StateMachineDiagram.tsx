type SubscriptionState = 'trialing' | 'active' | 'past_due' | 'paused' | 'cancelled' | 'expired'

interface Props {
  currentState: SubscriptionState
}

const stateGuards: Record<string, string> = {
  trialing: 'Free trial period. No charges yet.',
  active: 'Billing current. Renewal on schedule.',
  past_due: 'Renewal failed. Dunning in progress.',
  paused: 'Merchant-paused. No charges while paused.',
  cancelled: 'Terminal. No further charges.',
  expired: 'Terminal. End date reached.',
}

const nodeTone: Record<string, string> = {
  trialing: 'smdInfo',
  active: 'smdSuccess',
  past_due: 'smdWarning',
  paused: 'smdMuted',
  cancelled: 'smdMuted',
  expired: 'smdMuted',
}

function Node({ state, current }: { state: SubscriptionState; current: SubscriptionState }) {
  const isActive = state === current
  const tone = nodeTone[state]
  const isTerminal = state === 'cancelled' || state === 'expired'
  return (
    <div
      className={`smdNode ${tone} ${isActive ? 'smdNodeCurrent' : ''} ${isTerminal ? 'smdNodeTerminal' : ''}`}
      title={stateGuards[state]}
      aria-current={isActive ? 'true' : undefined}
    >
      <span className="smdNodeLabel">{state.replace('_', '_​')}</span>
      {isActive && <span className="smdPulseRing" aria-hidden="true" />}
    </div>
  )
}

export function StateMachineDiagram({ currentState }: Props) {
  return (
    <div className="stateMachineDiagram" aria-label={`Subscription state machine. Current state: ${currentState}`}>
      <div className="smdRow smdRowTop">
        <Node state="trialing" current={currentState} />
      </div>

      <div className="smdEdgeVertical smdEdgeBrand" aria-hidden="true">
        <span className="smdArrow">↓</span>
        <span className="smdEdgeLabel">charge succeeds</span>
      </div>

      <div className="smdRow smdRowMiddle">
        <Node state="active" current={currentState} />
        <div className="smdEdgeHorizontal" aria-hidden="true">
          <span className="smdEdgeLabelH">pause</span>
          <span className="smdArrowH">→</span>
        </div>
        <Node state="paused" current={currentState} />
      </div>

      <div className="smdEdgeVertical smdEdgeWarning" aria-hidden="true">
        <span className="smdArrow">↓</span>
        <span className="smdEdgeLabel">charge fails</span>
      </div>

      <div className="smdRow smdRowPastDue">
        <Node state="past_due" current={currentState} />
        <div className="smdSelfCure" aria-hidden="true">
          <svg viewBox="0 0 120 28" className="smdSelfCureSvg" aria-hidden="true">
            <path
              d="M 10 24 C 10 4, 110 4, 110 24"
              fill="none"
              stroke="var(--success-600)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <polygon points="108,22 112,26 106,26" fill="var(--success-600)" />
            <text x="60" y="11" textAnchor="middle" fontSize="7" fill="var(--success-600)" fontFamily="var(--font-mono)">
              self-cure / retry succeeds
            </text>
          </svg>
          <div className="smdSelfCureTarget">→ active</div>
        </div>
      </div>

      <div className="smdEdgeVertical smdEdgeDanger" aria-hidden="true">
        <span className="smdArrow">↓</span>
        <span className="smdEdgeLabel">dunning exhausted</span>
      </div>

      <div className="smdRow smdRowBottom">
        <Node state="cancelled" current={currentState} />
        <Node state="expired" current={currentState} />
      </div>

      <p className="smdLegend">
        Hover any state for its guard condition.
        <span className="smdLegendDot smdLegendCurrent" /> current
        <span className="smdLegendDot smdLegendTerminal" /> terminal
      </p>
    </div>
  )
}
