#!/usr/bin/env node
/* Validador de index.html — sin dependencias.
   Uso:  node validar.js

   Comprueba el catálogo de confundibles (estructura, idioma, identificadores)
   y el generador de ejercicios de cálculo (que SLE y ALE cuadren siempre).
   Sale con código 1 si encuentra algún error, para poder usarlo antes de cada commit. */
"use strict";
var fs = require("fs");
var path = require("path");

var html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
var errores = [], avisos = [];
function error(m){ errores.push(m); }
function aviso(m){ avisos.push(m); }

/* ---------- Extraer piezas del script de la página ---------- */
function trozo(desde, hasta){
  var a = html.indexOf(desde), b = html.indexOf(hasta, a);
  if (a === -1 || b === -1) throw new Error("No encuentro el bloque: " + desde);
  return html.slice(a, b);
}
var CATALOGO  = new Function(trozo("var CATALOGO = [", "\n];") + "\n]; return CATALOGO;")();
var DOMINIOS  = new Function(trozo("var DOMINIOS = {", "\n};") + "\n}; return DOMINIOS;")();
var idDe      = new Function(trozo("function idDe(q){", "\n/* ---------- Estado") + "; return idDe;")();
var MIGRACIONES = new Function(trozo("var MIGRACIONES = {", "\n};") + "\n}; return MIGRACIONES;")();
var generar   = new Function(trozo("function fmtMoney(n){", "function nuevoEjercicioCalculo(){") +
                             "; return generarEjercicioALE;")();

/* ---------- 1. Estructura de cada tarjeta ---------- */
// Palabras que solo aparecen en español: si salen en la parte inglesa, la traducción está en el sitio equivocado.
var ESPANOL = /(^|[^a-záéíóúñ])(el|los|las|una|que|pero|del|para|empresa|datos|también|según|aquí|así|más|está|sí)(?![a-záéíóúñ])/gi;
var ids = {}, porDominio = {};

CATALOGO.forEach(function(q, i){
  var quien = "#" + (i+1) + " (" + String(q.ops && q.ops[q.ok]).slice(0, 40) + ")";

  if (!DOMINIOS[q.d]) error(quien + ": dominio desconocido '" + q.d + "'");
  porDominio[q.d] = (porDominio[q.d] || 0) + 1;

  ["esc","clave","contra"].forEach(function(c){
    if (typeof q[c] !== "string" || !q[c].trim()) error(quien + ": falta el campo " + c);
  });
  if (!Array.isArray(q.ops) || q.ops.length < 2){ error(quien + ": necesita al menos 2 opciones"); return; }
  if (!(q.ok >= 0 && q.ok < q.ops.length) || q.ok !== Math.floor(q.ok)) error(quien + ": 'ok' no apunta a una opción");
  if (new Set(q.ops).size !== q.ops.length) error(quien + ": opciones repetidas");

  if (!q.es) error(quien + ": falta la traducción (es)");
  else {
    ["esc","clave","contra"].forEach(function(c){
      if (typeof q.es[c] !== "string" || !q.es[c].trim()) error(quien + ": falta es." + c);
      else if (q.es[c] === q[c]) error(quien + ": es." + c + " es idéntico al inglés");
    });
    if (!Array.isArray(q.es.ops) || q.es.ops.length !== q.ops.length)
      error(quien + ": es.ops no tiene el mismo número de opciones");
  }

  ["esc","clave","contra"].forEach(function(c){
    var texto = String(q[c]).replace(/<[^>]+>/g, "");
    var hallazgos = texto.match(ESPANOL);
    if (hallazgos && hallazgos.length >= 2) error(quien + ": '" + c + "' parece estar en español en la parte inglesa");
    var etiquetas = String(q[c]).match(/<[^>]*>/g) || [];
    etiquetas.forEach(function(e){ if (!/^<\/?[bi]>$/.test(e)) error(quien + ": etiqueta no permitida " + e + " en " + c); });
    if ((String(q[c]).match(/<b>/g)||[]).length !== (String(q[c]).match(/<\/b>/g)||[]).length)
      error(quien + ": <b> sin cerrar en " + c);
  });

  var id = idDe(q);
  if (ids[id]) error(quien + ": mismo id que " + ids[id] + " (escenario y opciones duplicados)");
  ids[id] = quien;
});

/* ---------- 2. Tabla de migración de historial ---------- */
Object.keys(MIGRACIONES).forEach(function(viejo){
  var m = MIGRACIONES[viejo];
  if (ids[viejo]) error("MIGRACIONES: el id antiguo " + viejo + " sigue existiendo en el catálogo");
  if (!ids[m.id]) error("MIGRACIONES: el id nuevo " + m.id + " no corresponde a ninguna tarjeta");
  else {
    var destino = CATALOGO.filter(function(q){ return idDe(q) === m.id; })[0];
    if (destino.d !== m.d) error("MIGRACIONES: " + m.id + " está en " + destino.d + ", no en " + m.d);
  }
});

/* ---------- 3. Generador de ejercicios de cálculo ---------- */
var N = 5000;
for (var k = 0; k < N; k++){
  var e = generar();
  if (Math.abs(e.sle - e.av * e.ef) > 1e-6) { error("Cálculo: SLE no cuadra en «" + e.esc + "»"); break; }
  if (Math.abs(e.ale - e.sle * e.aro) > 1e-6) { error("Cálculo: ALE no cuadra en «" + e.esc + "»"); break; }
  if (!(e.av > 0 && e.ef > 0 && e.ef <= 1 && e.aro > 0)) { error("Cálculo: valores fuera de rango en «" + e.esc + "»"); break; }
  if (/(^|\s)(de|a) el\s/.test(e.esc)) { error("Cálculo: contracción sin hacer en «" + e.esc + "»"); break; }
}

/* ---------- 4. El README debe decir el número real de tarjetas ---------- */
try {
  var readme = fs.readFileSync(path.join(__dirname, "README.md"), "utf8");
  var m = readme.match(/Contenido: (\d+) confundibles/);
  if (m && +m[1] !== CATALOGO.length) aviso("El README dice " + m[1] + " confundibles y el catálogo tiene " + CATALOGO.length);
} catch (ex) { aviso("No he podido leer README.md"); }

/* ---------- Informe ---------- */
console.log("Tarjetas: " + CATALOGO.length);
Object.keys(DOMINIOS).forEach(function(d){ console.log("  " + DOMINIOS[d] + ": " + (porDominio[d] || 0)); });
console.log("Ejercicios de cálculo generados y comprobados: " + N);
avisos.forEach(function(a){ console.log("AVISO  " + a); });
errores.forEach(function(x){ console.log("ERROR  " + x); });
console.log(errores.length ? "\n" + errores.length + " error(es)." : "\nTodo correcto.");
process.exit(errores.length ? 1 : 0);
