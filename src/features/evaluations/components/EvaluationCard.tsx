'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDateShort } from '@/lib/utils/date'
import type { Evaluation } from '@/features/evaluations/domain/types'

type Props = {
  evaluation: Evaluation
  onClick?: () => void
}

export function EvaluationCard({ evaluation, onClick }: Props) {
  const summary = buildSummary(evaluation)

  return (
    <Card
      onClick={onClick}
      className="cursor-pointer px-4 py-3 transition hover:border-primary"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium">
          {formatDateShort(evaluation.date)}
        </span>
        <div className="flex flex-wrap gap-1">
          {summary.map((s) => (
            <Badge key={s} variant="secondary" className="text-xs">
              {s}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  )
}

function buildSummary(e: Evaluation): string[] {
  const out: string[] = []
  if (typeof e.vas === 'number') out.push(`VAS ${e.vas}`)
  if (e.rom && e.rom.length > 0) out.push(`ROM ${e.rom.length}`)
  if (e.mmt && e.mmt.length > 0) out.push(`MMT ${e.mmt.length}`)
  if (e.bodyMeasurement && e.bodyMeasurement.length > 0)
    out.push(`계측 ${e.bodyMeasurement.length}`)
  if (e.custom && e.custom.length > 0) out.push(`기타 ${e.custom.length}`)
  if (out.length === 0) out.push('비어 있음')
  return out
}
