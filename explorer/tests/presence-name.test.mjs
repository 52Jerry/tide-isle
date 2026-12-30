import test from 'node:test';import assert from 'node:assert/strict';import{fitPresenceName}from'../dist/presence-name.mjs';
test('short names retain their exact spelling and long names fit without compressing their font',()=>{
 const measure=text=>[...text].reduce((n,c)=>n+(c.codePointAt(0)>255?46:24),0);
 for(const name of['月光伙伴','BLUE ISLE','Luna 12'])assert.equal(fitPresenceName(name,measure),name);
 const name='海风与星光中的一位漫游小岛伙伴',result=fitPresenceName(name,measure);assert.ok(result.endsWith('…'));assert.ok(measure(result)<=432);assert.ok(name.startsWith(result.slice(0,-1)));assert.notEqual(result,name);
});
test('ellipsis boundaries preserve complete emoji and combining-character graphemes',()=>{
 const segmenter=new Intl.Segmenter(undefined,{granularity:'grapheme'}),parts=text=>[...segmenter.segment(text)].map(p=>p.segment),measure=text=>parts(text).length*70;
 for(const name of['👩‍💻👩‍💻👩‍💻👩‍💻👩‍💻👩‍💻👩‍💻','éééééééé']){const result=fitPresenceName(name,measure),displayed=parts(result);assert.equal(displayed.at(-1),'…');assert.deepEqual(displayed.slice(0,-1),parts(name).slice(0,displayed.length-1));assert.ok(measure(result)<=432);}
});
