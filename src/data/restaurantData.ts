export type MenuCategoryId = string;

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description?: string;
  dietary?: ('V' | 'GF' | 'Spicy')[];
  note?: string;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle?: string;
  badgeNote?: string;
  addonsNote?: string;
  items: MenuItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const RESTAURANT_INFO = {
  name: 'Restaurant Bar El Parian',
  tagline: 'Restaurant & Bar in Puebla',
  heroHeadlineTop: 'GOOD TIMES',
  heroHeadlineConnector: 'with',
  heroHeadlineBottom: 'GREAT FRIENDS',
  phoneDisplay: '+52 222 723 8673',
  phoneHref: 'tel:+522227238673',
  streetAddress: 'Av 7 Ote 215',
  cityStateZip: 'Centro histórico de Puebla, 72000 Heroica Puebla de Zaragoza, Pue., Mexico',
  locationNote: 'Restaurant & Bar',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av+7+Ote+215%2C+Centro+hist%C3%B3rico+de+Puebla%2C+72000+Heroica+Puebla+de+Zaragoza%2C+Pue.%2C+Mexico',
  hours: [
    { days: 'Sun–Thurs', time: '11:30am–11pm' },
    { days: 'Fri–Sat', time: '11:30am–Midnight' },
  ],
  foodSafetyNote:
    '*Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness, especially if you have certain medical conditions.',
  socials: {
    facebook: 'https://www.facebook.com/profile.php?id=61573140013104',
  },
} as const;

