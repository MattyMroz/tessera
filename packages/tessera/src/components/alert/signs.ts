import CircleAlert from 'lucide-react/icons/circle-alert'
import CircleCheck from 'lucide-react/icons/circle-check'
import Info from 'lucide-react/icons/info'
import TriangleAlert from 'lucide-react/icons/triangle-alert'
import type { ComponentType } from 'react'
import type { MARK_TONES } from '../../blocks/mark/mark'

type Signs = Readonly<Record<(typeof MARK_TONES)[number], ComponentType>>

export const SIGNS: Signs = { danger: CircleAlert, success: CircleCheck, warning: TriangleAlert, info: Info }
