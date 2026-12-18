'use client'

/**
 * Unified per-article action row — pill buttons + expandable panels.
 *
 * Visual + interaction model matches the focused ArticleViewer:
 *
 *   [ ⊕ Textes liés › ]   [ 🕐 Versions  2 › ]   [ ⇄ Comparer › ]
 *
 *   ↓ open panel renders below ↓
 *
 *   ┌────────── Textes liés ──────────┐
 *   │ ↗ Cite (n)        ↗ Citée par (n) │
 *   │ <CitationColumn>  <CitationColumn> │
 *   └─────────────────────────────────┘
 *
 *   ┌────────── Versions ───────────────┐
 *   │ <VersionsPanel timeline>          │
 *   └───────────────────────────────────┘
 *
 *   ┌────────── Comparer ───────────────┐
 *   │ <ComparePanel word-diff>          │
 *   └───────────────────────────────────┘
 *
 * Visibility rules — match the focused viewer:
 *   - Textes liés: visible publicly when there are citations; always
 *                  visible in editor mode (so editors can confirm an
 *                  article truly has no links rather than guess).
 *   - Versions:    visible publicly when ``version_number >= 2``;
 *                  always visible in editor mode.
 *   - Comparer:    same; disabled chip when < 2 versions in editor.
 *
 * Lazy fetches:
 *   - Citations (outgoing + incoming) on first Textes-liés expand.
 *   - Versions on first Versions OR Comparer expand (shared cache).
 *   - Resolver fan-out for cross-text article cites.
 *
 * Used by:
 *   - ArticleListView — one accordion row under each article card.
 *   - (ArticleViewer keeps its own bespoke action row with editor-
 *      only affordances like "Ajouter une version".)
 */

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ChevronRight,
  Clock,
  GitCompare,
  Layers,
  Loader2,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useToast } from '@/components/ui/toast-simple'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import {
  deleteArticle,
  getArticleReferences,
  listArticleVersions,
  type ArticleRefItem,
  type ArticleVersionRead,
} from '@/lib/api/endpoints'
import {
  mapRefItems,
  type CitationEntry,
  type SiblingArticle,
} from './citation-mapping'
import { CitationColumn } from './_panels/CitationColumn'
import { VersionsPanel, type VersionEntry } from './_panels/VersionsPanel'
import { ComparePanel } from './_panels/ComparePanel'
import { AddVersionDialog } from './_panels/AddVersionDialog'
import { AddArticleDialog } from './_panels/AddArticleDialog'

type PanelKey = 'links' | 'versions' | 'compare'

interface Props {
  articleId: number
  /** From the embed — used by the public visibility rule (don't fire
   *  the versions fetch if there's nothing to show). */
  versionNumber?: number | null
  /** Display number of THIS article (e.g. "premier", "1382"). Used
   *  to seed the Add-Version dialog's title and the delete-confirm
   *  prompt. Optional — falls back to a generic label. */
  articleNumber?: string
  /** Current text bodies — pre-fill the Add-Version dialog so the
   *  editor starts from the existing content rather than typing
   *  from scratch. */
  currentTextFr?: string | null
  currentTextHt?: string | null
  currentTitleFr?: string | null
  /** ``ArticleViewer`` already requires this — passed through so
   *  AddVersionDialog can exclude the law from its source-picker
   *  (no self-amendments). */
  lawId?: number | null
  /** Parent legal text's publication date — used as a fallback
   *  ``effective_from`` when an article version row carries none
   *  (typical for v1 of historically-imported texts where the date
   *  lives on the parent, not on the per-version row). */
  lawPublicationDate?: string | null
  /** The current article's slug + number — passed through to the
   *  citation column so the resolver builds correct same-text deep
   *  links. ``lawSlug`` is needed for the version-row "Modifié par
   *  X" links + same-law article anchors. */
  lawSlug: string
  /** Sibling articles in the parent law — feeds the resolver so
   *  same-text cites render as "Art. 192" without a network round-
   *  trip. Pass ``law.articles`` from the parent. */
  siblingArticles?: SiblingArticle[]
  isEditor?: boolean
  currentLang: 'fr' | 'ht'
  /** Called after Add-Version / Add-Article / Delete succeeds so the
   *  parent can refetch the law and re-render rows. */
  onArticleChanged?: () => void
  /** Editor-only: focus this article in the single-article view and
   *  open its editor (edit-from-any-view). When omitted the "Modifier"
   *  chip is hidden. */
  onEdit?: () => void
}

