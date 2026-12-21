export const donaciones = {
  titulo: ['Aprender,', 'crear y decidir', 'en comunidad.'],
  subtitulo: 'Tu aportación nos ayuda a dar continuidad a los talleres y al acompañamiento de cada grupo.',
  imagen: '/img/donar/hero.jpg',
  bizum: {
    titulo: 'Cómo enviar tu aportación',
    texto: 'Puedes enviar tu aportación desde el móvil al número de Bizum de la Fundación.',
    qr: '/img/donar/qr-bizum.png',
    ventajas: 'Abre la aplicación de tu banco y comprueba que la Fundación figura como destinataria antes de confirmar el envío.',
    consejo:
      'Si necesitas un justificante, escríbenos después de hacer la donación.',
  },
  // Sin uso desde diciembre 2026: la Fundación solo recibe donaciones por Bizum.
  transferencia: {
    titulo: 'Transferencia Bancaria',
    texto: 'Si prefieres donar por transferencia bancaria, solicita los datos de la cuenta a la Fundación.',
    imagen: '/img/donar/donacion-web.png',
    importante:
      'Contacta con la Fundación para identificar tu aportación y consultar cómo solicitar el justificante.',
  },
  fiscal: {
    titulo: 'Deducciones fiscales por donaciones',
    particulares: [
      '80 % de los primeros 250 € que aportes.',
      '40 % de la cantidad que supere los 250 €.',
      // En Wix ponía "Fundació Maria Raventós" (texto copiado de otra web).
      'El porcentaje sobre la parte que supere los 250 € puede llegar al 45 % si has donado a la misma entidad en los dos ejercicios anteriores y has mantenido o aumentado el importe cada año.',
    ],
    empresas: [
      '40 % de deducción en el impuesto sobre sociedades.',
      'La deducción puede llegar al 50 % si la empresa ha donado a la misma entidad en los dos ejercicios anteriores y en cada ejercicio ha mantenido o aumentado el importe.',
    ],
    nota: 'Esta información general se basa en la Ley 49/2002. La deducción depende de los requisitos y límites de la ley y del régimen fiscal aplicable. Antes de donar, consulta con la Fundación si tu aportación da derecho a deducción y cómo obtener el certificado. Confirma tu caso con tu asesor fiscal.',
  },
  faq: [
    {
      pregunta: '¿Es seguro donar en línea?',
      respuesta:
        'Esta web no procesa pagos ni pide datos de tarjeta. Antes de enviar tu aportación desde el banco, contacta con la Fundación para confirmar quién la recibirá y comprobar los datos.',
    },
    {
      pregunta: '¿Puedo cambiar mi donación mensual?',
      respuesta: 'La web no gestiona cobros mensuales ni ofrece cuentas personales. Cada vez que donas por Bizum, eliges el importe desde la aplicación de tu banco.',
    },
    {
      pregunta: '¿Cómo consigo un justificante?',
      respuesta: 'Escríbenos para saber cómo obtener el justificante y, si te corresponde, el certificado fiscal. La web no los emite automáticamente.',
    },
    {
      pregunta: '¿Cómo puedo donar?',
      respuesta:
        'Puedes donar por Bizum. Esta web no permite pagar con tarjeta.',
    },
  ],
}
