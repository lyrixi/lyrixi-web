async function getAudioArrayBuffer(source: string): Promise<ArrayBuffer | null> {
  // Blob转ArrayBuffer
  // if (source instanceof Blob) {
  //   return source.arrayBuffer()
  // }

  // url
  try {
    const response = await fetch(source)
    if (response.ok) {
      return response.arrayBuffer()
    }
    console.error(`fetch audio failed(${response.status}):  ${source}`)
  } catch (error) {
    console.error(`fetch audio failed:  ${source}`)
  }

  return null
}

export default getAudioArrayBuffer
