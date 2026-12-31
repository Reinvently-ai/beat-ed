// Run: node test.mjs
import{readFileSync}from'node:fs';import assert from'node:assert';
const src=readFileSync(new URL('index.html',import.meta.url),'utf8').match(/\/\*score\*\/(.*?)\/\*end\*\//s)[1];
const score=new Function(src+';return score')();
const N=null;
assert.deepEqual(score([0,1,0,1,0],[N,N,N,N,N]),{done:0,you:0,ed:0});
assert.deepEqual(score([0,1,0,1,0],[0,1,0,1,0]),{done:5,you:5,ed:2});
assert.deepEqual(score([1,1,1,1,1],[1,0,N,N,1]),{done:3,you:2,ed:2});
console.log('ok');
