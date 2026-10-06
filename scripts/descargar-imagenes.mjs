// Descarga una sola vez las imágenes de la web antigua (Wix) a public/img.
// Uso: node scripts/descargar-imagenes.mjs
import fs from 'node:fs/promises'
import path from 'node:path'

const W = 'https://static.wixstatic.com/media/'

const imagenes = {
  // Marca
  'marca/logo.png': '6ebc13_327359f9752041a18bc2c577e3496544~mv2.png',
  'marca/logo-footer.png': '6ebc13_deeca874fa7e4446b95329f2aaf41b2c~mv2.png',
  'marca/ods.png': '6ebc13_6b76b36b4e40430caa12837936bde890~mv2.png',

  // Inicio
  'inicio/hero.jpg': 'a32065_b36d20cb0357422f9da3e03a07cffa83~mv2.jpg',
  'inicio/fondo-quienes.png': 'a32065_65e6270ec8eb4b06a5f15f803fb898d5~mv2.png',
  'inicio/decorativo.png': 'a32065_cf749de07ef24641826ad4d66c0906cb~mv2.png',
  'inicio/foto-quienes.png': 'a32065_75353bc55099452295fe7646785c1511~mv2.png',
  'inicio/fondo-modelo-dual.png': 'a32065_e8df0258d5f649fca2b7cd75bda5636e~mv2.png',
  'inicio/icono-arte.png': '6ebc13_66a532b725f548069d423e2aa800f6a7~mv2.png',
  'inicio/icono-conciencia.png': '6ebc13_ef1690ee65584ccb9ec160881226162e~mv2.png',
  'inicio/icono-regeneracion.png': '6ebc13_0ed44cd9839c4d4f91f1235f0327bd7f~mv2.png',
  'inicio/fondo-se-parte.png': 'a32065_6f5efdf8460b454498dc3358e6f071d4~mv2.png',
  'inicio/fondo-apoya.png': 'a32065_b4a2e923c5ca43d28049b198d8c4e02c~mv2.png',

  // Donaciones
  'donar/qr-bizum.png': 'ccde0c_d798c1817f5144f29015da72e83b5133~mv2.png',
  'donar/transferencia.png': '6ebc13_1653b7ec77c24591a0b7be142bf4b8d1~mv2.png',
  'donar/hero.jpg': 'a32065_f26cc60d70184abca19adeace8340b29~mv2.jpg',
  'donar/fondo-bizum.png': 'a32065_3f55b0e56d3344929ac6e01edc81387c~mv2.png',
  'donar/donacion-web.png': '6ebc13_4851f201c2d54a9e8cc571f20e2cc07f~mv2.png',
  'donar/fondo-transferencia.png': 'a32065_bc2e597bc2c041d8b535983c98598aa1~mv2.png',
  'donar/fondo-fiscal.png': 'a32065_6cbe3cc4213d44d69fdddd11027b8d88~mv2.png',
  'donar/fondo-faq.png': 'a32065_8a003ff577294ee191d2aae6c068b34c~mv2.png',

  // Colaboradores
  'colaboradores/alffo.png': '6ebc13_a88df4b5e2fe48eda7db33bdf9c176eb~mv2.png',
  'colaboradores/casal-dels-infants.png': '6ebc13_96d2c2232663482aad7edb9039b2171f~mv2.png',
  'colaboradores/magin-pont.png': '6ebc13_937845fc442f48dfb4b0d25ed65fcda1~mv2.png',
  'colaboradores/superaccion.png': '6ebc13_9afd149dbe8a4ea2b33a68ee526c028d~mv2.png',
  'colaboradores/humaniza.png': 'a32065_83d105bce2fa4de6a1e236b3b807ab28~mv2.png',
  'colaboradores/nccm.png': '6ebc13_0e0ca47373f741628e72bf13b108fdf5~mv2.png',

  // Quiénes somos
  'quienes/carrusel-1.png': '6ebc13_f3ee53c968984a328965c3eda1845e1e~mv2.png',
  'quienes/carrusel-2.png': '6ebc13_1d4421368fb545f6ad244ddba4b0fdbf~mv2.png',
  'quienes/carrusel-3.png': '6ebc13_b6278b90c32748a6a9da91ba7fd1a285~mv2.png',
  'quienes/carrusel-4.png': '6ebc13_ebe706b55543468bb862e909ba62fd72~mv2.png',
  'quienes/carrusel-5.png': '6ebc13_775349e0daa743deb09c4a22176fe89e~mv2.png',
  'quienes/carrusel-6.png': '6ebc13_99be2eabab884b689ef1f7565ef916c1~mv2.png',
  'quienes/valores.png': 'a32065_c3c9db2f360145b18765cb94961f8fac~mv2.png',
  'quienes/fondo-equipo.png': 'a32065_4fe9a1c226e4451a9e88caaf491ff5bc~mv2.png',
  'quienes/fondo-transparencia.png': 'a32065_a15fbdac93a1414ca3f089b9382e2280~mv2.png',
  'equipo/sara-compte-duran.jpg': 'a32065_c27962ee203a457096c27a4320c6ff04~mv2.jpg',
  'equipo/lina-hernandez-pareja.jpg': 'a32065_f05dbbac63d84ea28567713f1bdbaea4~mv2.jpg',
  'equipo/sonia-marin.jpg': '6ebc13_b49da4b41a6b4fd28b9cf87d91120959~mv2.jpg',
  'equipo/carlos-mogollon.jpg': 'a32065_2551028e6f4144bfb512c99e2620a1c9~mv2.jpg',
  'equipo/roser-duran-bada.jpg': 'a32065_a553b041f66b40bd94568f8a83840b53~mv2.jpg',
  'equipo/adriana-zapata.jpg': 'a32065_6cdb2e40c4e548baaa8cd3e1c94c1f39~mv2.jpg',
  'equipo/erola-coma.jpg': 'a32065_28033f98dad847168967d9695e2138ff~mv2.jpg',
  'patronato/magin-pont.jpg': 'a32065_f332a98232c044eba46e7ac783bffd74~mv2.jpg',
  'patronato/sara-compte.jpg': 'a32065_16e69a7d3cbd4775ba5b75e374bd4f6d~mv2.jpg',
  'patronato/toni-bononad.jpg': 'a32065_a38550b6ae614dad903d94da18e55433~mv2.jpg',
  'patronato/cristina-culebras.jpg': 'a32065_c6a753df957246fc945fec8057366e6e~mv2.jpg',
  'patronato/olga-carte.jpg': 'a32065_f2156e90620a46bbaabcc5717d34af8e~mv2.jpg',

  // Impacto
  'impacto/hero.jpg': 'a32065_fff5fe2d55354183b55f2fae2a01eea5~mv2.jpg',
  'impacto/fondo-testimonios.png': 'a32065_d2e1bdc16a7d458d985ad48efb604e4e~mv2.png',
  'impacto/fondo-donde.png': 'a32065_06d81f28d9d84ec497a7c8c9a7825dc9~mv2.png',
  'impacto/mapa.png': 'a32065_3345352098f74688b930450a5624119a~mv2.png',

  // Programas
  'programas/escuela-oficios.png': '6ebc13_dae19d7d3bfd4f4d9db8edc3da31810d~mv2.png',
  'programas/aula-masara.jpg': '6ebc13_c5df6ce4cf6c4e45982a9e8813b8e024~mv2.jpg',
  'programas/red-karuna.jpg': '6ebc13_d47e3925acf34d41ae3e57b158f9c2bc~mv2.jpg',
  'programas/crear-para-sanar.png': '6ebc13_657c6d1aad93419399bc61c86ebf575a~mv2.png',
  'programas/territorio-creativo.png': '6ebc13_68d4a6dcf8fe4be19fdfc9e85edcb6e9~mv2.png',
  'programas/masara-lab.png': '6ebc13_1b18e7f1a9464cff92817c91ba1dd995~mv2.png',
  'programas/detalle-hero.png': '6ebc13_303a62e5170c43d3926689c651a67bf4~mv2.png',
  'programas/detalle-transformacion.png': 'a32065_24b19acc1b624a88aade7f42c58d2b92~mv2.png',
  'programas/detalle-fondo.png': 'a32065_7d75312b8b414d0a8123febe6cf5663c~mv2.png',
  'programas/detalle-escuela-oficios.jpg': '6ebc13_6bf3a619f70d4067a036d6b94099c829~mv2.jpg',
  'programas/detalle-aula-masara.jpg': '6ebc13_4c2e8e9d59d5449cba8331fef21d56ec~mv2.jpg',
  'programas/detalle-red-karuna.png': '6ebc13_5e781ee7f92f4abba7fd102b5d838524~mv2.png',
  'programas/detalle-crear-para-sanar.png': '6ebc13_8a6ce49a00c84b17afe4aa52b0d5889b~mv2.png',
  'programas/detalle-territorio-creativo.png': '6ebc13_a7679247aa0d40aab3c12a3aa256fcac~mv2.png',
  'programas/detalle-masara-lab.png': '6ebc13_da9496a00adc449da4addb2fef6bccf4~mv2.png',
  'programas/fondo-crecimiento.jpeg': '6ebc13_38183e7b058b4783b136f9016c154a1a~mv2.jpeg',

  // Actualidad
  'actualidad/hero.png': 'a32065_784c561442e840c4bd6754190e0ae519~mv2.png',
  'actualidad/fondo-newsletter.png': 'a32065_77ae6f5182b44ffa96d3ef0db41d4462~mv2.png',
  'actualidad/fondo-articulo.png': 'a32065_9981df21c9b044538f56197f0b71585b~mv2.png',
  'actualidad/cuando-un-hombre-cose.png': '6ebc13_bb3f225f26b043d79abc5c2cb7bc0795~mv2.png',
  'actualidad/arte-transformacion-social.png': 'a32065_9c94f541dc644c07ab85846b8e5e56e5~mv2.png',
  'actualidad/apoyo-emocional-jovenes.png': 'a32065_f997f916dd7c456290d95b146b8b421e~mv2.png',
  'actualidad/colaborar-fundacion-barcelona.jpg': 'a32065_e15a1821186c411eafd5f32693bd587c~mv2.jpg',
  'actualidad/beneficios-fiscales.jpg': 'a32065_fa35fd7c8fab492b8eb7695afd63cd3f~mv2.jpg',
  'actualidad/futuro-brillante.png': 'ccde0c_83fd75a5e12a42769682c03b26c79db8~mv2.png',
  'actualidad/manos-unidas.png': 'ccde0c_3fc8fd188bd64fb99937e24b1a8f653f~mv2.png',
  'actualidad/tecnologia-para-todos.png': 'ccde0c_8cd26d4b6d12417e8059c65b22ef7bf0~mv2.png',
  'actualidad/historia-de-maria.png': 'ccde0c_c4f260d7c2224fe48022e83ceb612549~mv2.png',
  'actualidad/informe-anual-2023.png': 'ccde0c_14ef5ebd5bfd46d7a7d571c9eb88717a~mv2.png',
  'actualidad/unete-voluntarios.png': 'ccde0c_e608810074ec4ebab7a2f793436d7feb~mv2.png',
  'actualidad/beneficios-fiscales-2.png': '6ebc13_68d404cbb2424dcfa54fba8031d7d390~mv2.png',
  'actualidad/colaborar-fundacion-barcelona-2.png': '6ebc13_049faf75ca1343b3a770c455374f9028~mv2.png',
  'actualidad/apoyo-emocional-jovenes-2.png': '6ebc13_6dbfc29fbbda46948a0c10e38d7f8e4c~mv2.png',
  'actualidad/arte-transformacion-social-2.png': '6ebc13_58be43341e194d0ea42f3b89eeb45a0f~mv2.png',
  'actualidad/energias-renovables.png': '6ebc13_7a02e552a98241499ee9163c67ed5653~mv2.png',
  'actualidad/energia-solar.png': '6ebc13_f051c742051f4b6894ae64364845f606~mv2.png',
  'actualidad/criptomonedas.png': '6ebc13_a5c13eda399e4d76a35e8a0b9356e0e1~mv2.png',
  'actualidad/ia-medicina.png': '6ebc13_8e759194ae4348fe94fa368f49789939~mv2.png',
  'actualidad/ia-medicina-2.png': '6ebc13_c2a057eba12f4615a603eb1e64706b0e~mv2.png',
  'actualidad/tendencias-viaje.png': '6ebc13_b14e88e6ce4c4338995909e5f42ab2e7~mv2.png',
  'actualidad/turismo-sostenible.png': '6ebc13_cf7b2d5c25eb434091dea607a0d046e7~mv2.png',
  'actualidad/trabajo-remoto.png': '6ebc13_97fde31196af43bc802f95cccc8b32bf~mv2.png',

  // Contacto
  'contacto/hero.jpg': 'a32065_6418ea31a12e4504bc2a2ce7cacb2fdd~mv2.jpg',
  'contacto/fondo-formulario.png': 'a32065_8c86b2b049d64e7a999557cf6730aa67~mv2.png',

  // Colabora
  'colabora/hero.png': '6ebc13_4324fec220d540819cc64407b9756c11~mv2.png',
  'colabora/fondo-voluntariado.png': 'a32065_f38b54e8d71646b2b3a73103b80c80ff~mv2.png',
  'colabora/fondo-testimonios.png': 'a32065_028567df3df14e828f272281613376e9~mv2.png',
  'colabora/centro-educativo.png': '6ebc13_454eef2221814feb853e0f6794c0b3eb~mv2.png',
  'colabora/fondo-entidad.png': 'a32065_e44297312fb14bf5958c3ef97f5985c5~mv2.png',
  'colabora/ventajas-fiscales.png': '6ebc13_886cdf5421804063a1caf68718d1e251~mv2.png',
}

const raiz = path.resolve('public/img')
let ok = 0
const fallos = []
await Promise.all(
  Object.entries(imagenes).map(async ([destino, id]) => {
    const ruta = path.join(raiz, destino)
    try {
      await fs.access(ruta)
      ok++
      return
    } catch {}
    const res = await fetch(W + id)
    if (!res.ok) return fallos.push(`${destino} (${res.status})`)
    await fs.mkdir(path.dirname(ruta), { recursive: true })
    await fs.writeFile(ruta, Buffer.from(await res.arrayBuffer()))
    ok++
  }),
)
console.log(`${ok}/${Object.keys(imagenes).length} imágenes en public/img`)
if (fallos.length) console.log('Fallaron:', fallos.join(', '))
