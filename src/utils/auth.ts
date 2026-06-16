export const authStorageKey = 'subpilot.authenticated'

export function isAuthenticated() {
  try {
    return window.localStorage.getItem(authStorageKey) === 'true'
  } catch {
    return false
  }
}

export function setAuthenticated(value: boolean) {
  try {
    window.localStorage.setItem(authStorageKey, value ? 'true' : 'false')
  } catch {
    // Ignore storage failures and fall back to the in-memory navigation flow.
  }
}

export function logout() {
  try {
    window.localStorage.removeItem(authStorageKey)
  } catch {
    // ignore
  }
}
