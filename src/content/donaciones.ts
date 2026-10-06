export const donaciones = {
  titulo: ['Dona oportunidades,', 'dona dignidad,', 'dona vida.'],
  subtitulo: 'Tu ayuda no solo sostiene proyectos. Sostiene Vidas.',
  imagen: '/img/donar/hero.jpg',
  bizum: {
    titulo: 'Dona por Bizum',
    texto: 'La forma más rápida y segura de donar. Escanea el código QR o usa nuestro número de Bizum:',
    qr: '/img/donar/qr-bizum.png',
    ventajas: 'Instantáneo, seguro y sin comisiones. Tu donación llega directamente a nuestra cuenta.',
    consejo:
      'Abre tu app de banca móvil, selecciona Bizum y escanea el código QR o introduce el número para completar tu donación.',
  },
  transferencia: {
    titulo: 'Transferencia Bancaria',
    texto: 'Si prefieres donar por transferencia bancaria, aquí están nuestros datos:',
    imagen: '/img/donar/donacion-web.png',
    importante:
      'Por favor, incluye tu nombre y apellidos y correo en el concepto de la transferencia para que podamos enviarte un recibo.',
  },
  fiscal: {
    titulo: 'Donar tiene ventajas fiscales',
    particulares: [
      'Desgravación del 80% de los primeros 250€ que aportes',
      'Desgravación del 40% a partir de este importe',
      // En Wix ponía "Fundació Maria Raventós" (texto copiado de otra web).
      'Si llevas más de 3 años consecutivos donando a la Fundación Masara Karuna, la desgravación sube hasta el 45%',
    ],
    empresas: [
      'Deducción del 40% en el impuesto de sociedades',
      'Puede llegar al 50% si llevan más de 3 años colaborando con nosotros',
    ],
    nota: 'Consulta con tu asesor fiscal para conocer los detalles específicos de tu situación y cómo aplicar estas desgravaciones en tu declaración de impuestos.',
  },
  // Pendiente de revisar con la Fundación: hablan de Stripe, tarjetas y donación mensual
  // con cuenta propia, y hoy solo hay Bizum y transferencia.
  faq: [
    {
      pregunta: '¿Es seguro donar en línea?',
      respuesta:
        'Sí, utilizamos Stripe, una plataforma de pago certificada y segura. Tus datos de tarjeta nunca se almacenan en nuestros servidores.',
    },
    {
      pregunta: '¿Puedo cambiar mi donación mensual?',
      respuesta: 'Sí, puedes aumentar, disminuir o cancelar tu donación mensual en cualquier momento desde tu cuenta.',
    },
    {
      pregunta: '¿Recibiré un recibo?',
      respuesta: 'Sí, recibirás un recibo automático por correo electrónico después de cada donación.',
    },
    {
      pregunta: '¿Qué métodos de pago aceptan?',
      respuesta:
        'Aceptamos todas las tarjetas de crédito y débito principales (Visa, Mastercard, American Express, etc.), así como transferencias bancarias.',
    },
  ],
}
