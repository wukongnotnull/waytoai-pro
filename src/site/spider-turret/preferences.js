const KEY = 'spider-turret-audio'

export function readAudioPreference() {
  const preference = { sfx: false, music: false }
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY))
    if (saved && typeof saved.sfx === 'boolean') preference.sfx = saved.sfx
    if (saved && typeof saved.music === 'boolean') preference.music = saved.music
  } catch { /* Private browsing and corrupt storage retain silent defaults. */ }
  return preference
}

export function saveAudioPreference(preference) {
  try { window.localStorage.setItem(KEY, JSON.stringify(preference)) } catch { /* Storage is optional. */ }
}
