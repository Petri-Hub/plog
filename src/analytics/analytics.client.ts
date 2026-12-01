type AnalyticsEvents = {
  search_result_selected: {
    result_position: number
    result_count: number
    search_mode: 'query' | 'recent'
  }
  theme_changed: { theme: 'light' | 'dark' }
  post_tldr_opened: { placement: string }
  code_copied: { content_length: number }
  external_link_followed: { destination: string }
}

export const captureEvent = <Name extends keyof AnalyticsEvents>(
  name: Name,
  properties: AnalyticsEvents[Name],
): void => {
  window.posthog?.capture(name, properties)
  window.posthog?.logger?.info(name, properties)
}

export const getClickedValue = ({ target }: MouseEvent, attribute: string): string | null => {
  const element = target instanceof Element ? target.closest(`[${attribute}]`) : null

  return element?.getAttribute(attribute) ?? null
}
