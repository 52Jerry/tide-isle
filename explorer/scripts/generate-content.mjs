import {buildContent,checkGenerated} from './content-build.mjs';
try{const prepared=process.argv.includes('--check')?await checkGenerated():await buildContent();console.log(`Content validated; ${prepared.files.size} generated artifacts ${process.argv.includes('--check')?'are current':'written'}.`)}catch(error){console.error(error.message);process.exitCode=1;}
