const fs = require('fs');
const path = require('path');

const csvPath = path.join(__dirname, 'socios.csv');
const emailRegex = /^[^\s@]+@ateneo\.com$/;

function validar_email_ateneo(correo) {
  const emailLimpio = String(correo || '').trim();
  return emailRegex.test(emailLimpio);
}

function leerCSV(ruta) {
  return fs.readFileSync(ruta, { encoding: 'utf8' });
}

function procesarSocios(csv) {
  return csv
    .split(/\r?\n/)
    .map(linea => linea.trim())
    .filter(linea => linea.length > 0);
}

function main() {
  try {
    const contenido = leerCSV(csvPath);
    const socios = procesarSocios(contenido);

    if (socios.length === 0) {
      console.log('No se encontraron correos en socios.csv.');
      return;
    }

    const resultados = socios.map(correo => ({
      correo,
      valido: validar_email_ateneo(correo),
    }));

    console.log('Validación de correos en socios.csv:');
    resultados.forEach(({ correo, valido }) => {
      console.log(`${valido ? '✅' : '❌'} ${correo}`);
    });

    const invalidos = resultados.filter(r => !r.valido);
    if (invalidos.length > 0) {
      console.log(`\nCorreos inválidos (${invalidos.length}):`);
      invalidos.forEach(({ correo }) => console.log(`- ${correo}`));
    } else {
      console.log('\nTodos los correos son válidos.');
    }
  } catch (error) {
    console.error('Error al leer o procesar socios.csv:', error.message);
  }
}

main();
