// Estimate reading length from raw Markdown body text.
// Counts space-delimited (Latin) words and CJK characters separately so
// Japanese passages contribute to the total instead of being undercounted
// by whitespace-splitting.

const WORDS_PER_MINUTE = 200;

export interface ReadingStats {
	wordCount: number;
	readingTime: number; // minutes, minimum 1
}

export function readingStats(body = ''): ReadingStats {
	const text = body
		.replace(/```[\s\S]*?```/g, '') // fenced code blocks
		.replace(/!\[[^\]]*\]\([^)]*\)/g, '') // images
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1'); // links → text
	const latinWords = (text.match(/[A-Za-z0-9'’-]+/g) || []).length;
	const cjkChars = (text.match(/[぀-ヿ㐀-鿿]/g) || []).length;
	const wordCount = latinWords + cjkChars;
	const readingTime = Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
	return { wordCount, readingTime };
}
