import { existsSync, statSync } from 'node:fs'

export function isExistingFile(full) {
  return existsSync(full) && statSync(full).isFile()
}

export function requireHomeIslandFilename(files) {
  const name = files.find(
    (f) =>
      (f.includes('home-client') || f.includes('HomeLayout')) &&
      f.endsWith('.js'),
  )
  if (!name) {
    throw new Error('missing home island JS in dist/assets')
  }
  return name
}
