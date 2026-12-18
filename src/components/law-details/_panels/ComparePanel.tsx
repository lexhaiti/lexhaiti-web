/**
 * Side-by-side compare panel — word-level diff between two versions of
 * a single article. Receives the full version list with body text from
 * the parent ArticleViewer and computes the diff locally so editors can
 * see deletions and additions inline.
 *
 * Diff algorithm: classic LCS over word tokens, then a single backward
 * walk to produce the edit script. HTML tags are stripped before
 * tokenization so the diff reflects content changes only, not markup
 * differences from Tiptap's serializer.
 */
'use client'

import React, { useMemo, useState } from 'react'
import { ArrowLeftRight } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { ArticleVersionRead } from '@/lib/api/endpoints'
import { diffHtml, type DiffOp } from '@/lib/diff/word-diff'
import { formatLongDate } from '@/lib/format/date'

interface ComparePanelProps {
  /** Full version rows including body text. Newest-first ordering is
   *  preserved from the parent; the diff doesn't care about order. */
  versions: ArticleVersionRead[]
  currentLang: 'fr' | 'ht'
  /** Fallback date for a version whose ``effective_from`` is blank —
   *  typically the parent LegalText's publication_date. The first
   *  version of an imported article usually carries no date of its
   *  own, and without this it read as a bare "v1" while the timeline
   *  beside it showed the law's own date. Same prop, same meaning and
   *  same source as ``VersionsPanel``'s. */
  defaultFromDate?: string | null
}

/**
 * Render a single side of the diff. ``side`` controls which op gets
 * styled: the left column highlights deletions (what existed in the
 * older version but not the newer), the right column highlights
 * insertions. The other side's marker is skipped so each column reads
 * as a clean version of that text.
 */
function renderSide(ops: DiffOp[], side: 'old' | 'new') {
  const nodes: React.ReactNode[] = []
  let key = 0
  for (const op of ops) {
    if (op.op === 'equal') {
      nodes.push(<span key={key++}>{op.text}</span>)
      continue
    }
    if (side === 'old' && op.op === 'delete') {
      nodes.push(
        <span
          key={key++}
          className="bg-red-100/70 dark:bg-red-500/20 line-through decoration-red-400 px-0.5 rounded-sm"
        >
          {op.text}
        </span>,
      )
      continue
    }
    if (side === 'new' && op.op === 'insert') {
      nodes.push(
        <span
          key={key++}
          className="bg-emerald-100/70 dark:bg-emerald-500/20 px-0.5 rounded-sm"
        >
          {op.text}
        </span>,
      )
    }
    // delete on the 'new' side and insert on the 'old' side are intentionally omitted
  }
  return nodes
}

export function ComparePanel({
  versions,
  currentLang,
  defaultFromDate,
}: ComparePanelProps) {
  // "v2 — 19 juin 2012", never "v2 — 2012-06-19". The raw ISO string
  // was being pasted straight into the label here and in the two
  // column heads, which is the one place on the article page the
  // long-form date had not reached.
  const label = (v: { version_number: number; effective_from?: string | null } | undefined) => {
    if (!v) return ''
    const iso = v.effective_from || defaultFromDate || null
    const date = iso ? formatLongDate(iso, currentLang, '') : ''
    return `v${v.version_number}${date ? ` — ${date}` : ''}`
  }

  // Default selection: compare the previous version (versions[1]) against
  // the latest (versions[0]). Parent passes them newest-first.
  const [fromId, setFromId] = useState<number>(
    versions[1]?.id ?? versions[0].id,
  )
  const [toId, setToId] = useState<number>(versions[0].id)

  const versionsById = useMemo(() => {
    const map = new Map<number, ArticleVersionRead>()
    for (const v of versions) map.set(v.id, v)
    return map
  }, [versions])

  const fromVersion = versionsById.get(fromId)
  const toVersion = versionsById.get(toId)

  const ops = useMemo(() => {
    if (!fromVersion || !toVersion) return []
    return diffHtml(fromVersion.text_fr, toVersion.text_fr)
  }, [fromVersion, toVersion])

  const isSameVersion = fromId === toId

  return (
    <div className="pt-6">
      <p className="text-xs text-muted-foreground mb-4">
        {currentLang === 'fr'
          ? 'Sélectionnez deux versions pour comparer.'
          : 'Chwazi de vèsyon pou konpare.'}
      </p>
      <div className="flex items-center gap-3 flex-wrap mb-5">
        <Select value={String(fromId)} onValueChange={(v) => setFromId(Number(v))}>
          <SelectTrigger className="w-44 h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {versions.map((v) => (
              <SelectItem key={v.id} value={String(v.id)}>
                {label(v)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <button
          type="button"
          onClick={() => {
            const tmp = fromId
            setFromId(toId)
            setToId(tmp)
          }}
          aria-label={
            currentLang === 'fr'
              ? 'Inverser les versions'
              : 'Echanje vèsyon yo'
          }
          className="text-muted-foreground hover:text-slate-700 flex-shrink-0"
        >
          <ArrowLeftRight className="w-4 h-4" />
        </button>
        <Select value={String(toId)} onValueChange={(v) => setToId(Number(v))}>
          <SelectTrigger className="w-44 h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {versions.map((v) => (
              <SelectItem key={v.id} value={String(v.id)}>
                {label(v)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isSameVersion ? (
        <p className="text-xs italic text-muted-foreground">
          {currentLang === 'fr'
            ? 'Choisissez deux versions différentes pour afficher les différences.'
            : 'Chwazi de vèsyon diferan pou wè diferans yo.'}
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-border p-4 bg-card">
            <div className="text-[0.75rem] font-bold uppercase tracking-widest text-muted-foreground mb-2">
              {label(fromVersion)}
            </div>
            <p className="text-sm text-foreground-secondary leading-relaxed whitespace-pre-wrap">
              {renderSide(ops, 'old')}
            </p>
          </div>
          <div className="rounded-lg border border-border p-4 bg-card">
            <div className="text-[0.75rem] font-bold uppercase tracking-widest text-muted-foreground mb-2">
              {label(toVersion)}
            </div>
            <p className="text-sm text-foreground-secondary leading-relaxed whitespace-pre-wrap">
              {renderSide(ops, 'new')}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
