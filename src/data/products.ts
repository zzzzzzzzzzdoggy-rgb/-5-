import { Product, Coupon, ContactInfo } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'set-1',
    name: 'เซท 1: ด้วง 5 เขาเขาสั้น (เซ็ตพร้อมตั้งโชว์)',
    subname: 'Ready-to-Display Gift Set',
    category: 'display_set',
    price: 399,
    originalPrice: 499,
    stock: 7,
    remainingAlert: 'เหลือน้อย • พร้อมจัดส่ง',
    badge: 'Ready To Display',
    isBestSeller: false,
    description: 'เซ็ตของขวัญพร้อมตั้งโชว์ บรรจุในถุงกระดาษหน้าต่างใสผูกโบว์สีทองสุดหรู ภายในครบจบ: เปลือกไม้ ขี้เลื่อย อ้อย และเยลลี่ นำไปตั้งโชว์ประดับห้องได้ทันที ดูแลรักษาง่ายเพียงแค่คอยเปลี่ยนอาหาร',
    longDescription: 'กว่างซางเหนือเพศผู้ฟอร์มเขาสั้น (Minor Form) โครงสร้างบึกบึน แข็งแรง ว่องไว อายุยืนยาว จุดเด่นคือจัดมาเป็นเซ็ตของขวัญสำเร็จรูปพร้อมเคสใสโชว์และวัสดุรองพื้นครบชุด เหมาะสำหรับมอบเป็นของขวัญสุดพิเศษหรือตั้งโต๊ะทำงาน เสริมฮวงจุ้ยบารมี',
    image: '/images/user_upload_set1_1.jpg',
    galleryImages: [
      '/images/user_upload_set1_1.jpg',
      '/images/user_upload_set1_2.jpg',
      '/images/user_upload_set1_3.jpg',
      '/images/set1_short_1.jpg',
      '/images/set1_short_2.jpg',
      '/images/set1_short_3.jpg'
    ],
    specs: {
      scientificName: 'Eupatorus gracilicornis',
      thaiName: 'กว่างซางเหนือ (ด้วง 5 เขา)',
      family: 'Dynastinae (วงศ์ด้วงกว่าง)',
      careLevel: 'ง่าย (Beginner)',
      origin: 'ดอยสูงภาคเหนือ (เชียงใหม่/แม่ฮ่องสอน) 1,400m+ ASL',
      size: '55 - 65 mm (Medium Size)',
      hornCount: 5,
      lifespan: '2 - 4 เดือน ในวัยตัวเต็มวัย',
      diet: 'เยลลี่โปรตีนสำหรับด้วง, อ้อยหวาน, กล้วยน้ำว้า',
      temperature: '22°C - 26°C (ชอบอากาศเย็นโปร่ง)',
      humidity: '65% - 75%'
    },
    inBoxIncludes: [
      'ด้วงกว่างซางเหนือเพศผู้ (เขาสั้น) 1 ตัว สมบูรณ์ 100%',
      'กล่องอะคริลิคใสระบายอากาศเกรดพรีเมียม',
      'ถุงของขวัญหน้าต่างใสผูกโบว์ซาตินสีทองหรูหรา',
      'ท่อนไม้ธรรมชาติขัดเสี้ยน & เปลือกไม้รองนอน',
      'ขี้เลื่อยหมักสูตรธรรมชาติ (Substrate) ปลอดสารเคมี',
      'ท่อนอ้อยสดตัดแต่ง + เยลลี่โปรตีนพรีเมียม 2 ถ้วย',
      'คู่มือการเลี้ยงแบบเร่งรัด & บัตรรับประกัน Live Arrival'
    ]
  },
  {
    id: 'set-2',
    name: 'เซท 2: ด้วง 5 เขาเขายาว (ตัวท็อปประกวด)',
    subname: 'Premium Long Horn (Masterpiece)',
    category: 'horned_beetle',
    price: 499,
    originalPrice: 690,
    stock: 2,
    remainingAlert: 'Only 2 Left • โควต้าพิเศษ',
    badge: 'Masterpiece',
    isBestSeller: true,
    description: 'เกรดคัดพิเศษ เขายาวเรียวสวยงาม ครบ 5 แฉกสมบูรณ์แบบ ไซส์ใหญ่ ฟอร์มประกวด โดดเด่นที่สุด สง่างามสมศักดิ์ศรีราชันย์แห่งขุนเขา',
    longDescription: 'กว่างซางเหนือเพศผู้ฟอร์มเขายาวพิเศษ (Major Form) สุดยอดความภูมิใจของนักสะสมแมลงปีกแข็งระดับประเทศ คัดเฉพาะตัวที่มีเขาหน้าผากยาวโค้งได้องศาได้สัดส่วนทองคำ เขาอกทั้ง 4 แหลมคม ปีกสีเหลืองอำพันเงางามสะท้อนแสงไฟดุจทองคำบริสุทธิ์ ตัวใหญ่ กล้ามเนื้อทรงพลัง',
    image: '/images/user_upload_set2_1.jpg',
    galleryImages: [
      '/images/user_upload_set2_1.jpg',
      '/images/user_upload_set2_2.jpg',
      '/images/user_upload_set2_3.jpg',
      '/images/user_upload_set2_4.jpg',
      '/images/สั้นยาว ใหญ่.jfif',
      '/images/Gemini_Generated_Image_9px4ih9px4ih9px4.jfif',
      '/images/ยาว3.jfif',
      '/images/ยาว4.jfif'
    ],
    specs: {
      scientificName: 'Eupatorus gracilicornis (Major)',
      thaiName: 'กว่างซางเหนือ (ด้วง 5 เขา เกรดประกวด)',
      family: 'Dynastinae (วงศ์ด้วงกว่าง)',
      careLevel: 'ง่าย (Beginner)',
      origin: 'ดอยสูงแนวเทือกเขาถนนธงชัย แม่ฮ่องสอน 1,600m+ ASL',
      size: '78 - 85+ mm (Jumbo Contest Class)',
      hornCount: 5,
      lifespan: '2 - 4 เดือน ในวัยตัวเต็มวัย',
      diet: 'เยลลี่เสริมกรดอะมิโนและโปรตีนสูง, ผลไม้รสหวาน',
      temperature: '20°C - 24°C (สภาพอากาศเย็นสดชื่น)',
      humidity: '70% - 80%'
    },
    inBoxIncludes: [
      'ด้วงกว่างซางเหนือเพศผู้ (เขายาวพิเศษ ไซส์ประกวด) 1 ตัว สมบูรณ์ 100% ไร้ตำหนิ',
      'เคสจัดแสดงกระจกอะคริลิคใส Magnetic Lock พร้อมช่องระบายอากาศนาโน',
      'ขอนไม้ป่าธรรมชาติเคลือบผิวกันเชื้อรา',
      'ขี้เลื่อยโอ๊คหมักพรีเมียมนำเข้า',
      'เยลลี่สูตรโปรตีนเข้มข้นพิเศษ 4 ถ้วย',
      'ใบ Certificate รับรองสายพันธุ์ & ขนาดวัดจริงจากเวอร์เนียร์คาลิปเปอร์',
      'ประกันการขนส่ง Live Arrival 100% จัดส่งด่วนพิเศษคุมอุณหภูมิ'
    ]
  },
  {
    id: 'stag-rainbow',
    name: 'ด้วงคีมสายรุ้ง (Rainbow Stag Beetle)',
    subname: 'Phalacrognathus muelleri • Gem of Queensland',
    category: 'stag_beetle',
    price: 890,
    originalPrice: 1200,
    stock: 4,
    remainingAlert: 'หายาก • อัญมณีแห่งวงการด้วง',
    badge: 'Rare Exotic Gem',
    isBestSeller: true,
    description: 'อัญมณีมีชีวิตที่งดงามที่สุดในโลก เปลือกปีกสะท้อนแสงเหลือบสีรุ้ง แดงทับทิม เขียวมรกต และทองแดง คีมโค้งช้อนขึ้นอันเป็นเอกลักษณ์ เลี้ยงง่าย อายุยืนยาวนับปี',
    longDescription: 'ด้วงคีมสายรุ้ง (Phalacrognathus muelleri) ถือเป็นสุดยอดด้วงคีมที่ผู้สะสมทั่วโลกต้องมีไว้ในครอบครอง ด้วยความแวววาวดุจกระจกเคลือบเงาเมทัลลิก เปลือกปีกเปลี่ยนสีตามองศาแสงตกกระทบ โครงสร้างแข็งแกร่ง เลี้ยงง่าย และมีอายุในวัยตัวเต็มวัยยืนยาวถึง 12 - 18 เดือน',
    image: '/images/stag_rainbow.jpg',
    galleryImages: [
      '/images/stag_rainbow.jpg',
      '/images/stag_golden.jpg',
      '/images/beetle_atlas.jpg'
    ],
    specs: {
      scientificName: 'Phalacrognathus muelleri',
      thaiName: 'ด้วงคีมสายรุ้ง (Rainbow Stag Beetle)',
      family: 'Lucanidae (วงศ์ด้วงคีม)',
      careLevel: 'ง่าย (Beginner)',
      origin: 'ป่าฝนทางตอนเหนือ รัฐควีนส์แลนด์ ประเทศออสเตรเลีย',
      size: '50 - 62 mm (Adult Male)',
      hornCount: 2,
      lifespan: '12 - 18 เดือน (อายุยืนยาวเป็นพิเศษ)',
      diet: 'เยลลี่โปรตีนสูงสูตรด้วงคีม, กล้วยหอมสุก',
      temperature: '22°C - 26°C',
      humidity: '60% - 70%'
    },
    inBoxIncludes: [
      'ด้วงคีมสายรุ้งเพศผู้ฟอร์มสวย 1 ตัว สมบูรณ์ครบทุกอวัยวะ',
      'กล่องเพาะเลี้ยงอะคริลิคเกรดสะสม',
      'ขอนไม้สำหรับเกาะและขี้เลื่อยรองพื้นหมักปลอดสารเคมี',
      'เยลลี่พรีเมียมบำรุงสีปีก 4 ถ้วย',
      'บัตรรับประกัน Live Arrival 100%'
    ]
  },
  {
    id: 'stag-giraffa',
    name: 'ด้วงคีมฟันเลื่อย (Sawtooth Giraffe Stag)',
    subname: 'Prosopocoilus giraffa • Giant Sawtooth Jaws',
    category: 'stag_beetle',
    price: 590,
    originalPrice: 790,
    stock: 5,
    remainingAlert: 'คีมยาวฟันเลื่อยคมกริบ',
    badge: 'Monster Pincers',
    isBestSeller: true,
    description: 'ราชาด้วงคีมที่ยาวที่สุดในโลก คีมหน้ายาวใหญ่ดั่งคอยีราฟ เรียงรายด้วยซี่ฟันเลื่อยแหลมคม ผิวสีดำสนิทดุจเหล็กกล้า แรงหนีบทรงพลัง ล่ำสันน่าเกรงขาม',
    longDescription: 'ด้วงคีมฟันเลื่อย (Prosopocoilus giraffa) มีจุดเด่นที่คีมขนาดมหึมาเรียงด้วยฟันเลื่อยละเอียดดั่งใบเลื่อยจักรกล ลำตัวแบนกว้างสีดำขลับเงางาม ตัวใหญ่เต็มฝ่ามือ เป็นสายพันธุ์ที่เคลื่อนไหวคล่องแคล่วและดุดันมากเมื่อถูกรบกวน',
    image: '/images/stag_sawtooth.jpg',
    galleryImages: [
      '/images/stag_sawtooth.jpg',
      '/images/stag_rainbow.jpg',
      '/images/stag_golden.jpg'
    ],
    specs: {
      scientificName: 'Prosopocoilus giraffa',
      thaiName: 'ด้วงคีมฟันเลื่อย (ยีราฟ)',
      family: 'Lucanidae (วงศ์ด้วงคีม)',
      careLevel: 'ง่าย (Beginner)',
      origin: 'ป่าดิบชื้นเอเชียตะวันออกเฉียงใต้',
      size: '75 - 90 mm (Large Male)',
      hornCount: 2,
      lifespan: '6 - 10 เดือน',
      diet: 'เยลลี่เสริมกรดอะมิโน, ผลไม้รสหวาน',
      temperature: '23°C - 27°C',
      humidity: '65% - 75%'
    },
    inBoxIncludes: [
      'ด้วงคีมฟันเลื่อยเพศผู้ไซส์ใหญ่ 1 ตัว',
      'เคสเลี้ยงใสพร้อมระบบล็อกนิรภัย',
      'ขอนไม้เนื้อแข็งและวัสดุรองพื้น',
      'เยลลี่โปรตีน 4 ถ้วย',
      'คู่มือการเลี้ยงและบัตรรับประกัน'
    ]
  },
  {
    id: 'stag-golden',
    name: 'ด้วงคีมกวางเหลือง & ระมั่งเหลือง',
    subname: 'Cyclommatus metallifer / Odontolabis femoralis',
    category: 'stag_beetle',
    price: 650,
    originalPrice: 850,
    stock: 3,
    remainingAlert: 'ปีกสีทองแชมเปญ • ยอดนิยม',
    badge: 'Golden Champagne',
    isBestSeller: false,
    description: 'ความงดงามระดับพรีเมียมด้วยสีปีกและลำตัวสีทองแชมเปญเงางาม คีมยาวเรียวได้สัดส่วนทองคำ เดินสง่างามดั่งกวางป่าในเทพนิยาย',
    longDescription: 'ด้วงคีมกวางเหลือง (Cyclommatus metallifer / Odontolabis) โดดเด่นด้วยเมทัลลิกสีทองสว่างสะท้อนประกายระยิบระยับ คีมเรียวยาวโค้งมนสวยงาม เป็นด้วงที่ได้รับความนิยมสูงทั้งในญี่ปุ่นและไทย ถ่ายรูปขึ้นกล้องและดูหรูหรามีระดับ',
    image: '/images/stag_golden.jpg',
    galleryImages: [
      '/images/stag_golden.jpg',
      '/images/stag_sawtooth.jpg',
      '/images/stag_rainbow.jpg'
    ],
    specs: {
      scientificName: 'Cyclommatus metallifer',
      thaiName: 'ด้วงคีมกวางเหลือง (ระมั่งเหลือง)',
      family: 'Lucanidae (วงศ์ด้วงคีม)',
      careLevel: 'ปานกลาง (Intermediate)',
      origin: 'เกาะสุลาเวสี ประเทศอินโดนีเซีย',
      size: '65 - 75 mm (Golden Morph)',
      hornCount: 2,
      lifespan: '4 - 7 เดือน',
      diet: 'เยลลี่น้ำตาลทรายแดง, กล้วยน้ำว้าสุก',
      temperature: '22°C - 25°C',
      humidity: '65% - 75%'
    },
    inBoxIncludes: [
      'ด้วงคีมกวางเหลืองเพศผู้ 1 ตัว',
      'ตู้เลี้ยงใสแบบอะคริลิค',
      'ไม้ท่อนธรรมชาติและซับสเตรทแท้',
      'เยลลี่โปรตีน 3 ถ้วย'
    ]
  },
  {
    id: 'beetle-atlas',
    name: 'ด้วง 3 เขาแอสลาส (Atlas Three-Horned)',
    subname: 'Chalcosoma atlas • Titan of Sumatra',
    category: 'horned_beetle',
    price: 690,
    originalPrice: 890,
    stock: 4,
    remainingAlert: 'เกราะเหล็ก 3 เขา • ทรงพลัง',
    badge: 'Heavyweight Titan',
    isBestSeller: true,
    description: 'ยักษ์ใหญ่แห่งพงไพร 3 เขาแหลมคมยาวดั่งหอกสามง่าม เปลือกเกราะสีดำอมเขียวเมทัลลิกหนาแน่น พละกำลังมหาศาล เสียงขู่ฟ่ออันเป็นเอกลักษณ์',
    longDescription: 'ด้วง 3 เขาแอสลาส (Chalcosoma atlas) เจ้าของฉายาเทพไททันแห่งป่าเมืองร้อน เขาศีรษะและเขาอกทั้งสองข้างแหลมคมงุ้มเข้าหากันเพื่อใช้หนีบและเหวี่ยงศัตรู ลำตัวหนาแน่นบึกบึน แข็งแรงและว่องไวมาก',
    image: '/images/beetle_atlas.jpg',
    galleryImages: [
      '/images/beetle_atlas.jpg',
      '/images/user_upload_set2_1.jpg',
      '/images/stag_sawtooth.jpg'
    ],
    specs: {
      scientificName: 'Chalcosoma atlas',
      thaiName: 'ด้วง 3 เขาแอสลาส (Atlas Beetle)',
      family: 'Dynastinae (วงศ์ด้วงกว่าง)',
      careLevel: 'ง่าย (Beginner)',
      origin: 'เกาะสุมาตราและคาบสมุทรมาเลเซีย',
      size: '80 - 95 mm (Heavy Class)',
      hornCount: 3,
      lifespan: '3 - 5 เดือน',
      diet: 'เยลลี่ผลไม้สูตรกลูโคสสูง, อ้อยสด',
      temperature: '21°C - 25°C',
      humidity: '70% - 80%'
    },
    inBoxIncludes: [
      'ด้วง 3 เขาแอสลาสเพศผู้ไซส์ใหญ่ 1 ตัว',
      'กล่องเลี้ยงระบายอากาศขนาดใหญ่พิเศษ',
      'ขอนไม้รองเกาะและเปลือกไม้หนา',
      'เยลลี่โปรตีนสำหรับด้วงยักษ์ 4 ถ้วย',
      'บัตรรับประกัน Live Arrival 100%'
    ]
  },
  {
    id: 'flower-jumnos',
    name: 'ด้วงดอกไม้ขาแดงหิมาลัย (Jumnos Flower)',
    subname: 'Jumnos ruckeri • Himalayan Emerald Velvet',
    category: 'flower_beetle',
    price: 590,
    originalPrice: 750,
    stock: 3,
    remainingAlert: 'สีสดสะดุดตา • กำมะหยี่มรกต',
    badge: 'Vibrant Colors',
    isBestSeller: false,
    description: 'ศิลปะแห่งธรรมชาติ ปีกสีเขียวมรกตผิวกำมะหยี่เนียนนุ่ม ตัดกับส่วนหัว อก และขายาวสีแดงเพลิงสดใส ขี้เล่น ชอบกินผลไม้หวาน เลี้ยงง่ายดูเพลิน',
    longDescription: 'ด้วงดอกไม้ขาแดงหิมาลัย (Jumnos ruckeri) เป็นด้วงดอกไม้ขนาดใหญ่ที่หายากและงดงามที่สุดชนิดหนึ่งในเอเชีย ด้วยคู่สีเขียวตัดแดงอย่างลงตัว บินเก่ง ว่องไว และมีนิสัยไม่ดุร้าย เหมาะมากสำหรับผู้ที่ชื่นชอบความสวยงามสดใส',
    image: '/images/flower_jumnos.jpg',
    galleryImages: [
      '/images/flower_jumnos.jpg',
      '/images/stag_rainbow.jpg',
      '/images/user_upload_set1_1.jpg'
    ],
    specs: {
      scientificName: 'Jumnos ruckeri',
      thaiName: 'ด้วงดอกไม้ขาแดงหิมาลัย (Jumnos Flower Beetle)',
      family: 'Cetoniinae (วงศ์ด้วงดอกไม้)',
      careLevel: 'ง่าย (Beginner)',
      origin: 'เทือกเขาหิมาลัยและภาคเหนือของไทย/พม่า',
      size: '42 - 50 mm',
      hornCount: 0,
      lifespan: '3 - 6 เดือน',
      diet: 'เยลลี่ผลไม้รสหวาน, ผลไม้สุกฉ่ำน้ำ',
      temperature: '22°C - 26°C',
      humidity: '60% - 70%'
    },
    inBoxIncludes: [
      'ด้วงดอกไม้ขาแดงหิมาลัย 1 ตัว',
      'กล่องโชว์ขนาดกะทัดรัด',
      'กิ่งไม้ธรรมชาติขัดผิวและถ้วยอาหาร',
      'เยลลี่ผลไม้รวม 3 ถ้วย'
    ]
  },
  {
    id: 'beetle-mushiking',
    name: 'ด้วงญี่ปุ่นมูชิคิงแดง (Japanese Red Rhinoceros)',
    subname: 'Allomyrina dichotoma • Red Morph Legend',
    category: 'horned_beetle',
    price: 550,
    originalPrice: 720,
    stock: 5,
    remainingAlert: 'ตำนานมูชิคิง • เขาคู่แยกแฉก',
    badge: 'Japanese Legend',
    isBestSeller: true,
    description: 'ด้วงกว่างญี่ปุ่นพันธุ์แท้คัดสีแดงพิเศษ (Red Morph) เขาหน้าผากแยกสองง่ามปลายแฉกสง่างาม ขวัญใจเด็กและนักสะสมทั่วเอเชีย อึด ทน สุภาพ ไม่หนีบคน',
    longDescription: 'ด้วงกว่างญี่ปุ่นมูชิคิงแดง (Allomyrina dichotoma) ได้รับการขนานนามว่า "คาบูโตะมูชิ" ในประเทศญี่ปุ่น ตัวเต็มวัยสีแดงเปลือกไม้เงางาม เขาคู่ทรงมงกุฎซามูไร มีพลังงัดที่แข็งแกร่ง เลี้ยงง่ายที่สุดในตระกูลด้วงกว่าง',
    image: '/images/hero.jpg',
    galleryImages: [
      '/images/hero.jpg',
      '/images/beetle_atlas.jpg',
      '/images/user_upload_set2_1.jpg'
    ],
    specs: {
      scientificName: 'Allomyrina dichotoma (Red Morph)',
      thaiName: 'ด้วงกว่างญี่ปุ่นมูชิคิงแดง (Kabutomushi)',
      family: 'Dynastinae (วงศ์ด้วงกว่าง)',
      careLevel: 'ง่าย (Beginner)',
      origin: 'ป่าโอ๊ค ประเทศญี่ปุ่นและเกาหลี',
      size: '68 - 78 mm',
      hornCount: 2,
      lifespan: '2 - 4 เดือน',
      diet: 'เยลลี่น้ำตาลทรายแดง, กล้วยน้ำว้า',
      temperature: '20°C - 26°C',
      humidity: '65% - 75%'
    },
    inBoxIncludes: [
      'ด้วงกว่างญี่ปุ่นมูชิคิงเพศผู้สีแดง 1 ตัว',
      'กล่องเลี้ยงใสทรงสูง',
      'ขี้เลื่อยหมักโอ๊คแท้และเปลือกไม้',
      'เยลลี่พรีเมียม 3 ถ้วย'
    ]
  },
  {
    id: 'stag-astacoides',
    name: 'ด้วงคีมแดง (Red Stag Beetle)',
    subname: 'Prosopocoilus astacoides • Crimson Horns',
    category: 'stag_beetle',
    price: 450,
    originalPrice: 590,
    stock: 4,
    remainingAlert: 'สีแดงชาด • คีมโค้งมน',
    badge: 'Crimson Hunter',
    isBestSeller: false,
    description: 'สีสันร้อนแรงดั่งไฟ ลำตัวและคีมมีเฉดสีแดงส้มถึงแดงเข้มสะดุดตา คีมโค้งเรียวสวยงาม คล่องแคล่วว่องไว ดูแลง่าย',
    longDescription: 'ด้วงคีมแดง (Prosopocoilus astacoides) มีจุดเด่นคือสีสันบนตัวที่ออกโทนสีแดงชาดตัดกับข้อต่อสีดำสนิท ลำตัวเพรียวบาง คีมยาวเรียวได้องศา เหมาะสำหรับผู้ที่ต้องการสะสมด้วงคีมที่มีสีสันสดใสเป็นเอกลักษณ์',
    image: '/images/set1_short_1.jpg',
    galleryImages: [
      '/images/set1_short_1.jpg',
      '/images/stag_rainbow.jpg',
      '/images/stag_sawtooth.jpg'
    ],
    specs: {
      scientificName: 'Prosopocoilus astacoides',
      thaiName: 'ด้วงคีมแดง (Red Stag Beetle)',
      family: 'Lucanidae (วงศ์ด้วงคีม)',
      careLevel: 'ง่าย (Beginner)',
      origin: 'ป่าดิบเขาทางภาคเหนือและเอเชียตะวันออก',
      size: '50 - 65 mm',
      hornCount: 2,
      lifespan: '4 - 8 เดือน',
      diet: 'เยลลี่โปรตีน, แอปเปิ้ลหวาน',
      temperature: '22°C - 26°C',
      humidity: '65% - 75%'
    },
    inBoxIncludes: [
      'ด้วงคีมแดงเพศผู้ 1 ตัว',
      'กล่องเลี้ยงพร้อมฝาล็อก',
      'ขอนไม้รองนอนและวัสดุรองพื้น',
      'เยลลี่ 2 ถ้วย'
    ]
  },
  {
    id: 'stag-neolucanus',
    name: 'ด้วงคีมนีโ (Neolucanus Stag Beetle)',
    subname: 'Neolucanus saundersi • Gold Winged Classic',
    category: 'stag_beetle',
    price: 420,
    originalPrice: 550,
    stock: 3,
    remainingAlert: 'ปีกสีทองขอบดำ • สุดคลาสสิก',
    badge: 'Classic Beauty',
    isBestSeller: false,
    description: 'ปีกสีเหลืองอำพันตัดขอบดำเข้ม คีมสั้นหนาบึกบึน ลำตัวแน่นทรงพลัง เดินสงบนิ่งน่าเกรงขาม ทนทานต่อสภาพอากาศได้ดี',
    longDescription: 'ด้วงคีมนีโ (Neolucanus saundersi) เป็นด้วงดินในตระกูลด้วงคีมที่มีเสน่ห์เฉพาะตัว ด้วยปีกคู่หน้าสีเหลืองทองตัดขอบดำสนิท ผิวเนียนละเอียด คีมหนาสั้นทรงคีมปากจิ้งจก โครงสร้างแข็งแกร่งมาก',
    image: '/images/set1_short_2.jpg',
    galleryImages: [
      '/images/set1_short_2.jpg',
      '/images/stag_golden.jpg',
      '/images/set1_short_3.jpg'
    ],
    specs: {
      scientificName: 'Neolucanus saundersi',
      thaiName: 'ด้วงคีมนีโ (Neolucanus)',
      family: 'Lucanidae (วงศ์ด้วงคีม)',
      careLevel: 'ง่าย (Beginner)',
      origin: 'ป่าดิบชื้นดอยสูงภาคเหนือ',
      size: '45 - 58 mm',
      hornCount: 2,
      lifespan: '5 - 9 เดือน',
      diet: 'เยลลี่สำหรับด้วงคีม, กล้วยสุก',
      temperature: '21°C - 25°C',
      humidity: '65% - 75%'
    },
    inBoxIncludes: [
      'ด้วงคีมนีโเพศผู้ 1 ตัว',
      'กล่องเลี้ยงอะคริลิคใส',
      'ขี้เลื่อยหมักและเปลือกไม้',
      'เยลลี่ 2 ถ้วย'
    ]
  },
  {
    id: 'stag-siva',
    name: 'ด้วงคีมซิว่า (Siva Stag Beetle)',
    subname: 'Dorcus siva • Armored Tank of Asia',
    category: 'stag_beetle',
    price: 480,
    originalPrice: 620,
    stock: 4,
    remainingAlert: 'คีมหนาบึกบึน • แรงหนีบมหาศาล',
    badge: 'Armored Tank',
    isBestSeller: false,
    description: 'นักรบเกราะดำผู้ทรงพลังในสกุล Dorcus คีมหนาฟันในใหญ่ ลำตัวกว้างแบนแข็งแกร่งดั่งรถถัง อายุยืนยาว เลี้ยงง่ายและไม่เรื่องมาก',
    longDescription: 'ด้วงคีมซิว่า (Dorcus siva) อยู่ในตระกูลด้วงคีมเคียวใหญ่ที่มีอายุยืนที่สุดชนิดหนึ่ง โครงสร้างลำตัวหนาและมีเกราะป้องกันเหนียวแน่น ทนทานต่อการเลี้ยงดูและกินอาหารได้หลากหลาย',
    image: '/images/stag_sawtooth.jpg',
    galleryImages: [
      '/images/stag_sawtooth.jpg',
      '/images/set1_short_1.jpg'
    ],
    specs: {
      scientificName: 'Dorcus siva',
      thaiName: 'ด้วงคีมซิว่า (Siva Stag)',
      family: 'Lucanidae (วงศ์ด้วงคีม)',
      careLevel: 'ง่าย (Beginner)',
      origin: 'ป่าดิบเขาภาคเหนือและเอเชีย',
      size: '60 - 75 mm',
      hornCount: 2,
      lifespan: '8 - 14 เดือน',
      diet: 'เยลลี่ผลไม้, กล้วยน้ำว้า',
      temperature: '22°C - 26°C',
      humidity: '60% - 70%'
    },
    inBoxIncludes: [
      'ด้วงคีมซิว่าเพศผู้ 1 ตัว',
      'เคสเลี้ยงใสพร้อมฝาระบายอากาศ',
      'ขอนไม้และวัสดุรองนอน',
      'เยลลี่ 3 ถ้วย'
    ]
  },
  {
    id: 'beetle-gideon-thai',
    name: 'ด้วงกว่างชนไทย (Siamese Rhinoceros Beetle)',
    subname: 'Xylotrupes gideon • Warrior of Northern Thailand',
    category: 'horned_beetle',
    price: 320,
    originalPrice: 420,
    stock: 6,
    remainingAlert: 'นักสู้ล้านนา • คึกคักแข็งแรง',
    badge: 'Siamese Warrior',
    isBestSeller: true,
    description: 'ตำนานกว่างชนแห่งล้านนา เขาบนเขาล่างโค้งสบกันดั่งคีมยักษ์ สีดำเงาอมน้ำตาลเข้ม พลังหนีบและขวิดดุดัน เสียงขู่ฟู่ทรงพลัง เลี้ยงสนุก',
    longDescription: 'กว่างชน (Xylotrupes gideon) แมลงนักสู้ประจำวัฒนธรรมภาคเหนือ ตัวผู้มีเขาคีบบนล่างที่แข็งแกร่ง ใช้สำหรับงัดและต่อสู้กับคู่ต่อสู้อย่างดุเดือด คึกคัก กินเก่ง ทนทาน และมีเสน่ห์ทางวัฒนธรรมอันลึกซึ้ง',
    image: '/images/set1.jpg',
    galleryImages: [
      '/images/set1.jpg',
      '/images/hero.jpg',
      '/images/set2.jpg'
    ],
    specs: {
      scientificName: 'Xylotrupes gideon',
      thaiName: 'ด้วงกว่างชน (กว่างชนไทย)',
      family: 'Dynastinae (วงศ์ด้วงกว่าง)',
      careLevel: 'ง่ายมาก (Beginner Friendly)',
      origin: 'ภาคเหนือของประเทศไทย (เชียงใหม่, ลำพูน, น่าน)',
      size: '65 - 75 mm (Fighter Class)',
      hornCount: 2,
      lifespan: '2 - 3 เดือน',
      diet: 'อ้อยสดหวานฉ่ำ, เยลลี่โปรตีน, กล้วยน้ำว้า',
      temperature: '23°C - 28°C',
      humidity: '65% - 75%'
    },
    inBoxIncludes: [
      'ด้วงกว่างชนไทยเพศผู้คัดฟอร์มนักสู้ 1 ตัว',
      'กล่องเลี้ยงทรงกระบอกมาตรฐาน',
      'ท่อนอ้อยสดตัดแต่ง 2 ท่อน',
      'เยลลี่ผลไม้ 2 ถ้วย'
    ]
  },
  {
    id: 'beetle-gideon-indo',
    name: 'ด้วงกว่างชนอินโด (Indonesian Fighting Giant)',
    subname: 'Xylotrupes sumatrensis • Velvet Giant',
    category: 'horned_beetle',
    price: 490,
    originalPrice: 650,
    stock: 4,
    remainingAlert: 'ไซส์ยักษ์ • ขนกำมะหยี่สีทองแดง',
    badge: 'Jumbo Fighter',
    isBestSeller: false,
    description: 'กว่างชนไซส์ยักษ์จากอินโดนีเซีย ลำตัวใหญ่หนากว่ากว่างไทย ปกคลุมด้วยขนกำมะหยี่สีน้ำตาลทองแดงละเอียด เขาหนาบึกบึน พละกำลังยกมหาศาล',
    longDescription: 'กว่างชนอินโด (Xylotrupes sumatrensis) เป็นชนิดพันธุ์กว่างชนที่มีขนาดใหญ่เป็นอันดับต้นๆ ลำตัวอวบหนาและมีเกราะผิวสัมผัสนุ่มนวลด้วยขนกำมะหยี่สีทองแดง เขาทั้งสองแฉกหนาเป็นพิเศษ แรงดันสูง น่าสะสมอย่างยิ่ง',
    image: '/images/set2_long_1.jpg',
    galleryImages: [
      '/images/set2_long_1.jpg',
      '/images/beetle_atlas.jpg',
      '/images/set2.jpg'
    ],
    specs: {
      scientificName: 'Xylotrupes sumatrensis',
      thaiName: 'ด้วงกว่างชนอินโด (Indonesian Gideon)',
      family: 'Dynastinae (วงศ์ด้วงกว่าง)',
      careLevel: 'ง่าย (Beginner)',
      origin: 'เกาะสุมาตรา ประเทศอินโดนีเซีย',
      size: '72 - 82 mm (Jumbo Size)',
      hornCount: 2,
      lifespan: '2 - 4 เดือน',
      diet: 'เยลลี่โปรตีนสูง, อ้อยสด',
      temperature: '22°C - 26°C',
      humidity: '65% - 75%'
    },
    inBoxIncludes: [
      'ด้วงกว่างชนอินโดเพศผู้ 1 ตัว',
      'กล่องเลี้ยงขนาดใหญ่',
      'ขอนไม้นอนและขี้เลื่อยหมัก',
      'เยลลี่โปรตีน 3 ถ้วย'
    ]
  },
  {
    id: 'set-3',
    name: 'เซท 3: ตัวเมียกว่าง 5 เขา (สายพันธุ์เพาะขยาย)',
    subname: 'Eupatorus gracilicornis (Female Breeding)',
    category: 'female',
    price: 190,
    originalPrice: 290,
    stock: 5,
    remainingAlert: 'สายเลือดแท้ • พร้อมผสม',
    badge: 'Breeding Essential',
    isBestSeller: false,
    description: 'แข็งแรง ปราดเปรียว สายเลือดดีเยี่ยม เหมาะสำหรับนำไปเพาะพันธุ์เพื่อสร้างสายเลือดเกรดพรีเมียมในรุ่นต่อไป ผสมติดง่าย ไข่ดก',
    longDescription: 'เพศเมียกว่างซางเหนือคัดไซส์ใหญ่พิเศษ น้ำหนักตัวดี ลำตัวแน่น ผิวเปลือกปีกเรียบเงา ขาแข็งแรง เล็บเกาะเหนียวแน่น ผ่านการพักฟื้นและเสริมอาหารบำรุงไข่พร้อมจับคู่ผสมพันธุ์กับพ่อพันธุ์เขายาว ให้ลูกดกและโครงสร้างพันธุกรรมเสถียร',
    image: '/images/set3.jpg',
    galleryImages: [
      '/images/set3.jpg',
      '/images/set1.jpg',
      '/images/set2.jpg'
    ],
    specs: {
      scientificName: 'Eupatorus gracilicornis (Female)',
      thaiName: 'กว่างซางเหนือ (ตัวเมีย)',
      family: 'Dynastinae (วงศ์ด้วงกว่าง)',
      careLevel: 'ง่าย (Beginner)',
      origin: 'ดอยเชียงใหม่ 1,400m+ ASL',
      size: '50 - 58 mm (Large Female)',
      hornCount: 0,
      lifespan: '3 - 6 เดือน',
      diet: 'เยลลี่โปรตีนสูงสูตรเร่งไข่, กล้วยน้ำว้าสุก',
      temperature: '22°C - 26°C',
      humidity: '70% - 80%'
    },
    inBoxIncludes: [
      'ด้วงกว่างซางเหนือเพศเมียสมบูรณ์พันธุ์ 1 ตัว',
      'กล่องเดินทางระบายอากาศพร้อมวัสดุชุ่มชื้น',
      'เยลลี่โปรตีนเสริมวิตามินผสมพันธุ์ 2 ถ้วย',
      'สูตรและวิธีตั้งตู้เพาะพันธุ์วางไข่ (Breeding Setup Guide)',
      'รับประกันการรอดชีวิต 100%'
    ]
  }
];

