// Google Apps Script: sync Supabase inscriptions -> Google Sheet
// 1) Create/open a Google Sheet and name a tab "Inscriptions" (or let the script create it)
// 2) Extensions > Apps Script, paste this code
// 3) Set SUPABASE_SERVICE_ROLE_KEY (Supabase > Project Settings > API > service_role secret). KEEP IT PRIVATE.
// 4) Run syncInscriptions() once and authorize
// 5) (Optional) Add a time-driven trigger to run syncInscriptions every 5/15/60 minutes

const SUPABASE_URL = 'https://tifuuepbaxfiksixkijw.supabase.co';
const SUPABASE_SERVICE_ROLE_KEY = 'PASTE_YOUR_SERVICE_ROLE_KEY_HERE'; // keep private, never put in website code

function syncInscriptions() {
  if (!SUPABASE_SERVICE_ROLE_KEY || SUPABASE_SERVICE_ROLE_KEY.indexOf('PASTE_') === 0) {
    throw new Error('Set SUPABASE_SERVICE_ROLE_KEY first (Supabase Project Settings > API > service_role).');
  }

  const url = SUPABASE_URL + '/rest/v1/inscriptions?select=id,created_at,nom,prenom,email,phone,type_participation,niveau&order=created_at.desc';
  const res = UrlFetchApp.fetch(url, {
    method: 'get',
    headers: {
      apikey: SUPABASE_SERVICE_ROLE_KEY,
      Authorization: 'Bearer ' + SUPABASE_SERVICE_ROLE_KEY
    },
    muteHttpExceptions: true
  });

  const code = res.getResponseCode();
  const text = res.getContentText();
  if (code !== 200) {
    throw new Error('Supabase error ' + code + ': ' + text);
  }

  const rows = JSON.parse(text);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Inscriptions') || ss.insertSheet('Inscriptions');
  const headers = ['id', 'created_at', 'nom', 'prenom', 'email', 'phone', 'type_participation', 'niveau'];

  sheet.clearContents();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold').setBackground('#eaf2ff');
  sheet.setFrozenRows(1);

  if (rows.length > 0) {
    const values = rows.map(function (r) {
      return headers.map(function (h) { return r[h] === null || r[h] === undefined ? '' : r[h]; });
    });
    sheet.getRange(2, 1, values.length, headers.length).setValues(values);
    sheet.autoResizeColumns(1, headers.length);
  }
}
