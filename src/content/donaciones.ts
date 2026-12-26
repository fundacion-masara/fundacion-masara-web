type Pregunta = { pregunta: string; respuesta: string; sinBizum?: string }

export const donaciones = {
  titulo: ['Crea oportunidades,', 'defiende la dignidad,', 'cambia vidas.'],
  subtitulo: 'Tu ayuda no solo sostiene proyectos. Sostiene Vidas.',
  imagen: '/img/donar/hero.jpg',
  bizum: {
    titulo: 'Colabora por Bizum',
    texto: 'Envía tu aportación desde el móvil al número de Bizum de la Fundación.',
    qr: '/img/donar/qr-bizum.png',
    ventajas: 'Realiza la operación desde tu aplicación bancaria y comprueba el destinatario antes de confirmar.',
    consejo:
      'Si quieres justificante de tu donación, escribe a la Fundación después de enviarla.',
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
    titulo: 'Donar tiene ventajas fiscales',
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
  // `sinBizum`: la respuesta que sale mientras `bizumConfirmado` sea false en sitio.ts.
  faq: [
    {
      pregunta: '¿Es seguro donar en línea?',
      respuesta:
        'Esta web no procesa pagos ni solicita datos de tarjeta. Contacta con la Fundación para confirmar el destinatario y los datos antes de realizar una aportación desde tu banco.',
    },
    {
      pregunta: '¿Puedo cambiar mi donación mensual?',
      respuesta: 'La web no dispone de cuenta de usuario ni gestiona cobros mensuales. Cada donación por Bizum se hace desde tu aplicación del banco.',
      sinBizum: 'La web no dispone de cuenta de usuario ni gestiona cobros mensuales.',
    },
    {
      pregunta: '¿Recibiré un recibo?',
      respuesta: 'Escribe a la Fundación para consultar cómo obtener el justificante y, si corresponde, el certificado fiscal. Esta web no los emite automáticamente.',
    },
    {
      pregunta: '¿Qué métodos de pago aceptan?',
      respuesta:
        'Puedes donar por Bizum. Esta web no permite pagar con tarjeta.',
      sinBizum: 'Las donaciones desde la web estarán disponibles pronto. Mientras tanto, escríbenos a info@fundacionmasara.org.',
    },
  ] as Pregunta[],
}
