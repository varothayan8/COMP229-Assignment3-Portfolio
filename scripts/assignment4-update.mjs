import fs from 'node:fs';
import path from 'node:path';
const mode=process.argv[2];
if(!['prepare','release'].includes(mode)) throw new Error('Usage: node scripts/assignment4-update.mjs prepare|release');
const read=p=>fs.readFileSync(p,'utf8');
const edits=new Map();
function change(p,from,to){const s=edits.get(p)??read(p);if(s.includes(to))return;if(!s.includes(from))throw new Error(`Expected source not found in ${p}. No source edits saved.`);edits.set(p,s.replace(from,to));}
if(!fs.existsSync('client/src/pages/Home.jsx') || !fs.existsSync('server/express.js')) throw new Error('Run from Assignment 3 repository root.');
if(mode==='prepare'){
 const p='server/express.js';
 change(p,'import express from "express";','import express from "express";\nimport { existsSync } from "node:fs";\nimport { fileURLToPath } from "node:url";\nimport path from "node:path";');
 change(p,'app.use(helmet());','app.use(helmet({ contentSecurityPolicy: { directives: { styleSrc: ["\'self\'", "https://fonts.googleapis.com", "\'unsafe-inline\'"], fontSrc: ["\'self\'", "https://fonts.gstatic.com", "data:"], imgSrc: ["\'self\'", "data:", "https:"] } } }));');
 change(p,'app.get("/", (req,res) => res.json({message:"Portfolio Assignment 3 API"}));','const clientDist = fileURLToPath(new URL("../client/dist/", import.meta.url));\nconst hasClient = existsSync(path.join(clientDist, "index.html"));\nif (!hasClient) app.get("/", (req,res) => res.json({message:"Portfolio API"}));');
 change(p,'app.use((req,res) => res.status(404).json({error:"Route not found"}));','if (hasClient) {\n  app.use(express.static(clientDist));\n  app.get("*", (req,res,next) => {\n    if (/^\\/(api|auth)(\\/|$)/.test(req.path) || path.extname(req.path)) return next();\n    res.set("Cache-Control", "no-cache").sendFile(path.join(clientDist, "index.html"));\n  });\n}\napp.use((req,res) => res.status(404).json({error:"Route not found"}));');
 const projects='client/src/pages/Projects.jsx';
 const mapping=read('client/src/data/toCard.js').trim();
 change(projects,mapping,'import { toCard } from "../data/toCard.js";\nexport { toCard };');
 const pkg=JSON.parse(read('package.json'));pkg.scripts['test:unit']='node --test client/tests/*.test.mjs';pkg.scripts['test:e2e']='cypress run';pkg.scripts['build']='npm ci --prefix client && npm run build --prefix client';edits.set('package.json',JSON.stringify(pkg,null,2)+'\n');
 const ignore=fs.existsSync('.gitignore')?read('.gitignore'):'';const additions=['.env','node_modules/','client/dist/','cypress/videos/','cypress/screenshots/','assignment4-evidence/'].filter(x=>!ignore.split(/\r?\n/).includes(x));if(additions.length)edits.set('.gitignore',ignore+'\n'+additions.join('\n')+'\n');
}else{
 const p='client/src/App.jsx';
 change(p,'import { Routes, Route } from "react-router-dom";','import { Routes, Route } from "react-router-dom";\nimport { lazy, Suspense } from "react";');
 for(const name of ['About','Education','Services','Contact','AuthPage','Dashboard','NotFound'])change(p,`import ${name} from "./pages/${name}.jsx";`,`const ${name} = lazy(() => import("./pages/${name}.jsx"));`);
 change(p,'<Routes>','<Suspense fallback={<main className="container section" role="status">Loading page…</main>}>\n        <Routes>');
 change(p,'</Routes>','</Routes>\n        </Suspense>');
 change('client/src/pages/Home.jsx','<div className="hero__actions">','<p data-testid="release-note">My portfolio brings together full-stack development, applied AI and projects built to solve everyday problems.</p>\n            <div className="hero__actions">');
 change('client/src/pages/Home.jsx','src="/images/aeruvo-today.webp"','src="/images/aeruvo-today.webp"\n                fetchPriority="high"\n                decoding="async"');
 change('server/express.js','app.use(express.static(clientDist));','app.use("/assets", express.static(path.join(clientDist, "assets"), { maxAge: "1y", immutable: true }));\n  app.use(express.static(clientDist));');
}
for(const [p,s] of edits){fs.writeFileSync(p,s);console.log('Updated',p);}
console.log(mode+' finished. Review git diff before committing.');
