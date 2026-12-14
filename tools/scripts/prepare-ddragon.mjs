import { copyFile, mkdir, rename, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const projectRoot = process.cwd()
const outputDirectory = join(projectRoot, 'apps', 'api', 'src', 'assets', 'ddragon')

const locales = ['en_US', 'pt_BR']
const defaultLocale = 'pt_BR'

const files = ['championFull.json', 'item.json', 'runesReforged.json', 'summoner.json']

async function getVersion() {
  if (process.env.DDRAGON_VERSION?.trim()) {
    return process.env.DDRAGON_VERSION.trim()
  }

  const response = await fetch('https://ddragon.leagueoflegends.com/api/versions.json', {
    signal: AbortSignal.timeout(30_000),
  })

  if (!response.ok) {
    throw new Error(`Unable to retrieve Data Dragon versions: HTTP ${response.status}`)
  }

  const versions = await response.json()
  const latestVersion = versions?.[0]

  if (typeof latestVersion !== 'string' || !latestVersion) {
    throw new Error('The Data Dragon versions endpoint returned an invalid response.')
  }

  return latestVersion
}

async function saveAtomically(destination, content) {
  const temporaryDestination = `${destination}.tmp`

  await writeFile(temporaryDestination, content, 'utf8')
  await rename(temporaryDestination, destination)
}

async function downloadJson(version, locale, fileName) {
  const url = `https://ddragon.leagueoflegends.com/cdn/` + `${version}/data/${locale}/${fileName}`

  const response = await fetch(url, {
    signal: AbortSignal.timeout(60_000),
  })

  if (!response.ok) {
    throw new Error(
      `Unable to download ${locale}/${fileName}: ` + `HTTP ${response.status} (${url})`,
    )
  }

  const content = await response.text()

  try {
    JSON.parse(content)
  } catch {
    throw new Error(`Data Dragon returned invalid JSON for ${locale}/${fileName}.`)
  }

  const localeDirectory = join(outputDirectory, locale)
  const destination = join(localeDirectory, fileName)

  await saveAtomically(destination, content)

  process.stdout.write(`Downloaded ${locale}/${fileName}\n`)
}

async function createLegacyFiles() {
  for (const fileName of files) {
    const source = join(outputDirectory, defaultLocale, fileName)
    const destination = join(outputDirectory, fileName)
    const temporaryDestination = `${destination}.tmp`

    await copyFile(source, temporaryDestination)
    await rename(temporaryDestination, destination)

    process.stdout.write(`Updated legacy file: ${fileName}\n`)
  }
}

async function main() {
  const version = await getVersion()

  process.stdout.write(`Preparing Data Dragon ${version} (${locales.join(', ')})\n`)

  await Promise.all(
    locales.map(async (locale) => {
      const localeDirectory = join(outputDirectory, locale)

      await mkdir(localeDirectory, { recursive: true })

      await Promise.all(files.map((fileName) => downloadJson(version, locale, fileName)))
    }),
  )

  // Mantém os arquivos pt_BR nos caminhos utilizados atualmente
  // pelos módulos da API.
  await createLegacyFiles()

  process.stdout.write(`Data Dragon assets saved to ${outputDirectory}\n`)
}

main().catch((error) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`)

  process.exitCode = 1
})
