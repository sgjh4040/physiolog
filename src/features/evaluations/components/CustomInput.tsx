'use client'

import { useFieldArray, useFormContext } from 'react-hook-form'
import { Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { EvaluationFormValues } from '@/features/evaluations/domain/schema'

export function CustomInput() {
  const { control, register, formState } = useFormContext<EvaluationFormValues>()
  const { fields, append, remove } = useFieldArray({ control, name: 'custom' })
  const error = formState.errors.custom

  return (
    <div className="flex flex-col gap-2">
      {fields.length === 0 ? (
        <p className="rounded-md border border-dashed py-4 text-center text-sm text-muted-foreground">
          커스텀 평가 항목 없음 (예: FMS, PSFS, SANE 등)
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {fields.map((field, idx) => (
            <div
              key={field.id}
              className="flex items-center gap-2 rounded-md border bg-background p-3"
            >
              <Input
                placeholder="항목명 (예: FMS)"
                {...register(`custom.${idx}.name`)}
                className="flex-1"
              />
              <Input
                placeholder="값 (예: 14)"
                {...register(`custom.${idx}.value`)}
                className="flex-1"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => remove(idx)}
                aria-label="항목 제거"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        onClick={() => append({ name: '', value: '' })}
      >
        <Plus className="mr-1 h-4 w-4" />평가 항목 추가
      </Button>

      {error && typeof error.message === 'string' && (
        <p className="text-sm text-destructive">{error.message}</p>
      )}
    </div>
  )
}
