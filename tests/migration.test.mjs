import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFile,readdir} from 'node:fs/promises';
const files=(await readdir(new URL('../drizzle/',import.meta.url))).filter(n=>n.endsWith('.sql')).sort();
const sql=(await Promise.all(files.map(n=>readFile(new URL('../drizzle/'+n,import.meta.url),'utf8')))).join('\n');
test('generated initial migration creates empty account tables with unique public IDs and owner references',()=>{
 const db=new DatabaseSync(':memory:');try{
  db.exec('PRAGMA foreign_keys=ON');db.exec(sql);
  assert.equal(db.prepare('SELECT count(*) n FROM account_profiles').get().n,0);
  assert.equal(db.prepare('SELECT count(*) n FROM visitor_archives').get().n,0);
  db.prepare('INSERT INTO account_profiles VALUES (?,?,?,?)').run('a','public-a','居民',1);
  assert.throws(()=>db.prepare('INSERT INTO account_profiles VALUES (?,?,?,?)').run('b','public-a','另一位',1),/UNIQUE/);
  assert.throws(()=>db.prepare('INSERT INTO visitor_archives VALUES (?,?,?,?,?)').run('missing',1,'{}','operation',1),/FOREIGN KEY/);
 }finally{db.close();}
});
test('migration enforces the revision range and bounded schema contains no demo records',()=>{
 const db=new DatabaseSync(':memory:');try{
  db.exec(sql);db.prepare('INSERT INTO account_profiles VALUES (?,?,?,?)').run('a','public-a','居民',1);
  for(const revision of [0,-1,2147483648])assert.throws(()=>db.prepare('INSERT INTO visitor_archives VALUES (?,?,?,?,?)').run('a',revision,'{}','operation',1),/CHECK/);
  db.prepare('INSERT INTO visitor_archives VALUES (?,?,?,?,?)').run('a',1,'{}','operation',1);
  assert.equal(db.prepare('SELECT revision FROM visitor_archives').get().revision,1);
 }finally{db.close();}
});
