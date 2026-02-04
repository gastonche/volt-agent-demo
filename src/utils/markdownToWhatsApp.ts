/**
 * Converts common Markdown formatting to WhatsApp's formatting.
 * WhatsApp uses: *bold*, _italic_, ~strikethrough~, ```monospace```
 */

/**
 * Convert markdown text to WhatsApp-compatible formatting.
 * - **bold** / __bold__ → *bold*
 * - *italic* / _italic_ → _italic_
 * - ~~strikethrough~~ → ~strikethrough~
 * - `code` → ```code```
 * - ```code block``` → unchanged (already valid)
 */
export function markdownToWhatsApp(text: string): string {
  if (!text || typeof text !== 'string') return text;

  const codeBlocks: string[] = [];
  let result = text;

  // 1. Protect fenced code blocks
  result = result.replace(/```[\s\S]*?```/g, (match) => {
    const idx = codeBlocks.length;
    codeBlocks.push(match);
    return `\u0000CODE${idx}\u0000`;
  });

  // 2. Protect inline code
  const inlineCode: string[] = [];
  result = result.replace(/`([^`]+)`/g, (_, code) => {
    const idx = inlineCode.length;
    inlineCode.push(code);
    return `\u0000INLINE${idx}\u0000`;
  });

  // 3. Bold: **text** or __text__ → *text*
  result = result.replace(/\*\*([^*]+)\*\*/g, '*$1*');
  result = result.replace(/__([^_]+)__/g, '*$1*');

  // 4. Italic: *text* (single asterisk) → _text_
  result = result.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '_$1_');
  result = result.replace(/(?<!_)_([^_]+)_(?!_)/g, '_$1_');

  // 5. Strikethrough: ~~text~~ → ~text~
  result = result.replace(/~~([^~]+)~~/g, '~$1~');

  // 6. Restore inline code as WhatsApp monospace ```...```
  inlineCode.forEach((code, i) => {
    result = result.replace(`\u0000INLINE${i}\u0000`, '```' + code + '```');
  });

  // 7. Restore code blocks
  codeBlocks.forEach((_, i) => {
    result = result.replace(`\u0000CODE${i}\u0000`, codeBlocks[i]);
  });

  return result;
}
