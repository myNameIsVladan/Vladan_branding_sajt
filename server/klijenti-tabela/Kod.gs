/** @OnlyCurrentDoc */
/**
 * Evidencija kontakata u Google tabeli (uputstvo: README.md u ovom folderu).
 * Ovaj kod se lijepi u Apps Script same tabele. Sajt mu šalje upite i zakazane pozive.
 *
 * Pravila:
 * - jedan red po mejlu;
 * - sajt nikad ne mijenja kolone koje Vladan vodi (Status poslije prvog upisa, Firma, Šta smo radili,
 *   Sljedeći korak, Datum koraka, Ne javljati, Bilješke) i ne prepisuje već upisano ime i telefon;
 * - novi red nastaje samo kad uz podatke stigne i saglasnost;
 * - tekst sa sajta se nikad ne tumači kao formula.
 */
var LIST = 'Kontakti';
var KOLONE = [
  'Mejl', 'Ime', 'Telefon', 'Firma / djelatnost', 'Status', 'Odakle', 'Termin poziva', 'Poziv', 'Sa sajta',
  'Šta smo radili', 'Sljedeći korak', 'Datum koraka', 'Prvi kontakt', 'Posljednji kontakt', 'Brisati poslije',
  'Saglasnost', 'Ne javljati', 'Bilješke'
];
var STATUSI = ['novi', 'razgovarali', 'poslata ponuda', 'sarađujemo', 'završeno', 'nije prošlo'];
var GODINE_CUVANJA = 5;
var REDOVA = 1000;

/** Pokrenuti jednom iz Apps Script editora. Pravi list i ključ. Smije se pokrenuti i ponovo. */
function postavi() {
  var knjiga = SpreadsheetApp.getActiveSpreadsheet();
  var list = knjiga.getSheetByName(LIST) || knjiga.insertSheet(LIST);
  if (list.getLastRow() === 0) {
    list.getRange(1, 1, 1, KOLONE.length).setValues([KOLONE]).setFontWeight('bold');
    list.setFrozenRows(1);
    list.setFrozenColumns(1);
    var k = kolone_(list);
    list.getRange(2, k['Status'], REDOVA, 1).setDataValidation(izbor_(STATUSI));
    list.getRange(2, k['Ne javljati'], REDOVA, 1).setDataValidation(izbor_(['DA']));
    list.getRange(2, k['Telefon'], REDOVA, 1).setNumberFormat('@');
    ['Termin poziva'].forEach(function (ime) { list.getRange(2, k[ime], REDOVA, 1).setNumberFormat('d.m.yyyy. hh:mm'); });
    ['Datum koraka', 'Prvi kontakt', 'Posljednji kontakt', 'Brisati poslije'].forEach(function (ime) {
      list.getRange(2, k[ime], REDOVA, 1).setNumberFormat('d.m.yyyy.');
    });
    var rok = list.getRange(2, k['Brisati poslije'], REDOVA, 1);
    var istekao = '=AND($' + slovo_(k['Brisati poslije']) + '2<>"", $' + slovo_(k['Brisati poslije']) + '2<TODAY())';
    list.setConditionalFormatRules([
      SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied(istekao).setBackground('#f4c7c3').setRanges([rok]).build()
    ]);
    list.getRange(1, 1, REDOVA + 1, KOLONE.length).createFilter();
  }
  var svojstva = PropertiesService.getScriptProperties();
  if (!svojstva.getProperty('KLJUC')) {
    svojstva.setProperty('KLJUC', (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ''));
  }
  Logger.log('KONTAKTI_KLJUC=' + svojstva.getProperty('KLJUC'));
}

/** Poziv sa sajta. */
function doPost(e) {
  var brava = LockService.getScriptLock();
  try {
    var podaci = JSON.parse(e.postData.contents);
    var kljuc = PropertiesService.getScriptProperties().getProperty('KLJUC');
    if (!kljuc || podaci.kljuc !== kljuc) return odgovor_({ ok: false, greska: 'kljuc' });
    brava.waitLock(10000);
    return odgovor_({ ok: true, ishod: upisi_(podaci) });
  } catch (greska) {
    console.error(String(greska));
    return odgovor_({ ok: false, greska: 'upis' });
  } finally {
    brava.releaseLock();
  }
}

