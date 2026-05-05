'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BODY_REGION_LABEL, SIDE_LABEL } from '@/data/body-parts'
import {
  EXERCISE_CONCEPT_LABEL,
  TREATMENT_METHOD_LABEL,
} from '@/data/treatment-options'
import { formatDateShort } from '@/lib/utils/date'
import type { Treatment } from '@/features/treatments/domain/types'

type Props = {
  treatment: Treatment
  onClick?: () => void
}

export function TreatmentCard({ treatment, onClick }: Props) {
  const bodySummary = treatment.bodyParts
    .map((p) => {
      const region = BODY_REGION_LABEL[p.region] ?? p.region
      const side = p.side && p.side !== 'both' ? `${SIDE_LABEL[p.side]} ` : ''
      return `${side}${region}`
    })
    .join(', ')

  const methodSummary = treatment.methods
    .map((m) => TREATMENT_METHOD_LABEL[m])
    .filter(Boolean)
    .join(' · ')

  return (
    <Card
      onClick={onClick}
      className="cursor-pointer px-4 py-3 transition hover:border-primary"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">
              {formatDateShort(treatment.date)}
            </span>
            {treatment.exerciseConcept && (
              <Badge variant="secondary" className="text-xs">
                {EXERCISE_CONCEPT_LABEL[treatment.exerciseConcept]}
              </Badge>
            )}
          </div>
          <p className="mt-1 truncate text-sm">
            <span className="font-medium">{bodySummary || '-'}</span>
            {methodSummary && (
              <span className="text-muted-foreground"> · {methodSummary}</span>
            )}
          </p>
          {treatment.comment && (
            <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
              {treatment.comment}
            </p>
          )}
        </div>
      </div>
    </Card>
  )
}
