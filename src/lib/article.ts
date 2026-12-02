export function extractTextFromBlocks(blocks:unknown):string {
 if(typeof blocks==='string')return blocks;
 if(!Array.isArray(blocks))return '';
 return blocks.map((block:unknown)=>{if(!block||typeof block!=='object'||!('children' in block)||!Array.isArray(block.children))return '';return block.children.map((child:unknown)=>child&&typeof child==='object'&&'text' in child&&typeof child.text==='string'?child.text:'').join('');}).join(' ');
}
export function readingStats(blocks:unknown){const wordCount=extractTextFromBlocks(blocks).trim().split(/\s+/).filter(Boolean).length;return {wordCount,readTime:Math.max(1,Math.ceil(wordCount/200))};}
