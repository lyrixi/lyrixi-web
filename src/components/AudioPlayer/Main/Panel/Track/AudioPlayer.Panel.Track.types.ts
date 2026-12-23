export interface AudioPlayerPanelTrackProps {
  // Value & Display Value
  currentTime?: number
  duration?: number
  volumes?: number[]
  // Status
  disabled?: boolean
  // Style
  className?: string
  // Events
  onSeek?: (time: number) => void
}

export interface AudioPlayerPanelTrackRef {
  element: HTMLDivElement | null
  seekPosition: (seekTime: number) => void
}
