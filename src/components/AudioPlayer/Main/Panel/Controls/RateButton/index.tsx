import React from 'react'

// 内库使用-start
import Text from './../../../../../Text'
// 内库使用-end

type RateButtonProps = {
  // Value & Display Value
  rate?: number
  // Events
  onRateChange?: () => void
}

export default function RateButton({
  // Value & Display Value
  rate = 1,
  // Events
  onRateChange
}: RateButtonProps) {
  return (
    <Text
      className="lyrixi-audioplayer-panel-controls-rate"
      color="default"
      fontSize="m"
      onClick={onRateChange}
    >
      {`${rate}x`}
    </Text>
  )
}
