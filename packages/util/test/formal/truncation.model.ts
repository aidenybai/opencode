import { truncateMiddle, getFilenameTruncated } from "./path.bundle.mjs"

let tested = false
let operation = ""
let codeUnits: number[] = []
let wellFormed = true

export function truncate(mode: "middle" | "filename", limit: 2 | 3 | 4): void {
  operation = mode
  const result = mode === "middle" ? truncateMiddle("😀abc", limit) : getFilenameTruncated("😀abc.txt", limit)
  codeUnits = Array.from({ length: result.length }, (_, i) => result.charCodeAt(i))
  wellFormed = result.isWellFormed()
  tested = true
}

export function preservesValidUnicode(): boolean {
  return !tested || wellFormed
}
