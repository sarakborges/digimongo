import sharp from 'sharp'

const species = [
  ['shaomon', 'Xiaomon'],
  ['tsumemon', 'Tsumemon'],
  ['puchimeramon', 'Peti Meramon'],
  ['pagumon', 'Pagumon'],
  ['munmon', 'Moonmon'],
  ['kyokyomon', 'Kyokyomon'],
  ['furimon', 'Frimon'],
  ['furafimon', 'Fluffymon'],
  ['chicchimon', 'Chicchimon'],
  ['chappumon', 'Chapmon'],
  ['kapurimon', 'Caprimon'],
  ['baumon', 'Bowmon'],
  ['bosamon', 'Bosamon'],
  ['bibimon', 'Bibimon'],
  ['pusurimon', 'Pusurimon'],
  ['puyoyomon', 'Puyoyomon'],
  ['sakuttomon', 'Sakuttomon']
]

const headers = {
  'User-Agent': 'DigimongoArtworkImporter/1.0 (https://github.com/sarakborges/digimongo)',
  Accept: 'application/json, text/html, image/avif,image/webp,image/apng,image/*,*/*;q=0.8'
}

async function request(url) {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(30000) })
  if (!response.ok) throw new Error('HTTP ' + response.status + ' for ' + url)
  return response
}

async function api(params) {
  const url = new URL('https://wikimon.net/api.php')
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value)
  const response = await request(url)
  return response.json()
}

async function resolvePageImage(pageName) {
  try {
    const data = await api({
      action: 'query',
      format: 'json',
      prop: 'pageimages',
      pithumbsize: '1200',
      titles: pageName
    })
    const page = Object.values(data.query?.pages ?? {})[0]
    const image = page?.original?.source ?? page?.thumbnail?.source
    if (image) return image
  } catch (error) {
    process.stdout.write('pageimages API fallback for ' + pageName + ': ' + error.message + '\n')
  }

  try {
    const data = await api({
      action: 'parse',
      format: 'json',
      page: pageName,
      prop: 'images'
    })
    const filenames = (data.parse?.images ?? [])
      .filter((name) => /\.(jpe?g|png|webp)$/i.test(name))
      .sort((a, b) => {
        const target = pageName.toLowerCase().replace(/[^a-z0-9]/g, '')
        const score = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, '').includes(target) ? 0 : 1
        return score(a) - score(b)
      })

    for (const filename of filenames) {
      const info = await api({
        action: 'query',
        format: 'json',
        prop: 'imageinfo',
        iiprop: 'url',
        iiurlwidth: '1200',
        titles: 'File:' + filename
      })
      const filePage = Object.values(info.query?.pages ?? {})[0]
      const file = filePage?.imageinfo?.[0]
      if (file?.thumburl ?? file?.url) return file.thumburl ?? file.url
    }
  } catch (error) {
    process.stdout.write('parse API fallback for ' + pageName + ': ' + error.message + '\n')
  }

  const htmlResponse = await request('https://wikimon.net/' + encodeURIComponent(pageName).replace(/%20/g, '_'))
  const html = await htmlResponse.text()
  const match = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)
    ?? html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)
  if (match?.[1]) return match[1].replace(/&amp;/g, '&')

  throw new Error('No image found on Wikimon page ' + pageName)
}

function removeConnectedWhiteBackground(input, width, height) {
  const visited = new Uint8Array(width * height)
  const queue = new Int32Array(width * height)
  let head = 0
  let tail = 0

  const isBackground = (index) => {
    const offset = index * 4
    const red = input[offset]
    const green = input[offset + 1]
    const blue = input[offset + 2]
    const light = red > 218 && green > 218 && blue > 218
    const neutral = Math.max(red, green, blue) - Math.min(red, green, blue) < 32
    return input[offset + 3] > 0 && light && neutral
  }

  const enqueue = (index) => {
    if (!visited[index] && isBackground(index)) {
      visited[index] = 1
      queue[tail++] = index
    }
  }

  for (let x = 0; x < width; x += 1) {
    enqueue(x)
    enqueue((height - 1) * width + x)
  }
  for (let y = 0; y < height; y += 1) {
    enqueue(y * width)
    enqueue(y * width + width - 1)
  }

  while (head < tail) {
    const index = queue[head++]
    input[index * 4 + 3] = 0
    const x = index % width
    const y = Math.floor(index / width)
    if (x > 0) enqueue(index - 1)
    if (x + 1 < width) enqueue(index + 1)
    if (y > 0) enqueue(index - width)
    if (y + 1 < height) enqueue(index + width)
  }

  return input
}

async function importSpecies(id, pageName) {
  const imageUrl = await resolvePageImage(pageName)
  const response = await request(imageUrl)
  const source = Buffer.from(await response.arrayBuffer())
  if (source.length < 5000) {
    throw new Error('Image source is unexpectedly small (' + source.length + ' bytes): ' + imageUrl)
  }

  const { data, info } = await sharp(source)
    .rotate()
    .resize(320, 320, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  if (info.width !== 320 || info.height !== 320 || info.channels !== 4) {
    throw new Error('Unexpected image dimensions or format for ' + id)
  }

  const transparent = removeConnectedWhiteBackground(data, info.width, info.height)
  const output = await sharp(transparent, {
    raw: { width: info.width, height: info.height, channels: info.channels }
  }).png().toBuffer()

  if (output.length < 5000) {
    throw new Error('Processed image is unexpectedly small (' + output.length + ' bytes): ' + id)
  }

  await import('node:fs/promises').then(({ writeFile }) =>
    writeFile('public/digimons/' + id + '.png', output)
  )
  process.stdout.write(id + ': ' + output.length + ' bytes from ' + imageUrl + '\n')
}

for (const [id, pageName] of species) {
  await importSpecies(id, pageName)
}

process.stdout.write('Imported ' + species.length + ' Digimon artworks.\n')
