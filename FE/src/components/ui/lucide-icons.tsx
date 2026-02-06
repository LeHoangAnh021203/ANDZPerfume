import * as React from 'react'

type IconProps = React.SVGProps<SVGSVGElement>

const baseProps: IconProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const createIcon = (
  displayName: string,
  children: React.ReactNode,
  viewBox = '0 0 24 24',
) => {
  const Component = React.forwardRef<SVGSVGElement, IconProps>((props, ref) => (
    <svg ref={ref} viewBox={viewBox} {...baseProps} {...props}>
      {children}
    </svg>
  ))

  Component.displayName = displayName
  return Component
}

export const ArrowLeft = createIcon(
  'ArrowLeft',
  <path d="M15 5 9 12l6 7" />,
)

export const ArrowRight = createIcon(
  'ArrowRight',
  <path d="M9 5 15 12 9 19" />,
)

const ChevronRightBase = createIcon('ChevronRight', <path d="M9 6 15 12 9 18" />)
export const ChevronRight = ChevronRightBase
export const ChevronRightIcon = ChevronRightBase

export const ChevronLeftIcon = createIcon(
  'ChevronLeftIcon',
  <path d="M15 6 9 12 15 18" />,
)

export const ChevronDownIcon = createIcon(
  'ChevronDownIcon',
  <path d="M6 10 12 16 18 10" />,
)

export const ChevronUpIcon = createIcon(
  'ChevronUpIcon',
  <path d="M6 14 12 8 18 14" />,
)

export const CircleIcon = createIcon(
  'CircleIcon',
  <circle cx="12" cy="12" r="6" />,
)

export const CheckIcon = createIcon(
  'CheckIcon',
  <path d="M5 12l4 4 10-11" />,
)

export const SearchIcon = createIcon(
  'SearchIcon',
  <>
    <circle cx="11" cy="11" r="6" />
    <line x1="16" y1="16" x2="21" y2="21" />
  </>,
)

export const GripVerticalIcon = createIcon(
  'GripVerticalIcon',
  <>
    <line x1="12" y1="5" x2="12" y2="7" />
    <line x1="12" y1="11" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12" y2="19" />
  </>,
)

export const PanelLeftIcon = createIcon(
  'PanelLeftIcon',
  <>
    <rect x="4" y="5" width="6" height="14" rx="2" />
    <path d="M14 8 19 12 14 16" />
  </>,
)

export const Loader2Icon = createIcon(
  'Loader2Icon',
  <>
    <path d="M12 2v4" />
    <path d="M12 18v4" />
    <path d="M4 12H2" />
    <path d="M22 12h-2" />
    <path d="M5.6 5.6 3.5 3.5" />
    <path d="M18.4 18.4 20.5 20.5" />
  </>,
)

export const MinusIcon = createIcon('MinusIcon', <path d="M7 12h10" />)

const MoreHorizontalBase = createIcon(
  'MoreHorizontal',
  <>
    <circle cx="6" cy="12" r="1.25" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none" />
    <circle cx="18" cy="12" r="1.25" fill="currentColor" stroke="none" />
  </>,
)
export const MoreHorizontal = MoreHorizontalBase
export const MoreHorizontalIcon = MoreHorizontalBase

export const XIcon = createIcon(
  'XIcon',
  <>
    <line x1="6" y1="6" x2="18" y2="18" />
    <line x1="6" y1="18" x2="18" y2="6" />
  </>,
)
export const X = XIcon
