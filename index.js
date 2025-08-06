const express = require('express');
const app = express();
const port = 3000;

// Le dice a Express que busque archivos estáticos (como HTML, CSS, imágenes)
// en la misma carpeta donde está este archivo (index.js)
app.use(express.static(__dirname));

// Cuando alguien visite la página principal, envía el archivo HTML
app.get('/', (req, res) => {
  res.sendFile('GestionInfonavit.html', { root: __dirname });
});

app.listen(port, () => {
  console.log(`La aplicación está corriendo en http://localhost:${port}`);
});
