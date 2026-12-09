/** A run of dialogue text, optionally highlighted (shown in yellow). */
export type Segment = string | { text: string; highlight?: boolean }

/** A paragraph of dialogue: plain text, or a list of segments. */
export type Paragraph = string | Segment[]

/** The text shown in the bottom dialogue box. */
export type Dialogue = Paragraph[]

export function highlight(text: string): Segment {
  return { text, highlight: true }
}
