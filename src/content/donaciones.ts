export const donaciones = {
  titulo: ['Crea oportunidades,', 'defiende la dignidad,', 'cambia vidas.'],
  subtitulo: 'Tu aportación ayuda a mantener los talleres de Masara. Puedes colaborar por Bizum desde la aplicación de tu banco.',
  imagen: '/img/donar/hero.jpg',
  bizum: {
    titulo: 'Colabora por Bizum',
    texto: 'Abre Bizum en la aplicación de tu banco e introduce el número de la Fundación.',
    qr: '/img/donar/qr-bizum.png',
    ventajas: 'Comprueba que el importe sea correcto y que el destinatario sea la Fundación.',
    consejo:
      'Si necesitas un justificante, escríbenos después de enviar tu aportación.',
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
    titulo: 'Qué puedes deducir',
    particulares: [
      'Desgravación del 80% de los primeros 250€ que aportes',
      'Desgravación del 40% a partir de este importe',
      // En Wix ponía "Fundació Maria Raventós" (texto copiado de otra web).
      'El porcentaje sobre el importe que exceda de 250€ puede ser del 45% si has donado a la misma entidad en los dos ejercicios anteriores y mantienes o aumentas las aportaciones en cada ejercicio',
    ],
    empresas: [
      'Deducción del 40% en el impuesto de sociedades',
      'Puede llegar al 50% si has donado a la misma entidad en los dos ejercicios anteriores y mantienes o aumentas las aportaciones en cada ejercicio',
    ],
    nota: 'Información general de la Ley 49/2002, sujeta a sus requisitos, límites y al régimen fiscal aplicable. Antes de donar, consulta con la Fundación si tu aportación tiene derecho a deducción y cómo obtener el certificado. Confirma tu caso con tu asesor fiscal.',
  },
  faq: [
    {
      pregunta: '¿Dónde hago el pago?',
      respuesta:
        'El pago se hace en la aplicación de tu banco. En esta web nunca te pediremos los datos de tu tarjeta.',
    },
    {
      pregunta: '¿La aportación se repite cada mes?',
      respuesta: 'No. Cada envío por Bizum es puntual. Tú decides si quieres volver a colaborar y cuándo.',
    },
    {
      pregunta: '¿Cómo pido un justificante o un certificado fiscal?',
      respuesta: 'Escríbenos y te indicaremos qué datos necesitamos para el justificante y si podemos emitir un certificado fiscal en tu caso.',
    },
    {
      pregunta: '¿Qué métodos de pago aceptan?',
      respuesta:
        'Puedes donar por Bizum. Esta web no permite pagar con tarjeta.',
    },
  ],
}
