import {mkdirSync,cpSync,existsSync} from "node:fs";
mkdirSync("dist",{recursive:true});
for(const p of ["index.html","manifest.webmanifest","robots.txt","sitemap.xml","sw.js","src","data",".well-known","public"]) if(existsSync(p)) cpSync(p,"dist/"+p,{recursive:true});
console.log("build OK em dist/");