export function ArticleAccordions({
  articleId,
  versionNumber,
  articleNumber,
  currentTextFr,
  currentTextHt,
  currentTitleFr,
  lawId,
  lawPublicationDate,
  lawSlug,
  siblingArticles,
  isEditor = false,
  currentLang,
  onArticleChanged,
  onEdit,
}: Props) {
  const isFr = currentLang === 'fr'
  const { toast } = useToast()
  const [openPanel, setOpenPanel] = useState<PanelKey | null>(null)

  // Editor-only dialog state (mirrors ArticleViewer 1:1).
  const [addVersionOpen, setAddVersionOpen] = useState(false)
  const [addArticleOpen, setAddArticleOpen] = useState(false)
  const [addArticleMode, setAddArticleMode] = useState<
    'amendment' | 'correction'
  >('amendment')
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  // ────────────────────────────────────────────────────────────────
  // Citations (Textes liés) — lazy
  // ────────────────────────────────────────────────────────────────
  // Single round-trip to ``/articles/{id}/references`` replaces the
  // legacy (citationsFromArticle + citationsToArticle + resolveArticles)
  // trio: the backend now resolves cross-text article titles + hrefs
  // server-side, so a same-text/cross-text fan-out is no longer needed.
  // 3 requests/article → 1.
  const [citationsLoaded, setCitationsLoaded] = useState(false)
  const [citationsLoading, setCitationsLoading] = useState(false)
  const [refOutgoing, setRefOutgoing] = useState<ArticleRefItem[]>([])
  const [refIncoming, setRefIncoming] = useState<ArticleRefItem[]>([])

  // Trigger the references fetch only when the "Textes liés" panel is
  // actually opened. Previously this ALSO fired eagerly in editor mode
  // (``|| isEditor``) so the chip count showed on first render — but
  // that made a signed-in editor fetch citations for EVERY article on
  // page load, flooding the API and tripping its rate limiter (429) on
  // large texts. On-demand loading keeps the page load to ~0 reference
  // requests; the count fills in on open.
  useEffect(() => {
    const needLoad =
      !citationsLoaded && !citationsLoading && openPanel === 'links'
    if (!needLoad) return
    setCitationsLoading(true)
    void getArticleReferences(articleId)
      .then((r) => {
        setRefOutgoing(r.cites ?? [])
        setRefIncoming(r.cited_by ?? [])
        setCitationsLoaded(true)
      })
      .catch(() => {
        // Non-essential; render an empty panel rather than crash.
        setRefOutgoing([])
        setRefIncoming([])
        setCitationsLoaded(true)
      })
      .finally(() => setCitationsLoading(false))
  }, [openPanel, isEditor, citationsLoaded, citationsLoading, articleId])

  const outboundEntries = useMemo<CitationEntry[]>(
    () => mapRefItems(refOutgoing),
    [refOutgoing],
  )
  const inboundEntries = useMemo<CitationEntry[]>(
    () => mapRefItems(refIncoming),
    [refIncoming],
  )
  const totalCitations = outboundEntries.length + inboundEntries.length

  // ────────────────────────────────────────────────────────────────
  // Versions — lazy, shared between Versions + Comparer panels
  // ────────────────────────────────────────────────────────────────
  const [versionsLoaded, setVersionsLoaded] = useState(false)
  const [versionsLoading, setVersionsLoading] = useState(false)
  const [versions, setVersions] = useState<ArticleVersionRead[]>([])

  // Lazy: only fetch when the reader actually opens Versions or
  // Comparer. We deliberately do NOT eager-fetch on mount in editor
  // mode — this component renders once per article in the list view,
  // so an editor opening "Tous" on a 500-article law would otherwise
  // fire 500 version requests at once. The version-count badge falls
  // back to ``versionNumber`` (already on the embed) so nothing is
  // lost by waiting.
  useEffect(() => {
    const hasHistory = (versionNumber ?? 1) > 1
    const wantsNow = openPanel === 'versions' || openPanel === 'compare'
    const needLoad =
      !versionsLoaded &&
      !versionsLoading &&
      wantsNow &&
      // skip the fetch entirely when public + no history (chip is
      // hidden anyway, no point spending the request).
      (isEditor || hasHistory)
    if (!needLoad) return
    setVersionsLoading(true)
    void listArticleVersions(articleId)
      .then((rows) => {
        // Newest-first matches the focused viewer's convention.
        setVersions([...rows].reverse())
        setVersionsLoaded(true)
      })
      .catch(() => {
        setVersions([])
        setVersionsLoaded(true)
      })
      .finally(() => setVersionsLoading(false))
  }, [
    openPanel,
    isEditor,
    versionsLoaded,
    versionsLoading,
    versionNumber,
    articleId,
  ])

  const versionEntries = useMemo<VersionEntry[]>(() => {
    if (!versions.length) return []
    return [...versions]
      .sort((a, b) => a.version_number - b.version_number)
      .map<VersionEntry>((v) => {
        const amendingSlug = v.source_amendment_slug ?? null
        const amendingArticleNumber =
          (v as any).source_amendment_article_number ?? null
        const amendingTitle =
          (currentLang === 'ht' && (v as any).source_amendment_title_ht
            ? (v as any).source_amendment_title_ht
            : v.source_amendment_title_fr) ?? null
        const href = amendingSlug
          ? amendingArticleNumber
            ? `/loi/${amendingSlug}?view=article&article=${encodeURIComponent(amendingArticleNumber)}`
            : `/loi/${amendingSlug}`
          : null
        return {
          id: v.id,
          version: v.version_number,
          status: v.status,
          effective_from: v.effective_from ?? '',
          effective_to: v.effective_to ?? null,
          amended_by: amendingTitle,
          href,
        }
      })
      .reverse() // newest first
  }, [versions, currentLang])

  // ────────────────────────────────────────────────────────────────
  // Visibility rules — match the focused viewer
  // ────────────────────────────────────────────────────────────────
  const hasHistory = (versionNumber ?? 1) > 1
  const showLinks = isEditor || (citationsLoaded && totalCitations > 0)
  const showVersions = isEditor || hasHistory
  const showCompare = isEditor || hasHistory
  const anyPill = showLinks || showVersions || showCompare || isEditor
  if (!anyPill) return null

  const togglePanel = (k: PanelKey) =>
    setOpenPanel((cur) => (cur === k ? null : k))

  // ────────────────────────────────────────────────────────────────
  // Editor action handlers
  // ────────────────────────────────────────────────────────────────
  async function handleDelete() {
    setDeleting(true)
    try {
      await deleteArticle(articleId)
      toast(isFr ? 'Article supprimé.' : 'Atik efase.')
      setDeleteOpen(false)
      onArticleChanged?.()
    } catch (e) {
      toast(isFr ? 'Erreur lors de la suppression.' : 'Erè pandan efasaj la.')
    } finally {
      setDeleting(false)
    }
  }
  const articleLabel = articleNumber
    ? /^article|^atik/i.test(articleNumber)
      ? articleNumber
      : isFr
        ? `Art. ${articleNumber === 'premier' ? '1ᵉʳ' : articleNumber}`
        : `Atik ${articleNumber === 'premier' ? '1' : articleNumber}`
    : isFr
      ? 'cet article'
      : 'atik sa a'

  // No rule above this strip. The focused single-article view renders
  // the same three controls with `pt-5` and no border, so the line was
  // the list view's own invention — and the pills already carry their
  // own outline, which made it a second edge stacked on a first. The
  // spacing is unchanged.
  return (
    <div className="mt-5 pt-4">
      <div className="flex items-center gap-2 flex-wrap">
        {isEditor && onEdit && (
          <PillTrigger
            icon={Pencil}
            label={isFr ? 'Modifier' : 'Modifye'}
            open={false}
            onClick={onEdit}
          />
        )}
        {showLinks && (
          <PillTrigger
            icon={Layers}
            label={isFr ? 'Textes liés' : 'Tèks ki gen rapò'}
            count={citationsLoaded ? totalCitations : undefined}
            open={openPanel === 'links'}
            onClick={() => togglePanel('links')}
          />
        )}
        {showVersions && (
          <PillTrigger
            icon={Clock}
            label={isFr ? 'Versions' : 'Vèsyon'}
            count={
              versionsLoaded
                ? versionEntries.length || undefined
                : (versionNumber ?? undefined)
            }
            open={openPanel === 'versions'}
            onClick={() => togglePanel('versions')}
          />
        )}
        {showCompare && (
          <PillTrigger
            icon={GitCompare}
            label={isFr ? 'Comparer' : 'Konpare'}
            open={openPanel === 'compare'}
            onClick={() => togglePanel('compare')}
            disabled={(versionNumber ?? 1) < 2}
            disabledTitle={
              isFr
                ? 'Disponible dès la seconde version'
                : 'Disponib depi dezyèm vèsyon an'
            }
          />
        )}

        {/* Editor-only pills — match the focused viewer 1:1 so the
            same affordances are reachable from every list row. Each
            opens an existing dialog component. */}
        {isEditor && lawId != null && (
          <button
            type="button"
            onClick={() => setAddVersionOpen(true)}
            className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm bg-gold-surface text-gold border border-gold-border hover:bg-gold-surface hover:border-gold-border transition-colors"
            title={
              isFr
                ? 'Créer une nouvelle version ancrée à une loi modifiante'
                : 'Kreye yon nouvo vèsyon ankre nan yon lwa modifikatè'
            }
          >
            <Plus className="w-4 h-4" />
            <span className="font-medium">
              {isFr ? 'Ajouter une version' : 'Ajoute yon vèsyon'}
            </span>
          </button>
        )}
        {isEditor && lawId != null && (
          <button
            type="button"
            onClick={() => {
              setAddArticleMode('amendment')
              setAddArticleOpen(true)
            }}
            className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm bg-gold-surface text-gold border border-gold-border hover:bg-gold-surface hover:border-gold-border transition-colors"
            title={
              isFr
                ? 'Insérer un nouvel article via amendement (ex. Article 9-1, 9 bis…)'
                : 'Mete yon nouvo atik via amannman (egz. Atik 9-1, 9 bis…)'
            }
          >
            <Plus className="w-4 h-4" />
            <span className="font-medium">
              {isFr
                ? 'Ajouter un article (amendement)'
                : 'Ajoute yon atik (amannman)'}
            </span>
          </button>
        )}
        {isEditor && lawId != null && (
          <button
            type="button"
            onClick={() => {
              setAddArticleMode('correction')
              setAddArticleOpen(true)
            }}
            className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm bg-white dark:bg-slate-800 text-foreground-secondary border border-border hover:border-slate-400 dark:hover:border-slate-600 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
            title={
              isFr
                ? 'Le parser a oublié un article du texte original ? Ajoutez-le ici.'
                : 'Pasè a bliye yon atik nan tèks orijinal la ? Ajoute l isit.'
            }
          >
            <Plus className="w-4 h-4" />
            <span className="font-medium">
              {isFr ? 'Corriger le parser' : 'Korije pasè a'}
            </span>
          </button>
        )}
        {isEditor && (
          <button
            type="button"
            onClick={() => setDeleteOpen(true)}
            className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm bg-white dark:bg-slate-800 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-900 hover:bg-red-50 dark:hover:bg-red-950/40 hover:border-red-300 dark:hover:border-red-800 transition-colors"
            title={
              isFr
                ? 'Supprimer cet article du texte (parser-cleanup)'
                : 'Efase atik sa nan tèks la (netwaye pasè)'
            }
          >
            <Trash2 className="w-4 h-4" />
            <span className="font-medium">{isFr ? 'Supprimer' : 'Efase'}</span>
          </button>
        )}
      </div>

      <AnimatePresence initial={false}>
        {openPanel === 'links' && (
          <motion.div
            key="links"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-5">
              {citationsLoading && !citationsLoaded ? (
                <PanelSpinner lang={currentLang} />
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
                  <CitationColumn
                    title={isFr ? 'Cite' : 'Site'}
                    subtitle={
                      isFr
                        ? 'Cet article fait référence à'
                        : 'Atik sa a refere ak'
                    }
                    entries={outboundEntries}
                    currentLang={currentLang}
                    direction="outbound"
                  />
                  <CitationColumn
                    title={isFr ? 'Citée par' : 'Site pa'}
                    subtitle={
                      isFr
                        ? 'Textes qui s’appuient sur cet article'
                        : 'Tèks ki baze sou atik sa a'
                    }
                    entries={inboundEntries}
                    currentLang={currentLang}
                    direction="inbound"
                  />
                </div>
              )}
            </div>
          </motion.div>
        )}
        {openPanel === 'versions' && (
          <motion.div
            key="versions"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-2">
              {versionsLoading && !versionsLoaded ? (
                <PanelSpinner lang={currentLang} />
              ) : (
                <VersionsPanel
                  versions={versionEntries}
                  currentLang={currentLang}
                  defaultFromDate={lawPublicationDate ?? null}
                />
              )}
            </div>
          </motion.div>
        )}
        {openPanel === 'compare' && (
          <motion.div
            key="compare"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-2">
              {versionsLoading && !versionsLoaded ? (
                <PanelSpinner lang={currentLang} />
              ) : versions.length >= 2 ? (
                <ComparePanel
                  versions={versions}
                  currentLang={currentLang}
                  defaultFromDate={lawPublicationDate ?? null}
                />
              ) : (
                <p className="text-xs italic text-muted-foreground py-2">
                  {isFr
                    ? 'Au moins deux versions sont nécessaires pour comparer.'
                    : 'Pou konpare, ou bezwen omwen de vèsyon.'}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editor-only dialogs — gated behind ``isEditor`` so non-
          editor bundles can tree-shake them. Each call onArticleChanged
          on success so the parent can refetch the law and re-render
          the affected row(s). */}
      {isEditor && lawId != null && (
        <AddVersionDialog
          open={addVersionOpen}
          onOpenChange={setAddVersionOpen}
          articleId={articleId}
          articleNumber={articleNumber ?? ''}
          currentTextFr={currentTextFr ?? null}
          currentTextHt={currentTextHt ?? null}
          currentTitleFr={currentTitleFr ?? null}
          excludeLegalTextId={lawId}
          lang={currentLang}
          onCreated={() => {
            setAddVersionOpen(false)
            onArticleChanged?.()
          }}
        />
      )}
      {isEditor && lawId != null && (
        <AddArticleDialog
          open={addArticleOpen}
          onOpenChange={setAddArticleOpen}
          lawSlug={lawSlug}
          lawId={lawId}
          afterArticleId={articleId}
          afterArticleLabel={articleLabel}
          mode={addArticleMode}
          lang={currentLang}
          onCreated={() => {
            setAddArticleOpen(false)
            onArticleChanged?.()
          }}
        />
      )}
      {isEditor && (
        <ConfirmDialog
          open={deleteOpen}
          onOpenChange={(o) => {
            if (!o && !deleting) setDeleteOpen(false)
          }}
          onConfirm={handleDelete}
          title={isFr ? 'Supprimer cet article ?' : 'Efase atik sa a?'}
          description={
            <>
              {isFr
                ? "L'article et toutes ses versions seront supprimés. Cette action est irréversible."
                : 'Atik la ak tout vèsyon li yo ap efase. Aksyon sa pa ka anile.'}
              <br />
              <br />
              <span className="font-semibold text-foreground">
                {articleLabel}
              </span>
            </>
          }
          confirmLabel={isFr ? 'Supprimer' : 'Efase'}
          cancelLabel={isFr ? 'Annuler' : 'Anile'}
          destructive
          loading={deleting}
        />
      )}
    </div>
  )
}

/** Pill trigger — copied verbatim from ArticleViewer's
 *  ``AccordionTrigger`` so the list view and the focused viewer
 *  share the same visual vocabulary. */
function PillTrigger({
  icon: Icon,
  label,
  count,
  open,
  onClick,
  disabled,
  disabledTitle,
}: {
  icon: typeof Layers
  label: string
  count?: number
  open: boolean
  onClick: () => void
  disabled?: boolean
  disabledTitle?: string
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-expanded={open}
      title={disabled ? disabledTitle : undefined}
      className={cn(
        // ONE LINE ON A PHONE, at last. The note that stood here said
        // wrapping was "the honest consequence of a narrower column";
        // it was not, it was 16px. Measured on an iPhone 12 (390px):
        // the row inside the article card is 284px and the pair needed
        // 300 — Versions 155, Comparer 137, 8 between them.
        //
        // Two shavings, both asked for on 18.12.2026 ("Pfeil weg und
        // enger"): 10px of side padding instead of 12, 6px between the
        // parts instead of 8, and no chevron. That is 242px, which
        // fits a 375px phone too (269px of row) with room to spare.
        // The type stays at 14px, which is the point of taking the
        // ornament rather than the size.
        //
        // The chevron is no loss: it marked open/closed, and so does
        // the pill itself — it turns navy with white type when its
        // panel is open. `aria-expanded` carries the same fact to a
        // screen reader and is untouched. A desk keeps the arrow.
        'inline-flex items-center gap-1.5 sm:gap-2 rounded-md px-2.5 sm:px-4 py-2 text-sm transition border',
        disabled
          ? 'bg-muted text-slate-400 dark:text-slate-600 border-border cursor-not-allowed'
          : open
            ? 'bg-primary dark:bg-slate-700 text-white border-primary dark:border-slate-600'
            : 'bg-white dark:bg-slate-800 text-foreground-secondary border-border hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary',
      )}
    >
      <Icon className="w-4 h-4" />
      <span className="font-medium">{label}</span>
      {typeof count === 'number' && count > 0 && (
        <span
          className={cn(
            // Fixed 20px box, matching the `text-sm` line beside it.
            // With `py-0.5` the badge measured 24 and pushed the whole
            // chip to 42px while its countless neighbour "Comparer"
            // stayed at 38 — two buttons in one row, same padding, same
            // type, 4px apart. `min-w` keeps a single digit from
            // reading as a cramped dot.
            'inline-flex items-center justify-center h-5 min-w-5 px-1.5 text-[0.75rem] font-bold leading-none rounded-sm',
            open
              ? 'bg-white/20 text-white'
              : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300',
          )}
        >
          {count}
        </span>
      )}
      <ChevronRight
        className={cn(
          'hidden sm:block w-3.5 h-3.5 transition-transform',
          open && 'rotate-90',
        )}
      />
    </button>
  )
}

function PanelSpinner({ lang }: { lang: 'fr' | 'ht' }) {
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground py-3">
      <Loader2 className="w-3.5 h-3.5 animate-spin" />
      {lang === 'fr' ? 'Chargement…' : 'Chajman…'}
    </div>
  )
}
