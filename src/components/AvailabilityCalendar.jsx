import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function AvailabilityCalendar({ bookedDates = [], onDateSelect, selectedDate, interactive = false, markedDates = [], onToggleDate }) {
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const firstDay = new Date(viewYear, viewMonth, 1).getDay()

  const formatDate = (y, m, d) => {
    const mm = String(m + 1).padStart(2, '0')
    const dd = String(d).padStart(2, '0')
    return `${y}-${mm}-${dd}`
  }

  const isBooked = (dateStr) => bookedDates.includes(dateStr)
  const isSelected = (dateStr) => dateStr === selectedDate
  const isToday = (y, m, d) => y === today.getFullYear() && m === today.getMonth() && d === today.getDate()
  const isPast = (y, m, d) => new Date(y, m, d) < new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const isMarked = (dateStr) => markedDates.includes(dateStr)

  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear((y) => y - 1); setViewMonth(11) }
    else setViewMonth((m) => m - 1)
  }
  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear((y) => y + 1); setViewMonth(0) }
    else setViewMonth((m) => m + 1)
  }

  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December']
  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

  const handleDayClick = (dateStr, booked, past) => {
    if (interactive && onToggleDate) {
      onToggleDate(dateStr)
      return
    }
    if (booked || past) return
    if (onDateSelect) onDateSelect(dateStr)
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 select-none">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={prevMonth}
          id="cal-prev-month"
          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h3 className="font-semibold text-gray-800 text-base">
          {monthNames[viewMonth]} {viewYear}
        </h3>
        <button
          onClick={nextMonth}
          id="cal-next-month"
          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Day names */}
      <div className="grid grid-cols-7 mb-2">
        {dayNames.map((d) => (
          <div key={d} className="text-center text-xs font-medium text-gray-400 py-1">{d}</div>
        ))}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 gap-0.5">
        {/* Empty cells */}
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} className="calendar-day calendar-day-empty" />
        ))}
        {/* Day cells */}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1
          const dateStr = formatDate(viewYear, viewMonth, day)
          const booked = isBooked(dateStr)
          const selected = isSelected(dateStr)
          const todayDay = isToday(viewYear, viewMonth, day)
          const past = isPast(viewYear, viewMonth, day)
          const marked = isMarked(dateStr)

          let cls = 'calendar-day '
          if (selected) cls += 'calendar-day-selected '
          else if (booked || (interactive && marked)) cls += 'calendar-day-booked '
          else if (past) cls += 'text-gray-300 cursor-not-allowed '
          else cls += 'calendar-day-available '
          if (todayDay && !selected) cls += 'calendar-day-today '

          return (
            <button
              key={day}
              id={`cal-day-${dateStr}`}
              className={cls}
              onClick={() => handleDayClick(dateStr, booked, past)}
              disabled={!interactive && (booked || past)}
              title={booked ? 'Not available' : dateStr}
            >
              {day}
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-green-100 border border-green-300" />
          <span className="text-xs text-gray-500">Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-100 border border-red-300" />
          <span className="text-xs text-gray-500">Booked</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#4f46e5]" />
          <span className="text-xs text-gray-500">Selected</span>
        </div>
      </div>
    </div>
  )
}
