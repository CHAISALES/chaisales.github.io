/* Dados de pagamento da Ayanne. Enquanto estiverem vazios, a opção de pagar pelo site fica escondida.
   pix.chave: chave Pix (celular com +55, e-mail ou chave aleatória). nome e cidade: como aparecem no banco.
   cartao.link: link de pagamento (InfinitePay, Mercado Pago, PagBank...) em que a cliente digita o valor. */
window.PAGAMENTO = {
  pix: { chave: '', nome: '', cidade: '' },
  cartao: { link: '', parcelas: 6 },
  descontoPix: 0.05
};
