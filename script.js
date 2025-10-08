const SPREADSHEET_ID = '16D2pc-z9ObgMr5sPssqtG9Y-2a3C-ONRBcN34DNmU2c';
const RANGE = 'A2:E'; // Ajuste conforme necessário

function initApiClient() {
  gapi.client.init({
    apiKey: 'AIzaSyALgWAWvQTX7TuPMPvYHInaKLI03A6jNp0',
    clientId: '901329349619-po5geq11fvi1dmhalb7lrb776nfug6uc.apps.googleusercontent.com',
    discoveryDocs: ['https://sheets.googleapis.com/$discovery/rest?version=v4'],
    scope: 'https://www.googleapis.com/auth/spreadsheets.readonly',
  }).then(() => {
    console.log('API Google Sheets inicializada.');
  }).catch(err => {
    console.error('Erro ao inicializar a API:', err);
  });
}

function buscarDadosPorEmail(email) {
  gapi.client.sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: RANGE,
  }).then(response => {
    const rows = response.result.values;
    const usuario = rows.find(row => row[3].toLowerCase() === email.toLowerCase());
    if (usuario) {
      document.getElementById('id').textContent = usuario[0];
      document.getElementById('nome').textContent = `${usuario[1]} ${usuario[2]}`;
      document.getElementById('emailResult').textContent = usuario[3];
      document.getElementById('departamento').textContent = usuario[4];
    } else {
      alert('E-mail não encontrado.');
    }
  }).catch(error => {
    console.error('Erro ao buscar dados:', error);
    alert('Erro ao buscar dados.');
  });
}

document.getElementById('emailForm').addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('email').value;
  buscarDadosPorEmail(email);
});

gapi.load('client:auth2', initApiClient);
