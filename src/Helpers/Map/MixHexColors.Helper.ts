export function mixHexColors(color: string, mixColor: string, weight: number) {
  const parseColor = (value: string) =>
    value.match(/[\da-f]{2}/gi)?.map((channel) => parseInt(channel, 16)) ?? []

  const colorChannels = parseColor(color)
  const mixChannels = parseColor(mixColor)

  if (colorChannels.length !== 3 || mixChannels.length !== 3) {
    return color
  }

  const mixedChannels = colorChannels.map((channel, index) =>
    Math.round(channel * weight + mixChannels[index] * (1 - weight))
  )

  return `rgb(${mixedChannels.join(', ')})`
}
