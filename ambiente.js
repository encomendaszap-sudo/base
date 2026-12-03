'use strict';
const fs=require('node:fs');
const path=require('node:path');
function phase(){
 const file=path.join(__dirname,'.env');
 const raw=fs.existsSync(file)?fs.readFileSync(file,'utf8'):'';
 const value=process.env.APP_ENV??raw.match(/^APP_ENV\s*=\s*(\w+)\s*$/m)?.[1]??'production';
 if(!['development','production'].includes(value))throw new Error('APP_ENV inválido');
 return value;
}
function script(){return 'window.DotasEnvironment = '+JSON.stringify({phase:phase()})+';\n'}
if(require.main===module)process.stdout.write(script());
module.exports={phase,script};
