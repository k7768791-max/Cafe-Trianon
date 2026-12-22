// Arabic names and descriptions for the demo (seed) menu, keyed by the item's
// original name. Used for display only: carts, orders and the database keep the
// original text. Items an admin adds, or whose description an admin has edited,
// are shown exactly as written.
import { SEED_MENU } from '../data/menuData';

export const MENU_AR = {
  // ── Breakfast ───────────────────────────────────────────────
  'Quiche Trianon': {
    name: 'كيش تريانون',
    description: 'الكيش الأكثر طلباً لدينا بالسبانخ واليقطين المحمّص والطماطم الكرزية، يُقدَّم مع السبانخ الصغيرة والجوز وصلصة العسل والخردل.',
  },
  'Croissant aux Œufs Brouillés': {
    name: 'كرواسون بالبيض المخفوق',
    description: 'كرواسون بالزبدة يعلوه بيض مخفوق طري مع الثوم المعمّر، ويُقدَّم مع طماطم محمّصة بإكليل الجبل.',
  },
  'Tartine Avocat & Œufs': {
    name: 'تارتين الأفوكادو والبيض',
    description: 'خبز الجاودار المحمّص مع شرائح الأفوكادو والبيض المخفوق الكريمي والكزبرة الطازجة والطماطم المشوية.',
  },
  'Tour Benedict Feuilletée': {
    name: 'برج بينيدكت بالعجين المورّق',
    description: 'قرص ذهبي من العجين المورّق بطبقات من موس الأفوكادو وبيضة مسلوقة وصلصة الهولنديز، يتوّجه الجرجير والرمان.',
  },
  'Gaufre Salée à l’Avocat': {
    name: 'وافل مالح بالأفوكادو',
    description: 'وافل بالأعشاب مزيّن بكريمة الأفوكادو والبيض الطري والجرجير البري وحبات الرمان.',
  },
  'Tartine Chèvre & Tomates Confites': {
    name: 'تارتين جبن الماعز والطماطم المكرملة',
    description: 'خبز العجين المخمّر مع الأفوكادو المخفوق وجبن الماعز المفتّت والطماطم الكرزية المشوية والريحان.',
  },
  'Omelette Parisienne': {
    name: 'أومليت باريسي',
    description: 'أومليت فرنسي بثلاث بيضات مع الفطر السوتيه والطماطم الكرزية وخبز البريوش بالطماطم المحمّص.',
  },
  'Corbeille de Croissants': {
    name: 'سلة الكرواسون',
    description: 'قطعتا كرواسون بالزبدة الخالصة مخبوزتان هذا الصباح، مع زبدة نورماندي ومربى الفراولة المنزلي.',
  },
  'Pain Perdu Brioché': {
    name: 'توست فرنسي بالبريوش',
    description: 'شرائح بريوش سميكة على الطريقة الفرنسية مع الموز المكرمل والتوت الأزرق وشراب القيقب ورشّة من السكر الناعم.',
  },
  'Œufs Bénédicte au Saumon': {
    name: 'بيض بينيدكت بالسلمون',
    description: 'بيض مسلوق وسلمون مدخّن على مافن إنجليزي محمّص، مع صلصة الهولنديز بالليمون.',
  },
  'Pancakes Trianon': {
    name: 'بان كيك تريانون',
    description: 'بان كيك هش باللبن الرائب مع الموز والتوت الأزرق والعسل الدافئ.',
  },

  // ── Sandwiches ──────────────────────────────────────────────
  'Croissant Gratiné au Parmesan': {
    name: 'كرواسون غراتان بالبارميزان',
    description: 'كرواسون هش محشو ومحمّر بجبن البارميزان المعتّق والبقدونس، يُقدَّم مع سلطة بالجوز وتتبيلة الخردل.',
  },
  'Le Jardin': {
    name: 'لو جاردان',
    description: 'خبز الجاودار بالبذور مع الحلوم المشوي والتفاح المقرمش وخس الزبدة وصلصة المشمش، يُقدَّم مع سلطة الجوز.',
  },
  'Brie, Miel & Confiture': {
    name: 'بري بالعسل والمربى',
    description: 'جبن بري دافئ ذائب مع الجرجير البري ومربى البرتقال على خبز الجاودار بالسمسم، مع العنب الطازج.',
  },
  'Club Brioche Fumé': {
    name: 'كلوب بريوش باللحم المدخّن',
    description: 'بريوش محمّص بطبقات من اللحم البقري المدخّن والسبانخ الصغيرة والطماطم، يُقدَّم مع سلطة السبانخ بالجوز.',
  },
  'Ratatouille Ciabatta': {
    name: 'تشاباتا الراتاتوي',
    description: 'تشاباتا بالطماطم مع الباذنجان والكوسا والطماطم المحمّصة تحت طبقة من البارميزان، مع خضار بصلصة العسل والخردل.',
  },
  'Baguette Dinde & Emmental': {
    name: 'باغيت الديك الرومي والإيمنتال',
    description: 'باغيت فرنسي مقرمش مع الديك الرومي المدخّن وجبن الإيمنتال والخس المقرمش وزبدة ديجون.',
  },
  'Croque Trianon': {
    name: 'كروك تريانون',
    description: 'ساندويتش مضغوط ذهبي بالديك الرومي المدخّن وجبن الغرويير الذائب، يُقدَّم مع الكريمة الفرنسية وصلصة الأعشاب.',
  },
  'Club au Poulet Fumé': {
    name: 'كلوب الدجاج المدخّن',
    description: 'ساندويتش بثلاث طبقات من الدجاج المدخّن ولحم البقر المقدد والطماطم والخس على خبز ريفي محمّص.',
  },
  'Le Parisien': {
    name: 'لو باريزيان',
    description: 'تشاباتا ريفية مع سلامي البقر والجبن السويسري والطماطم والخس ولمسة من المايونيز.',
  },

  // ── Cakes ───────────────────────────────────────────────────
  'Framboisier': {
    name: 'فرامبوازييه',
    description: 'كيك إسفنجي خفيف بالفانيليا بطبقات من كريمة الموسلين والتوت الأحمر الطازج.',
  },
  'Opéra': {
    name: 'أوبرا',
    description: 'كيك اللوز المنقوع بشراب القهوة، بطبقات من كريمة الزبدة بالقهوة وغاناش الشوكولاتة الداكنة.',
  },
  'Macarons Parisiens (6 pcs)': {
    name: 'ماكرون باريسي (6 قطع)',
    description: 'علبة من ست قطع: الورد، الفستق، الكراميل المملّح، التوت الأحمر، الفانيليا والبنفسج.',
  },
  'Gâteau au Chocolat': {
    name: 'كيك الشوكولاتة',
    description: 'كيك غني بطبقات الشوكولاتة الداكنة مع غاناش حريري ولمسة من ملح فلور دو سيل.',
  },
  'Tarte au Citron Meringuée': {
    name: 'تارت الليمون بالميرانغ',
    description: 'تارت مقرمش بكريمة الليمون المنعشة وميرانغ إيطالي محمّر.',
  },
  'Cheesecake aux Myrtilles': {
    name: 'تشيز كيك التوت الأزرق',
    description: 'تشيز كيك مخبوز بالفانيليا على قاعدة بسكويت بالزبدة، يعلوه كومبوت التوت الأزرق.',
  },
  'Chantilly aux Fruits Rouges': {
    name: 'شانتيي بالفواكه الحمراء',
    description: 'كيك إسفنجي للاحتفالات مغطى بكريمة الشانتيي والفراولة والتوت الأزرق والتوت الأحمر.',
  },
  'Gâteau Lavande & Mûres': {
    name: 'كيك الخزامى والتوت الأسود',
    description: 'كيك إسفنجي بالليمون مع كريمة الزبدة بالخزامى، يتوّجه التوت الأسود الطازج والزهور الصالحة للأكل.',
  },
  'Entremets Mangue-Passion': {
    name: 'أنتروميه المانجو وفاكهة الشغف',
    description: 'كيك موس بالفانيليا مع طبقة لامعة من المانجو وفاكهة الشغف ورقائق الشوكولاتة.',
  },

  // ── Desserts ────────────────────────────────────────────────
  'Pain de Gênes aux Fruits Rouges': {
    name: 'كيك اللوز بالفواكه الحمراء',
    description: 'كيك لوز طري مع التوت الطازج وكريمة الشانتيي، وصلصة التوت الأحمر تُسكب على طاولتك.',
  },
  'Moelleux au Chocolat': {
    name: 'مولو الشوكولاتة',
    description: 'حلوى الشوكولاتة الدافئة بصلصة التوفي مع آيس كريم الفانيليا.',
  },
  'Fondant Trianon': {
    name: 'فوندان تريانون',
    description: 'فوندان الشوكولاتة الخاص بنا تحت غاناش دافئ وكريمة أنغليز، تزيّنه قطعة شوكولاتة تريانون.',
  },
  'Verrine Fraise-Vanille': {
    name: 'فيرين الفراولة والفانيليا',
    description: 'بانا كوتا حريرية بالفانيليا مع الفراولة المنقوعة، تُقدَّم في برطمان زجاجي صغير.',
  },
  'Tiramisu Maison': {
    name: 'تيراميسو المنزل',
    description: 'كريمة الماسكاربوني وبسكويت السافوياردي المنقوع بالإسبريسو ورشّة من الكاكاو.',
  },
  'Crêpes Suzette': {
    name: 'كريب سوزيت',
    description: 'كريب فرنسي رقيق بصلصة البرتقال والكراميل بالزبدة، يُقدَّم مع البرتقال الطازج.',
  },
  'Crêpes aux Fruits Rouges': {
    name: 'كريب بالفواكه الحمراء',
    description: 'كريب مطوي مع الكريمة المخفوقة والفراولة والتوت الأحمر الطازج.',
  },
  'Brownie Fondant': {
    name: 'براوني فوندان',
    description: 'براوني طري بالشوكولاتة الداكنة بسطح مقرمش، يُقدَّم دافئاً.',
  },
  'Glace Vanille & Caramel': {
    name: 'آيس كريم الفانيليا والكراميل',
    description: 'آيس كريم فانيليا مدغشقر مع الكراميل المملّح الدافئ وبسكويت التويل المقرمش.',
  },
  'Chocolat Liégeois': {
    name: 'شوكولا لييجوا',
    description: 'كأس آيس كريم الشوكولاتة بطبقات من صلصة الشوكولاتة وفتات البسكويت والكريمة المخفوقة.',
  },

  // ── Coffee & drinks ─────────────────────────────────────────
  'Latte Rose': {
    name: 'لاتيه الورد',
    description: 'لاتيه مخملي بلمسة من الورد، يُقدَّم في فنجان الخزف الوردي الخاص بنا.',
  },
  'Coco-Ananas Frappé': {
    name: 'فرابيه جوز الهند والأناناس',
    description: 'موكتيل مثلّج بجوز الهند والأناناس مع النعناع الطازج.',
  },
  'Espresso': {
    name: 'إسبريسو',
    description: 'جرعة قصيرة ومركّزة من قهوتنا المحمّصة أحادية المصدر.',
  },
  'Cappuccino': {
    name: 'كابتشينو',
    description: 'إسبريسو مع حليب مبخّر وطبقة كثيفة من الرغوة الحريرية.',
  },
  'Café au Lait': {
    name: 'قهوة بالحليب',
    description: 'الكلاسيكية الباريسية الصباحية: قهوة مقطّرة مع حليب دافئ، تُقدَّم مع بسكويت الزبدة.',
  },
  'Chocolat Chaud Viennois': {
    name: 'شوكولاتة ساخنة فيينية',
    description: 'شوكولاتة ساخنة داكنة وكثيفة تعلوها الكريمة المخفوقة.',
  },
  'Flat White': {
    name: 'فلات وايت',
    description: 'جرعتا ريستريتو مع حليب مخملي برغوة ناعمة.',
  },
  'Café Glacé à la Vanille': {
    name: 'قهوة مثلّجة بالفانيليا',
    description: 'إسبريسو بارد على الثلج مع الحليب الطازج وشراب فانيليا مدغشقر.',
  },
  'Thé Earl Grey': {
    name: 'شاي إيرل غراي',
    description: 'شاي أسود عطري بالبرغموت، يُحضَّر في إبريق زجاجي يكفي لكوبين.',
  },
  'Thé Glacé Pêche-Citron': {
    name: 'شاي مثلّج بالخوخ والليمون',
    description: 'شاي مثلّج منزلي بالخوخ الأبيض والليمون الطازج والنعناع.',
  },
};

const SEED_DESCRIPTION = new Map(SEED_MENU.map((i) => [i.name, i.description]));

/**
 * Returns a display copy of a menu item, cart line or order line in Arabic.
 * The description is only replaced while it still matches the demo text, so
 * an admin's own wording is never hidden behind an old translation.
 */
export const localizeMenuItem = (item) => {
  if (!item || typeof item !== 'object') return item;
  const ar = MENU_AR[item.name];
  if (!ar) return item;
  const descriptionUnchanged = item.description && item.description === SEED_DESCRIPTION.get(item.name);
  return {
    ...item,
    name: ar.name,
    description: descriptionUnchanged ? ar.description : item.description,
  };
};
