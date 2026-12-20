import {
  CakeIcon,
  CalculatorIcon,
  CalendarRangeIcon,
  FuelIcon,
  GraduationCapIcon,
  LandmarkIcon,
  MilkIcon,
  PercentIcon,
  ScaleIcon,
  SyringeIcon,
  WheatIcon,
} from 'lucide-react'
import type { ComponentType } from 'react'
import type { ToolId } from './tools'

type Icon = ComponentType<{ className?: string }>

/** One lucide icon per calculator, for the kit link cards. */
export const TOOL_ICONS: Record<ToolId, Icon> = {
  percentage: PercentIcon,
  age: CakeIcon,
  'date-difference': CalendarRangeIcon,
  bmi: ScaleIcon,
  scientific: CalculatorIcon,
  cgpa: GraduationCapIcon,
  'fuel-cost': FuelIcon,
  'livestock-vaccination': SyringeIcon,
  'feed-calculator': WheatIcon,
  'dairy-profit': MilkIcon,
}
export const MONEY_ICON: Icon = LandmarkIcon
