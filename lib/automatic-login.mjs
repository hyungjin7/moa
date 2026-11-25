// A failed/declined check returns with auto=0, so it never loops.
// local=1 is the emergency native-login entry point.
export function automaticLoginUrl(enabled, search) {
  const params = new URLSearchParams(search)
  if (!enabled || params.has('msg') || params.get('auto') === '0' || params.get('local') === '1') return null
  return '/api/oidc/login?' + new URLSearchParams({ next: params.get('next') || '/', automatic: '1' })
}
