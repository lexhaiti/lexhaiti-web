import type { SVGProps } from 'react'

/**
 * A judge's gavel resting on its sound block.
 *
 * Drawn here rather than taken from an icon set. The owner pointed at
 * a Flaticon gavel as the shape he wanted; that artwork belongs to its
 * author and carries an attribution licence, so this is an original
 * drawing of the same object — which also lets it match the three
 * lucide icons beside it instead of sitting at a different weight.
 *
 * It follows lucide's drawing contract exactly, so it drops in
 * anywhere one of theirs is used: a 24×24 box, no fill, 2px strokes
 * in `currentColor`, round caps and joins. Size comes from CSS
 * (`size-5`), colour from the parent.
 *
 * Why not one of theirs: lucide's own `Gavel` renders at 20px as a
 * thin diagonal line with a small square attached — on the card it
 * read as a scratch rather than a hammer. `Hammer` is legible but is
 * a claw hammer, a workshop tool. This one is symmetrical and built
 * from three horizontal masses — head, handle, block — which is what
 * survives being shrunk.
 */
export function GavelIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* The head, at 45°. The angle is what makes it a gavel: an
          upright head over a vertical handle over a base bar was tried
          first and read as a stool at every size, because the three
          parts stack symmetrically. Tilted, the head becomes a struck
          mass and the handle a shaft.

          A rotated rect grows its bounding box by (w+h)·cos45°/2, and
          the first version ignored that: its box reached y = -1.6, so
          the top of the head was clipped off by the viewBox at every
          size. Measured again after this fix — everything now sits
          inside 2–22, the same margins lucide's own icons keep, with
          room for the 2px stroke. */}
      <rect
        x="9.5"
        y="5.7"
        width="10"
        height="6"
        rx="3"
        transform="rotate(45 14.5 8.7)"
      />
      {/* Shaft, on the head's own axis */}
      <path d="M11 12.2 7 16.2" />
      {/* Sound block. Wide enough to read as a base rather than a
          stray tick — at 20px a short bar disappears. */}
      <path d="M3 20h12" />
    </svg>
  )
}

export default GavelIcon
