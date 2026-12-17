export function formatDateKebabCase(date) {
    if (typeof date === 'string') return date
    const yyyy = date.getFullYear()
    const mm = String(date.getMonth() + 1).padStart(2, '0')
    const dd = String(date.getDate()).padStart(2, '0')
    return `${yyyy}-${mm}-${dd}`
}

export function formatDate(date) {
    if (typeof date === 'string') return date
    const yyyy = date.getFullYear()
    const mm = String(date.getMonth() + 1).padStart(2, '0')
    const dd = String(date.getDate()).padStart(2, '0')
    return `${dd}/${mm}/${yyyy}`
}

/**
 * Crea un Date local y rechaza fechas imposibles como 31/02/2026
 * (JS las convertiría en 3 de marzo).
 */
function buildDate(yyyy, mm, dd, original) {
    const date = new Date(yyyy, mm - 1, dd)
    if (date.getFullYear() !== yyyy || date.getMonth() !== mm - 1 || date.getDate() !== dd) {
        throw new Error(`Fecha inexistente: "${original}"`)
    }
    return date
}

/**
 * Convierte 'DD/MM/YYYY' (ej. '11/12/2026') a Date.
 */
export function parseDateDMY(value) {
    const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(value).trim())
    if (!match) throw new Error(`Formato inválido, se esperaba DD/MM/YYYY: "${value}"`)

    const [, dd, mm, yyyy] = match.map(Number)
    return buildDate(yyyy, mm, dd, value)
}

/**
 * Convierte 'YYYY-MM-DD' o 'DD/MM/YYYY' a Date.
 * Si ya recibe un Date, lo devuelve tal cual.
 */
export function parseDate(value) {
    if (value instanceof Date) return value

    const text = String(value).trim()

    const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text)
    if (iso) {
        const [, yyyy, mm, dd] = iso.map(Number)
        return buildDate(yyyy, mm, dd, value)
    }

    if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(text)) {
        return parseDateDMY(text)
    }

    throw new Error(`Formato inválido, se esperaba YYYY-MM-DD o DD/MM/YYYY: "${value}"`)
}

/**
 * Devuelve un Date que está "days" días después de hoy (o antes, si es negativo).
 */
export function daysFromToday(days) {
    return daysFromDate(new Date(), days)
}

/**
 * Devuelve un nuevo Date "days" días después de "date" (no modifica el original).
 */
export function daysFromDate(date, days) {
    const copy = new Date(date)
    copy.setDate(copy.getDate() + days)
    return copy
}

/**
 * Atajo: fecha de hoy + N días, ya formateada como 'YYYY-MM-DD'.
 */
export function formattedDaysFromToday(days) {
    return formatDate(daysFromToday(days))
}