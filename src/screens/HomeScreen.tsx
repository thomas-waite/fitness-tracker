import { useState } from 'react'
import { EXERCISES, PROGRAM, getDay } from '../data/program'
import { nextDayKey, nextWorkoutDate } from '../logic/schedule'
import type { AppState, DayKey } from '../types'

export default function HomeScreen({
  state,
  onStart,
  onCustom,
}: {
  state: AppState
  onStart: (dayKey: DayKey) => void
  onCustom: () => void
}) {
  const scheduledKey = nextDayKey(state.logs)
  const [selectedKey, setSelectedKey] = useState<DayKey | null>(null)
  const dayKey = selectedKey ?? scheduledKey
  const day = getDay(dayKey)
  const isScheduled = dayKey === scheduledKey
  const date = nextWorkoutDate(state.logs)
  const isToday = date.toDateString() === new Date().toDateString()

  return (
    <div className="screen home">
      <p className="eyebrow">
        {isScheduled ? (isToday ? 'Today’s Workout' : 'Next Workout') : 'Selected Workout'}
      </p>
      <h1 className="day-title">{day.title.toUpperCase()}</h1>
      {isScheduled && !isToday && (
        <p className="subtle">
          Next scheduled: {date.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
        </p>
      )}
      {!isScheduled && (
        <p className="subtle">
          Usually on {dayKey[0].toUpperCase() + dayKey.slice(1)} · Up next in your program:{' '}
          {getDay(scheduledKey).title}
        </p>
      )}

      <div className="chip-row day-picker">
        {PROGRAM.map((d) => (
          <button
            key={d.dayKey}
            className={d.dayKey === dayKey ? 'chip selected' : 'chip'}
            onClick={() => setSelectedKey(d.dayKey)}
          >
            {d.title}
            {d.dayKey === scheduledKey ? ' •' : ''}
          </button>
        ))}
      </div>

      <ul className="checklist">
        {day.slots.map((slot) => (
          <li key={slot.slotId} className="checklist-item">
            <span className="box">□</span>
            <span>{slot.label ?? EXERCISES[slot.exerciseId].name}</span>
            <span className="target subtle">
              {slot.sets} × {slot.reps}
              {EXERCISES[slot.exerciseId].kind === 'timed' ? ' sec' : ''}
            </span>
          </li>
        ))}
      </ul>

      <p className="progress-line">0 / {day.slots.length} complete</p>

      <button className="btn-primary" onClick={() => onStart(dayKey)}>
        Start Workout
      </button>
      <button className="btn-secondary" onClick={onCustom}>
        Log a custom workout
      </button>
    </div>
  )
}
