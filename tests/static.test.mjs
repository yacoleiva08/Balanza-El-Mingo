import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script} from 'node:vm';
const html=readFileSync('index.html','utf8');
const rules=readFileSync('firestore.rules','utf8');
test('Web pública usa Firebase Balanza El Mingo, nunca Firebase Test',()=>{
 assert.match(html,/projectId:\s*"balanza-el-mingo"/);
 assert.doesNotMatch(html,/fletecalc-pro-test|KNoelWSfLQb6xKW7OCgCISav68E3|ENTORNO DE PRUEBAS/);
});
test('Acceso administrador requiere email comprobado, también en reglas',()=>{
 assert.match(html,/user\.emailVerified/);
 assert.match(html,/ADMIN_EMAIL = 'balanzaelmingo@gmail.com'/);
 assert.match(rules,/request\.auth\.token\.email_verified == true/);
 assert.match(rules,/request\.auth\.token\.email == 'balanzaelmingo@gmail.com'/);
});
test('Interfaz nueva conserva datos de contacto y el módulo FleteCalc',()=>{
 assert.match(html,/Ruta 65 Km 391,3/);
 assert.match(html,/2923444424/);
 for(const key of ['mainSiteView','fleteCalcView','authScreen','appScreen','subscribersTableBody','employeeList']){
  assert.match(html,new RegExp('id="'+key+'"'));
 }
});
test('HTML no contiene IDs duplicados',()=>{
 const ids=[...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]);
 assert.deepEqual(ids.filter((id,i)=>ids.indexOf(id)!==i),[]);
});
test('JavaScript de la interfaz compila',()=>{
 for(const [,code] of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)){
  const script=code.replace(/^\s*import\s*\{[\s\S]*?\}\s*from\s*["'][^"']+["'];/gm,'').replace(/^\s*import\s+[^;\n]+;/gm,'');
  new Script(script);
 }
});