/** Kad Vladan ručno upiše ili promijeni „Posljednji kontakt“, računa se i „Brisati poslije“. */
function onEdit(e) {
  var list = e.range.getSheet();
  if (list.getName() !== LIST) return;
  var k = kolone_(list);
  var prva = e.range.getColumn();
  if (k['Posljednji kontakt'] < prva || k['Posljednji kontakt'] > prva + e.range.getNumColumns() - 1) return;
  for (var red = Math.max(2, e.range.getRow()); red < e.range.getRow() + e.range.getNumRows(); red++) rok_(list, k, red);
}

function upisi_(p) {
  var mejl = String(p.mejl || '').trim().toLowerCase();
  if (!mejl) throw new Error('nema mejla');
  var list = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(LIST);
  var k = kolone_(list);
  var red = nadji_(list, k, mejl);
  var novi = red === 0;
  if (novi && !p.saglasnost) return 'preskoceno';
  var sada = new Date();
  var postavi = function (ime, vrijednost) { list.getRange(red, k[ime]).setValue(vrijednost); };
  var uzmi = function (ime) { return list.getRange(red, k[ime]).getValue(); };

  if (novi) {
    red = list.getLastRow() + 1;
    postavi('Mejl', tekst_(mejl));
    postavi('Status', 'novi');
    postavi('Odakle', tekst_(p.odakle));
    postavi('Prvi kontakt', sada);
  }
  if (p.ime && !uzmi('Ime')) postavi('Ime', tekst_(p.ime));
  if (p.telefon && !uzmi('Telefon')) postavi('Telefon', tekst_(p.telefon));
  if (p.poziv) {
    postavi('Poziv', tekst_(p.poziv));
    if (p.termin) postavi('Termin poziva', new Date(p.termin));
  }
  if (p.opis) {
    var ranije = String(uzmi('Sa sajta') || '');
    var dan = Utilities.formatDate(sada, 'Europe/Podgorica', 'd.M.yyyy.');
    postavi('Sa sajta', tekst_((dan + ' ' + p.opis + (ranije ? '\n' + ranije : '')).slice(0, 5000)));
  }
  if (p.saglasnost) postavi('Saglasnost', tekst_(p.saglasnost));
  postavi('Posljednji kontakt', sada);
  rok_(list, k, red);
  return novi ? 'novi' : 'dopunjen';
}

function rok_(list, k, red) {
  var celija = slovo_(k['Posljednji kontakt']) + red;
  list.getRange(red, k['Brisati poslije']).setFormula('=IF(' + celija + '="","",EDATE(' + celija + ',' + GODINE_CUVANJA * 12 + '))');
}

/** Kolone se traže po nazivu, pa ih Vladan smije premještati i dodavati svoje. */
function kolone_(list) {
  var zaglavlje = list.getRange(1, 1, 1, list.getLastColumn()).getValues()[0];
  var mapa = {};
  KOLONE.forEach(function (ime) {
    var i = zaglavlje.indexOf(ime);
    if (i < 0) throw new Error('nema kolone: ' + ime);
    mapa[ime] = i + 1;
  });
  return mapa;
}

function nadji_(list, k, mejl) {
  var broj = list.getLastRow() - 1;
  if (broj < 1) return 0;
  var mejlovi = list.getRange(2, k['Mejl'], broj, 1).getValues();
  for (var i = 0; i < mejlovi.length; i++) {
    if (String(mejlovi[i][0]).trim().toLowerCase() === mejl) return i + 2;
  }
  return 0;
}

/** Tekst koji počinje sa = + - @ tabela bi pročitala kao formulu; apostrof ga ostavlja kao tekst. */
function tekst_(vrijednost) {
  var s = String(vrijednost == null ? '' : vrijednost);
  return /^[=+\-@\t\r\n']/.test(s) ? "'" + s : s;
}

function slovo_(broj) {
  var s = '';
  for (var n = broj; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
}

function izbor_(vrijednosti) {
  return SpreadsheetApp.newDataValidation().requireValueInList(vrijednosti, true).setAllowInvalid(true).build();
}

function odgovor_(objekat) {
  return ContentService.createTextOutput(JSON.stringify(objekat)).setMimeType(ContentService.MimeType.JSON);
}