export const RESTAURANT_IMAGES = {
  heroMain: {
    src: '/images/el-parian/chile-en-nogada.jpg',
    alt: 'Chile en nogada served in a rustic clay dish',
  },
  heroSecondary: {
    src: '/images/el-parian/traditional-dish.jpg',
    alt: 'Traditional Mexican dish served on a rustic platter',
  },
  introMain: {
    src: '/images/el-parian/molcajete-berenjena.jpg',
    alt: 'Roasted eggplant with creamy sauce served on a stone molcajete',
  },
  gallery: [
    { src: '/images/el-parian/platter-feast.jpg', alt: 'Traditional food presented on a clay platter' },
  ],
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'desayunos', label: 'Desayunos',
    subtitle: 'Todos incluyen café de olla con refill, jugo de la casa y fruta.',
    items: [
      { id: 'des-cholula', name: 'Desayuno Cholula', price: '$160', description: 'Huevos revueltos con jamón y frijoles refritos, con longaniza y frijoles refritos, o con tocino y frijoles refritos.' },
      { id: 'des-atlixco', name: 'Desayuno Atlixco', price: '$230', description: 'Chilaquiles rojos o verdes con arrachera.' },
      { id: 'des-cuetzalan', name: 'Desayuno Cuetzalan', price: '$260', description: 'Arrachera con 2 tlacoyos con queso y crema, coronados con un toque de chapulines al mojo de ajo y guacamole.' },
      { id: 'des-chignahuapan', name: 'Desayuno Chignahuapan', price: '$200', description: 'Enfrijoladas rellenas de pechuga desmenuzada.' },
      { id: 'des-pahuatlan', name: 'Desayuno Pahuatlán', price: '$220', description: 'Enchiladas de pipián rojo rellenas de pechuga desmenuzada.' },
    ],
  },
  {
    id: 'entradas', label: 'Entradas',
    items: [
      { id: 'ent-guacamole', name: 'Orden de Guacamole', price: '$70' },
      { id: 'ent-botanero', name: 'Orden de Plato Botanero', price: '$220', description: 'Queso de aro, guacamole, nopales y chapulines al mojo de ajo, con totopos.' },
      { id: 'ent-chalupas', name: 'Orden de 6 Chalupas Poblanas', price: '$100' },
      { id: 'ent-tlacoyos', name: 'Orden de 3 Tlacoyos de Alberjón con Chapulines', price: '$160' },
      { id: 'ent-frijoles-refritos', name: 'Orden de Frijoles Refritos', price: '$60' },
      { id: 'ent-frijoles-olla', name: 'Orden de Frijoles de la Olla', price: '$60' },
      { id: 'ent-papas', name: 'Orden de Papas a la Francesa', price: '$70' },
    ],
  },
  {
    id: 'sopas', label: 'Sopas',
    items: [
      { id: 'sopa-arroz', name: 'Arroz con Plátanos Fritos y Crema', price: '$70' },
      { id: 'sopa-arroz-mole', name: 'Arroz con Mole Poblano', price: '$100', note: 'Sin pollo' },
      { id: 'sopa-consome-pollo', name: 'Consomé de Pollo con Arroz y Pechuga Desmenuzada', price: '$70' },
      { id: 'sopa-verduras', name: 'Sopa de Verduras con Pechuga Desmenuzada', price: '$70' },
      { id: 'sopa-setas', name: 'Sopa de Setas', price: '$80' },
      { id: 'sopa-tlalpeno', name: 'Caldo Tlalpeño', price: '$130', description: 'Pechuga desmenuzada, arroz, quesillo, zanahoria, garbanzo, aguacate y chipotle.' },
      { id: 'sopa-medula', name: 'Sopa de Médula', price: '$140' },
      { id: 'sopa-carnero', name: 'Consomé de Carnero', price: '$140' },
    ],
  },
  {
    id: 'comida-tipica', label: 'Comida Típica Poblana',
    items: [
      { id: 'tipica-mole-dos', name: 'Mole Poblano', price: '$220', description: 'Con dos piezas de pollo y arroz.' },
      { id: 'tipica-mole-una', name: 'Mole Poblano', price: '$180', description: 'Con una pieza de pollo y arroz.' },
      { id: 'tipica-pipian-verde', name: 'Pipián Verde', price: '$180', description: 'Con una pieza de pollo y arroz.' },
      { id: 'tipica-pipian-rojo', name: 'Pipián Rojo', price: '$180', description: 'Con una pieza de pollo y arroz.' },
      { id: 'tipica-adobo', name: 'Adobo', price: '$180', description: 'Con una pieza de pollo y arroz.' },
      { id: 'tipica-mixote', name: 'Mixiote de Carnero y Arroz', price: '$180' },
      { id: 'tipica-carne-poblana', name: 'Carne a la Poblana', price: '$220', description: 'Carne asada, dos chalupas, una enchilada poblana y frijoles refritos.' },
      { id: 'tipica-arrachera', name: 'Arrachera a la Poblana', price: '$260', description: 'Arrachera con dos tlacoyos con chapulines, guacamole, enchilada poblana y frijoles refritos.' },
      { id: 'tipica-enchiladas', name: 'Tradicionales Enchiladas Poblanas', price: '$160', description: 'Orden de 3 piezas.' },
      { id: 'tipica-tres-moles', name: 'Tradicionales Enchiladas 3 Moles', price: '$180', description: 'Mole poblano, pipián verde y pipián rojo.' },
      { id: 'tipica-nogada', name: 'Chile en Nogada', price: '$400', note: 'Solo en temporada.' },
    ],
  },
  {
    id: 'cemitas', label: 'Cemitas',
    items: [
      { id: 'cemita-mole', name: 'Cemita de Mole Poblano', price: '$140', description: 'Con pechuga desmenuzada.' },
      { id: 'cemita-pipian-verde', name: 'Cemita de Pipián Verde', price: '$140', description: 'Con pechuga desmenuzada.' },
      { id: 'cemita-pipian-rojo', name: 'Cemita de Pipián Rojo', price: '$140', description: 'Con pechuga desmenuzada.' },
      { id: 'cemita-adobo', name: 'Cemita de Adobo', price: '$140', description: 'Con pechuga desmenuzada.' },
      { id: 'cemita-milanesa', name: 'Cemita de Milanesa', price: '$120', description: 'Con quesillo, aguacate, cebolla, pápalo, aceite de oliva, chipotles o rajas.' },
      { id: 'cemita-chalupas', name: 'Cemita de Chalupas', price: '$120' },
    ],
  },
  {
    id: 'antojitos', label: 'Antojitos Mexicanos',
    items: [
      { id: 'antojitos-tacos-dorados', name: 'Orden de 3 Tacos Dorados de Pollo o Queso', price: '$140' },
      { id: 'antojitos-tostadas', name: 'Orden de 3 Tostadas de Pollo', price: '$140' },
      { id: 'antojitos-chilaquiles', name: 'Chilaquiles Rojos o Verdes con Arrachera', price: '$200' },
      { id: 'antojitos-enchiladas', name: 'Enchiladas Rojas o Verdes', price: '$160', description: 'Con pechuga desmenuzada. Orden de 3.' },
      { id: 'antojitos-pechuga', name: 'Pechuga Asada con Ensalada y Papas', price: '$180' },
      { id: 'antojitos-bistec', name: 'Bistec con Ensalada y Papas', price: '$180' },
      { id: 'antojitos-milanesa', name: 'Milanesa con Ensalada y Papas', price: '$180' },
    ],
  },
  {
    id: 'postres', label: 'Postres',
    items: [
      { id: 'postre-elote', name: 'Pan de Elote', price: '$130', description: 'Con helado de vainilla.' },
      { id: 'postre-manzana', name: 'Pie de Manzana', price: '$130', description: 'Con helado de vainilla.' },
      { id: 'postre-duraznos-rompope', name: 'Duraznos con Rompope', price: '$80' },
      { id: 'postre-duraznos-crema', name: 'Duraznos con Crema', price: '$80' },
      { id: 'postre-platanos', name: 'Plátanos Fritos con Rompope', price: '$80' },
      { id: 'postre-helado', name: 'Bola de Helado de Vainilla', price: '$40' },
      { id: 'postre-concha', name: 'Concha Blanca con Nata', price: '$40' },
    ],
  },
  {
    id: 'bebidas-no-alcoholicas', label: 'Bebidas No Alcohólicas',
    items: [
      { id: 'bebida-refresco', name: 'Refresco', price: '$40' },
      { id: 'bebida-agua', name: 'Botella de Agua Natural', price: '$28' },
      { id: 'bebida-jarra', name: 'Jarra de Frutas Naturales', price: '$140' },
      { id: 'bebida-naranja', name: 'Jugo de Naranja', price: '$45' },
      { id: 'bebida-cafe-olla', name: 'Café de la Olla', price: '$40' },
      { id: 'bebida-cafe-americano', name: 'Café Americano', price: '$45' },
      { id: 'bebida-te', name: 'Té', price: '$35' },
      { id: 'bebida-cafe-leche', name: 'Café con Leche', price: '$45' },
      { id: 'bebida-leche', name: 'Leche para Nescafé', price: '$45' },
      { id: 'bebida-chocolate', name: 'Chocolate Caliente', price: '$45' },
      { id: 'bebida-licuado', name: 'Licuado', price: '$60', description: 'Chocolate, fresa o plátano.' },
      { id: 'bebida-naranjada', name: 'Naranjada o Limonada', price: '$55', description: 'Natural o mineral.' },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'where',
    question: 'Where is Restaurant Bar El Parian?',
    answer:
      'We are located at Av 7 Ote 215, Centro histórico de Puebla, 72000 Heroica Puebla de Zaragoza, Pue., Mexico.',
  },
  {
    id: 'contact',
    question: 'How can I contact the restaurant?',
    answer:
      'Call us at +52 222 723 8673.',
  },
  {
    id: 'facebook',
    question: 'Where can I follow Restaurant Bar El Parian?',
    answer:
      'Follow us on Facebook for Restaurant Bar El Parian updates.',
  },
];
