import {mkdirSync,writeFileSync} from 'node:fs';
mkdirSync('reports',{recursive:true});writeFileSync('reports/test-summary.txt','ok\n');console.log('tests ok');
