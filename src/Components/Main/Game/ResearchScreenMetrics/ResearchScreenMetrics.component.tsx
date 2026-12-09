import { getTextLocale, getTexts } from '../../../../Helpers/Language'

type ResearchScreenMetricsProps = {
  discoveredPatternsCount: number
  digimonsComposed: number
}

export function ResearchScreenMetrics({
  discoveredPatternsCount,
  digimonsComposed
}: ResearchScreenMetricsProps) {
  const numberFormatter = new Intl.NumberFormat(getTextLocale())

  return (
    <dl
      className="research-screen-metrics"
      aria-label={getTexts('GAME_PLAYER_PROFILE_METRICS_RESEARCH')}
    >
      <div>
        <dt>{getTexts('GAME_PLAYER_PROFILE_DISCOVERED_PATTERNS')}</dt>
        <dd>{numberFormatter.format(discoveredPatternsCount)}</dd>
      </div>
      <div>
        <dt>{getTexts('GAME_PLAYER_PROFILE_DIGIMONS_COMPOSED')}</dt>
        <dd>{numberFormatter.format(digimonsComposed)}</dd>
      </div>
    </dl>
  )
}
