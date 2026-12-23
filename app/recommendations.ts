import { collection, keyFor, type Book } from "./books"

export type Match = Book & { work_id: string; cover?: number }
export type PickedBook = Book & { work_id: string; pick_id: string }

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
const connected = !!(url && key)
const preview: PickedBook[] = []
const receipts = new Map<string, string>()

// Receipts never go into the public list, links, or rendered markup.
// In restricted browsers a receipt still works for this page's lifetime.
function receiptKey(id: string) {
  return `bookshelf:${url}:${id}`
}
function receiptFor(id: string) {
  if (connected) {
    try {
      return localStorage.getItem(receiptKey(id)) ?? receipts.get(id)
    } catch { /* Storage may be blocked in an embedded preview. */ }
  }
  return receipts.get(id)
}

export function isMine(book: Book): book is PickedBook {
  return "pick_id" in book && typeof book.pick_id === "string" && !!receiptFor(book.pick_id)
}

async function request(path: string, body: object, signal?: AbortSignal) {
  if (!connected) throw Error("Shelf unavailable")
  return fetch(url + path, {
    method: "POST", headers: { apikey: key!, "Content-Type": "application/json" },
    body: JSON.stringify(body), signal: signal ?? AbortSignal.timeout(20000), cache: "no-store"
  })
}

// Also cover the small window between Pages publishing and the database sync.
function onShelf(book:Book) {
  return collection.some(b=>b.work_id===book.work_id || keyFor(b.title)===keyFor(book.title))
}

export async function listBooks(signal: AbortSignal): Promise<PickedBook[]> {
  if (!connected && process.env.NODE_ENV === "development") return [...preview]
  const response = await request("/rest/v1/rpc/list_books", {}, signal)
  if (!response.ok) throw Error("Shelf unavailable")
  const picks:PickedBook[]=await response.json()
  return picks.filter(book=>!onShelf(book))
}

function previewPick({ title, author, work_id }: Match) {
  if (!keyFor(title) || title.length > 90 || author.length > 60 || /https?:|www\.|@|[<>]/i.test(title+author))
    return Response.json({}, {status:400})
  if ([...collection,...preview].some(b=>b.work_id===work_id || keyFor(b.title)===keyFor(title)))
    return Response.json({}, {status:409})
  if (preview.length >= 200) return Response.json({}, {status:429})
  const book = { title, author, work_id, pick_id: crypto.randomUUID() }
  preview.unshift(book)
  return Response.json({ ...book, receipt: crypto.randomUUID() })
}

export async function recommend(choice: Match) {
  if(onShelf(choice))return {error:"That book is already on the shelf."}
  const response = !connected && process.env.NODE_ENV === "development"
    ? previewPick(choice)
    : await request("/functions/v1/recommend-book", { work_id: choice.work_id })
  if (!response.ok) {
    const errors: Record<number, string> = {
      409: "That book is already on the shelf.",
      400: "Open Library couldn’t verify this book. Try another one.",
      429: "The shelf is busy. Please try again later."
    }
    return { error: errors[response.status] ?? "Couldn’t save this book. Please try again." }
  }
  const { receipt, ...book }: PickedBook & { receipt: string } = await response.json()
  receipts.set(book.pick_id, receipt)
  let saved = false
  if (connected) {
    try {
      localStorage.setItem(receiptKey(book.pick_id), receipt)
      saved = true
    } catch { /* Use the in-memory receipt. */ }
  }
  return { book, temporary: connected && !saved }
}

export async function removePick(book: PickedBook) {
  const id = book.pick_id
  const receipt = receiptFor(id)
  if (!receipt) return false
  if (!connected && process.env.NODE_ENV === "development") {
    const index = preview.findIndex(b => b.pick_id === id)
    if (index === -1) return false
    preview.splice(index, 1)
  } else {
    const response = await request("/rest/v1/rpc/remove_book", { p_id: id, p_receipt: receipt })
    if (!response.ok) throw Error("Shelf unavailable")
    if (await response.json() !== true) return false
    try { localStorage.removeItem(receiptKey(id)) } catch { /* Memory only. */ }
  }
  receipts.delete(id)
  return true
}
