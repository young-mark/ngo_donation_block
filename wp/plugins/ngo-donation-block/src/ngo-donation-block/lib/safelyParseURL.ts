function hasProtocol(input: string): Boolean {
	return /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(input)
}

export default function safelyParseURL(link: string): Result<URL> {
    try {
        const normalizedInput = hasProtocol(link) ? link : `https://${link}`
        return { ok: true, value: new URL(normalizedInput) }
    } catch(e) {
        return { ok: false, error: "Invalid URL supplied" }
    }
}	