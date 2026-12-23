/**
 *
 * @param target
 * @returns
 */
function getTouchTargetType(target: EventTarget | null): 'bullet' | 'polygon' | '' {
  if (!(target instanceof SVGElement)) {
    return ''
  }

  if (target.classList.contains('lyrixi-imageannotation-svg-bullet')) {
    return 'bullet'
  }

  if (target.classList.contains('lyrixi-imageannotation-svg-polygon')) {
    return 'polygon'
  }

  return ''
}

export default getTouchTargetType
