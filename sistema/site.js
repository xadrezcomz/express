// Xadrez com Z — página de vendas: a janela de compra (Pix + e-mail), a sombra do topo e a barra do celular.
(function () {
  var EMAIL = 'prollipe@hotmail.com';
  var CHAVE_PIX = 'prollipe@hotmail.com';

  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // topo com sombra depois de rolar; a barra fixa do celular some na seção de planos e no fim da página
  var topo = document.getElementById('topo');
  var barra = document.querySelector('.barra-cel');
  var planos = document.getElementById('planos');
  var contato = document.getElementById('contato');
  // sem medir a página a cada rolagem: a seção de planos e o contato avisam quando aparecem
  var naTela = {}, pedido = false;
  function aoRolar() {
    pedido = false;
    topo.classList.toggle('rolou', window.scrollY > 8);
    if (barra) barra.classList.toggle('some', window.scrollY < 300 || naTela.planos || naTela.contato);
  }
  if (barra && 'IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (es) { es.forEach(function (e) { naTela[e.target.id] = e.isIntersecting; }); aoRolar(); });
    [planos, contato].forEach(function (s) { if (s) obs.observe(s); });
  }
  window.addEventListener('scroll', function () { if (!pedido) { pedido = true; requestAnimationFrame(aoRolar); } }, { passive: true });
  aoRolar();

  // janela de compra
  var dlg = document.getElementById('compra');
  var linkEmail = document.getElementById('compra-email');
  function abreCompra(plano, valor) {
    dlg.querySelectorAll('[data-c=plano]').forEach(function (el) { el.textContent = plano; });
    dlg.querySelectorAll('[data-c=valor]').forEach(function (el) { el.textContent = valor; });
    var assunto = 'Assinatura ' + plano + ' - Xadrez com Z';
    var corpo = 'Olá! Fiz o Pix da assinatura ' + plano + ' (R$ ' + valor + ') e o comprovante está em anexo.\n\n' +
      'Nome completo: \nE-mail para entrar no sistema: \nCidade / estado: \nEscola(s) onde dou aula (opcional): \n';
    linkEmail.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else { dlg.setAttribute('open', ''); dlg.scrollIntoView(); }
  }
  document.querySelectorAll('[data-plano]').forEach(function (b) {
    b.addEventListener('click', function () { abreCompra(b.dataset.plano, b.dataset.valor); });
  });
  // fecha ao clicar fora da janela
  dlg.addEventListener('click', function (e) {
    var r = dlg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
  });

  // copiar a chave Pix
  var copia = document.getElementById('copia-pix');
  copia.addEventListener('click', function () {
    function ok() { copia.textContent = 'Copiada!'; setTimeout(function () { copia.textContent = 'Copiar chave'; }, 2000); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(CHAVE_PIX).then(ok, selecionar);
    else selecionar();
    function selecionar() {
      var r = document.createRange(); r.selectNodeContents(document.getElementById('chave-pix'));
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      try { document.execCommand('copy'); ok(); } catch (e) { copia.textContent = 'Selecionada: copie'; }
    }
  });
})();
