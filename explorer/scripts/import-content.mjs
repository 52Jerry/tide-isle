import {readFile,writeFile,copyFile,rename,mkdir,stat} from 'node:fs/promises';
import {resolve} from 'node:path';
import {randomUUID} from 'node:crypto';
import {MAX_CONTENT_BYTES,parseContentFile,contentFile} from '../dist/content-model.mjs';
import {ROOT,prepareContent,writePrepared} from './content-build.mjs';
try{
  const args=process.argv.slice(2),unknown=args.filter(a=>a.startsWith('--')&&a!=='--dry-run'),inputs=args.filter(a=>!a.startsWith('--'));
  if(unknown.length||inputs.length!==1)throw new Error('用法：npm run content:import -- [--dry-run] 内容文件.json');
  const input=resolve(inputs[0]);if((await stat(input)).size>MAX_CONTENT_BYTES)throw new Error('内容文件不能超过 1 MiB。');
  const source=resolve(ROOT,'content/site.json'),before=await readFile(source,'utf-8'),defaults=JSON.parse(before).content;
  const parsed=parseContentFile(JSON.parse(await readFile(input,'utf-8')),{defaults});
  const prepared=await prepareContent(contentFile(parsed.content),{includeRuntime:true});
  if(args.includes('--dry-run'))console.log(`校验通过：${parsed.content.works.length} 件作品，${prepared.files.size} 个生成文件；未修改项目。`);
  else{
    const folder=resolve(ROOT,'content/backups');await mkdir(folder,{recursive:true});const backup=resolve(folder,Date.now()+'-'+randomUUID().slice(0,8)+'.json');await copyFile(source,backup);
    try{await writeFile(source+'.tmp',JSON.stringify(contentFile(parsed.content),null,2)+'\n');await rename(source+'.tmp',source);await writePrepared(prepared);}
    catch(error){await writeFile(source,before);throw error;}
    console.log(`已导入并生成 ${prepared.files.size} 个文件。原配置备份：${backup}\n尚未发布，请执行 npm test 与 npm run check，再按发布流程保存版本。`);
  }
}catch(error){console.error(error instanceof SyntaxError?'内容文件不是有效的 JSON。':error.message);process.exitCode=1;}
