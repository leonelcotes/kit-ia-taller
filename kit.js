document.querySelectorAll('.copiar').forEach(function (boton) {
  boton.addEventListener('click', function () {
    var bloque = document.getElementById('c' + boton.dataset.n);
    function listo() {
      boton.textContent = 'Copiado ✓'; boton.classList.add('ok');
      setTimeout(function () { boton.textContent = 'Copiar'; boton.classList.remove('ok'); }, 2200);
    }
    function seleccionar() {
      var rango = document.createRange(); rango.selectNodeContents(bloque);
      var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(rango);
      var hecho = false;
      try { hecho = document.execCommand('copy'); } catch (e) {}
      if (hecho) { listo(); } else { boton.textContent = 'Texto seleccionado: cópielo'; }
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(bloque.textContent).then(listo, seleccionar);
    } else { seleccionar(); }
  });
});
