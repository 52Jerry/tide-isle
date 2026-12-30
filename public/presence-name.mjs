const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
// Preserve the readable font size. Full names remain in the hall's member list.
export function fitPresenceName(name,measure,maxWidth=432){
 const text=String(name);if(measure(text)<=maxWidth)return text;
 const parts=segmenter?Array.from(segmenter.segment(text),part=>part.segment):Array.from(text);
 while(parts.length&&measure(parts.join('')+'…')>maxWidth)parts.pop();
 return parts.join('')+'…';
}
