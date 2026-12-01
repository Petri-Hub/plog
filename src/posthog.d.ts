interface Window {
  posthog?: {
    capture: (event: string, properties?: Record<string, unknown>) => void
    logger?: {
      info: (message: string, attributes?: Record<string, unknown>) => void
    }
  }
}