export const COUPONS: Coupon[] = [
  {
    code: 'WONDER10',
    discountType: 'percentage',
    value: 10,
    minSpend: 300,
    description: 'ส่วนลด 10% เมื่อซื้อขั้นต่ำ ฿300'
  },
  {
    code: 'VIP50',
    discountType: 'fixed',
    value: 50,
    minSpend: 400,
    description: 'ส่วนลดเงินสด ฿50 เมื่อช้อปครบ ฿400'
  },
  {
    code: 'FREESHIP',
    discountType: 'fixed',
    value: 60,
    minSpend: 350,
    description: 'ฟรีค่าจัดส่งด่วนพิเศษ (มูลค่า ฿60)'
  }
];

export const STORY_CONTENT = {
  heritageTitle: 'อาณาจักรด้วงสะสมระดับโลก',
  heritageSubtitle: 'Wonder Beetle: Premier Exotic Beetles & Rare Living Jewels',
  storyP1: 'Wonder Beetle ถือกำเนิดขึ้นจากความหลงใหลในความมหัศจรรย์ของสิ่งมีชีวิตในป่าดิบเขา เริ่มต้นจากการเพาะพันธุ์และคัดสรร "กว่างซางเหนือ 5 เขา" (Eupatorus gracilicornis) ราชันย์แห่งขุนเขาภาคเหนือของไทย จนเติบโตเป็นอาณาจักรด้วงสวยงามและด้วงหายากครบวงจร',
  storyP2: 'ปัจจุบันเราคัดสรรสายพันธุ์ระดับโลกมาให้ผู้สะสมชาวไทยได้สัมผัสอย่างใกล้ชิด ทั้ง "ด้วงคีมสายรุ้ง" อัญมณีแห่งออสเตรเลีย, "ด้วงคีมฟันเลื่อย" คีมมหึมาดุดัน, "ด้วง 3 เขาแอสลาส" ไททันเกราะเหล็ก, "ด้วงญี่ปุ่นมูชิคิง" ขวัญใจระดับตำนาน และ "ด้วงดอกไม้ขาแดงหิมาลัย" กำมะหยี่สีสดสะดุดตา',
  storyP3: 'ด้วงทุกตัวในร้าน Wonder Beetle ผ่านการอนุบาลด้วยสูตรโภชนาการเข้มข้น ไร้สารเคมี ตรวจสอบสุขภาพ ขา เล็บ และความสมบูรณ์ 100% พร้อมบริการบรรจุหีบห่อควบคุมอุณหภูมิ และรับประกัน Live Arrival รอดชีวิตสมบูรณ์แบบถึงมือคุณ'
};

export const CONTACT_INFO: ContactInfo = {
  phone: '093-928-0599',
  phoneClean: '0939280599',
  lineId: 'Art0599',
  lineUrl: 'https://line.me/ti/p/42_8FMgHxD',
  facebookName: 'Wonder art',
  facebookUrl: 'https://www.facebook.com/share/1BtaGEdpLq/?mibextid=wwXIfr',
  beetlePageName: 'Wonder Beetle',
  beetlePageUrl: 'https://www.facebook.com/profile.php?id=61595574350805&mibextid=wwXIfr&mibextid=wwXIfr',
  instagramHandle: '@wonder_beetle_',
  instagramUrl: 'https://www.instagram.com/wonder_beetle_?dmpr=a25idzIwdWV5cTYx&utm_source=qr',
  tiktokHandle: '@wonder.beetle',
  tiktokUrl: 'https://www.tiktok.com/@wonder.beetle?_r=1&_t=ZS-9BhEZo5dezN'
};
