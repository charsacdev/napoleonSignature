// Napoleon Signature — Seed Data

const DEFAULT_CATEGORIES = [
  { id:'c1',  name:'Jeans',             icon:'👖', slug:'jeans' },
  { id:'c2',  name:'Suits & Menswear',  icon:'🤵', slug:'suits' },
  { id:'c3',  name:'Studio Wear',       icon:'🎨', slug:'studio' },
  { id:'c4',  name:'Accessories',       icon:'💍', slug:'accessories' },
  { id:'c5',  name:'T-Shirts & Polos',  icon:'👕', slug:'tshirts' },
  { id:'c6',  name:'Shoes & Footwear',  icon:'👞', slug:'shoes' },
  { id:'c7',  name:'Jackets & Coats',   icon:'🧥', slug:'jackets' },
  { id:'c8',  name:'Shirts',            icon:'👔', slug:'shirts' },
  { id:'c9',  name:'Trousers & Chinos', icon:'👗', slug:'trousers' },
  { id:'c10', name:'Sportswear',        icon:'🏋️', slug:'sport' }
];

// Unsplash fashion photo IDs — cycling per category
const U = (id, crop) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=480&h=620&q=80${crop||''}`;

// Category image pools (verified Unsplash IDs for menswear)
const PH = {
  jeans:   [U('1542272604-787c3835535d'), U('1475178626620-a4d074967452'), U('1604480132728-b82a0d6b0c3b'), U('1582552938357-32b906df40cb'), U('1624378439432-ae27f60b41f3')],
  suits:   [U('1507003211169-0a1dd7228f2d'), U('1489987707025-afc232f7ea0f'), U('1519085360753-af0119f7cbe7'), U('1617137968427-85250d7c4eac'), U('1594938298603-a8e6c7a3e7c1')],
  studio:  [U('1521572163474-6864f9cf17ab'), U('1583743814966-8936f5b7be1a'), U('1503341504253-dff4815485f1'), U('1521572163474-6864f9cf17ab'), U('1583743814966-8936f5b7be1a')],
  access:  [U('1553062407-98eeb64c6a62'), U('1548036328-c9fa89d128fa'), U('1553062407-98eeb64c6a62'), U('1612817288484-6f916006741a'), U('1548036328-c9fa89d128fa')],
  tshirts: [U('1521572163474-6864f9cf17ab'), U('1583743814966-8936f5b7be1a'), U('1503341504253-dff4815485f1'), U('1521572163474-6864f9cf17ab'), U('1503341504253-dff4815485f1')],
  shoes:   [U('1542291026-7eec264c27ff'), U('1491553895911-0055eca6402d'), U('1542291026-7eec264c27ff'), U('1491553895911-0055eca6402d'), U('1542291026-7eec264c27ff')],
  jackets: [U('1578932750294-f5075e85f44a'), U('1551698618-1dfe5d97d256'), U('1489987707025-afc232f7ea0f'), U('1578932750294-f5075e85f44a'), U('1551698618-1dfe5d97d256')],
  shirts:  [U('1617137968427-85250d7c4eac'), U('1519085360753-af0119f7cbe7'), U('1489987707025-afc232f7ea0f'), U('1617137968427-85250d7c4eac'), U('1519085360753-af0119f7cbe7')],
  trouser: [U('1542272604-787c3835535d'), U('1475178626620-a4d074967452'), U('1507003211169-0a1dd7228f2d'), U('1542272604-787c3835535d'), U('1475178626620-a4d074967452')],
  sport:   [U('1521572163474-6864f9cf17ab'), U('1583743814966-8936f5b7be1a'), U('1503341504253-dff4815485f1'), U('1521572163474-6864f9cf17ab'), U('1583743814966-8936f5b7be1a')]
};

const S = ['S','M','L','XL','XXL'];
const SS = ['39','40','41','42','43','44','45'];

const DEFAULT_PRODUCTS = [
  // JEANS
  {id:'j01',category:'Jeans',title:'Classic Slim-Fit Jeans',        price:18500,sizes:S,badge:'Bestseller',description:'Timeless slim-fit cut in premium stretch denim.',image:PH.jeans[0]},
  {id:'j02',category:'Jeans',title:'Dark Wash Straight Jeans',      price:22000,sizes:S,badge:'New',       description:'Straight-leg in a deep indigo wash. A wardrobe staple.',image:PH.jeans[1]},
  {id:'j03',category:'Jeans',title:'Distressed Skinny Jeans',       price:19500,sizes:S,badge:'Trending',  description:'Edgy distressed details with a confident skinny fit.',image:PH.jeans[2]},
  {id:'j04',category:'Jeans',title:'Cargo Denim Jeans',             price:24000,sizes:S,badge:'',          description:'Utility cargo pockets on premium raw denim.',image:PH.jeans[3]},
  {id:'j05',category:'Jeans',title:'Light Blue Relaxed Jeans',      price:17000,sizes:S,badge:'',          description:'Easy relaxed fit in soft light-blue wash.',image:PH.jeans[4]},
  {id:'j06',category:'Jeans',title:'Black Stretch Jeans',           price:21500,sizes:S,badge:'New',       description:'All-black stretch denim — sleek, sharp, versatile.',image:PH.jeans[0]},
  {id:'j07',category:'Jeans',title:'Raw Selvedge Denim',            price:35000,sizes:S,badge:'Premium',   description:'Japanese selvedge denim crafted to age beautifully.',image:PH.jeans[1]},
  {id:'j08',category:'Jeans',title:'Tapered Fit Jeans',             price:20000,sizes:S,badge:'',          description:'Modern tapered cut — narrows clean from thigh to ankle.',image:PH.jeans[2]},
  {id:'j09',category:'Jeans',title:'Patchwork Denim Jeans',         price:28000,sizes:S,badge:'Limited',   description:'Artistic patchwork panels. A true statement piece.',image:PH.jeans[3]},
  {id:'j10',category:'Jeans',title:'Cropped Slim Jeans',            price:16500,sizes:S,badge:'',          description:'Cropped at the ankle for a fresh contemporary look.',image:PH.jeans[4]},

  // SUITS & MENSWEAR
  {id:'s01',category:'Suits & Menswear',title:'Classic Black Tuxedo',     price:85000, sizes:S,badge:'Premium',   description:'Timeless peak-lapel tuxedo in pure wool.',image:PH.suits[0]},
  {id:'s02',category:'Suits & Menswear',title:'Navy Blue Power Suit',     price:95000, sizes:S,badge:'Bestseller',description:'Authoritative navy two-piece in superfine wool.',image:PH.suits[1]},
  {id:'s03',category:'Suits & Menswear',title:'Charcoal Slim Suit',       price:88000, sizes:S,badge:'New',       description:'Razor-sharp slim silhouette in charcoal grey.',image:PH.suits[2]},
  {id:'s04',category:'Suits & Menswear',title:'Linen Summer Suit',        price:72000, sizes:S,badge:'',          description:'Breathable linen suit — perfect warm-weather elegance.',image:PH.suits[3]},
  {id:'s05',category:'Suits & Menswear',title:'Velvet Evening Blazer',    price:55000, sizes:S,badge:'Trending',  description:'Rich midnight blue velvet blazer for standout evenings.',image:PH.suits[4]},
  {id:'s06',category:'Suits & Menswear',title:'Plaid Check Suit',         price:79000, sizes:S,badge:'',          description:'Bold glen plaid in a classic two-button cut.',image:PH.suits[0]},
  {id:'s07',category:'Suits & Menswear',title:'Double Breasted Suit',     price:92000, sizes:S,badge:'Premium',   description:'Six-button DB silhouette — powerful and distinguished.',image:PH.suits[1]},
  {id:'s08',category:'Suits & Menswear',title:'Ivory Wedding Suit',       price:110000,sizes:S,badge:'Limited',   description:'Cream ivory with satin lapels. Your wedding, perfected.',image:PH.suits[2]},
  {id:'s09',category:'Suits & Menswear',title:'Burgundy Evening Suit',    price:98000, sizes:S,badge:'New',       description:'Deep burgundy that commands attention at any gala.',image:PH.suits[3]},
  {id:'s10',category:'Suits & Menswear',title:'Pinstripe Business Suit',  price:86000, sizes:S,badge:'',          description:'Classic chalk pinstripe in a sharp business cut.',image:PH.suits[4]},

  // STUDIO WEAR
  {id:'sw01',category:'Studio Wear',title:'Oversized Studio Hoodie',    price:25000,sizes:S,badge:'Trending',  description:'Premium fleece oversized hoodie. Comfort as statement.',image:PH.studio[0]},
  {id:'sw02',category:'Studio Wear',title:'Relaxed Sweatpants',         price:18000,sizes:S,badge:'',          description:'French terry sweatpants with a tapered leg.',image:PH.studio[1]},
  {id:'sw03',category:'Studio Wear',title:'Studio Jogger Co-ord Set',   price:38000,sizes:S,badge:'New',       description:'Matching hoodie and jogger — the complete studio look.',image:PH.studio[2]},
  {id:'sw04',category:'Studio Wear',title:'Napoleon Graphic Drop Tee',  price:12000,sizes:S,badge:'Limited',   description:'Bold graphic on heavyweight 280gsm cotton. Exclusive.',image:PH.studio[3]},
  {id:'sw05',category:'Studio Wear',title:'Studio Cargo Pants',         price:28000,sizes:S,badge:'',          description:'Wide-leg cargo silhouette. The creative\'s uniform.',image:PH.studio[4]},
  {id:'sw06',category:'Studio Wear',title:'Tie-Dye Studio Set',         price:32000,sizes:S,badge:'Trending',  description:'Hand-dyed tie-dye co-ord in Napoleon signature colours.',image:PH.studio[0]},
  {id:'sw07',category:'Studio Wear',title:'Studio Bomber Jacket',       price:45000,sizes:S,badge:'New',       description:'Satin-shell bomber with ribbed cuffs. Street-luxe.',image:PH.studio[1]},
  {id:'sw08',category:'Studio Wear',title:'Premium Studio Shorts',      price:15000,sizes:S,badge:'',          description:'Loopback cotton shorts with elasticated waist.',image:PH.studio[2]},
  {id:'sw09',category:'Studio Wear',title:'Studio Fleece Pullover',     price:22000,sizes:S,badge:'Bestseller',description:'Mid-weight dropped-shoulder fleece. Relaxed luxury.',image:PH.studio[3]},
  {id:'sw10',category:'Studio Wear',title:'Denim Studio Set',           price:48000,sizes:S,badge:'Premium',   description:'Distressed denim jacket and matching pants.',image:PH.studio[4]},

  // ACCESSORIES
  {id:'a01',category:'Accessories',title:'Premium Leather Belt',    price:8500,  sizes:['One Size'],badge:'',         description:'Full-grain leather with brushed-gold buckle.',image:PH.access[0]},
  {id:'a02',category:'Accessories',title:'Silk Pocket Square',      price:4500,  sizes:['One Size'],badge:'',         description:'Hand-rolled silk in classic Napoleon prints.',image:PH.access[1]},
  {id:'a03',category:'Accessories',title:'Gold Cufflinks Set',      price:12000, sizes:['One Size'],badge:'Premium',  description:'18k gold-plated cufflinks in a gift box.',image:PH.access[2]},
  {id:'a04',category:'Accessories',title:'Premium Leather Wallet',  price:15000, sizes:['One Size'],badge:'Bestseller',description:'Full-grain bifold with RFID blocking. Ultra slim.',image:PH.access[3]},
  {id:'a05',category:'Accessories',title:'Aviator Sunglasses',      price:18000, sizes:['One Size'],badge:'Trending', description:'Metal-frame aviators with UV400 polarised lenses.',image:PH.access[4]},
  {id:'a06',category:'Accessories',title:'Classic Automatic Watch', price:45000, sizes:['One Size'],badge:'Premium',  description:'Stainless steel automatic with sapphire crystal.',image:PH.access[0]},
  {id:'a07',category:'Accessories',title:'Silk Formal Tie',         price:7500,  sizes:['One Size'],badge:'',         description:'Pure silk jacquard tie in rich woven pattern.',image:PH.access[1]},
  {id:'a08',category:'Accessories',title:'Leather Briefcase',       price:55000, sizes:['One Size'],badge:'Limited',  description:'Structured briefcase with combination locks.',image:PH.access[2]},
  {id:'a09',category:'Accessories',title:'Cashmere Scarf',          price:22000, sizes:['One Size'],badge:'New',      description:'100% cashmere in a heritage houndstooth pattern.',image:PH.access[3]},
  {id:'a10',category:'Accessories',title:'Panama Straw Hat',        price:16000, sizes:['One Size'],badge:'',         description:'Hand-woven Panama with a grosgrain ribbon band.',image:PH.access[4]},

  // T-SHIRTS & POLOS
  {id:'t01',category:'T-Shirts & Polos',title:'Premium Piqué Polo',       price:12500,sizes:S,badge:'Bestseller',description:'Egyptian cotton piqué polo with embroidered crest.',image:PH.tshirts[0]},
  {id:'t02',category:'T-Shirts & Polos',title:'Napoleon Logo Tee',         price:10000,sizes:S,badge:'New',       description:'Heavyweight 280gsm cotton tee with raised logo.',image:PH.tshirts[1]},
  {id:'t03',category:'T-Shirts & Polos',title:'Striped Polo Shirt',        price:14000,sizes:S,badge:'',         description:'Classic breton stripe polo in a slim silhouette.',image:PH.tshirts[2]},
  {id:'t04',category:'T-Shirts & Polos',title:'Henley Neckline Tee',       price:9500, sizes:S,badge:'',         description:'Three-button henley in supima cotton. Effortlessly casual.',image:PH.tshirts[3]},
  {id:'t05',category:'T-Shirts & Polos',title:'Longline Graphic Tee',      price:11500,sizes:S,badge:'Trending', description:'Extended graphic tee inspired by street art.',image:PH.tshirts[4]},
  {id:'t06',category:'T-Shirts & Polos',title:'Classic White V-Neck',      price:8000, sizes:S,badge:'',         description:'Pure white V-neck in premium combed cotton.',image:PH.tshirts[0]},
  {id:'t07',category:'T-Shirts & Polos',title:'Mercerized Cotton Polo',    price:16000,sizes:S,badge:'Premium',  description:'Mercerized cotton polo with a silky luxe finish.',image:PH.tshirts[1]},
  {id:'t08',category:'T-Shirts & Polos',title:'Racing Heritage Polo',      price:13500,sizes:S,badge:'Limited',  description:'Racing-stripe detail polo from motorsport heritage.',image:PH.tshirts[2]},
  {id:'t09',category:'T-Shirts & Polos',title:'Textured Knit Polo',        price:15500,sizes:S,badge:'New',      description:'Fine-knit texture polo in elevated slim fit.',image:PH.tshirts[3]},
  {id:'t10',category:'T-Shirts & Polos',title:'Performance Dry-Fit Polo',  price:12000,sizes:S,badge:'',         description:'Moisture-wicking polo — cool and sharp all day.',image:PH.tshirts[4]},

  // SHOES & FOOTWEAR
  {id:'sh01',category:'Shoes & Footwear',title:'Premium Oxford Shoes',  price:55000,sizes:SS,badge:'Bestseller',description:'Hand-crafted Goodyear-welted Oxford in calfskin.',image:PH.shoes[0]},
  {id:'sh02',category:'Shoes & Footwear',title:'Chelsea Leather Boots', price:48000,sizes:SS,badge:'New',       description:'Sleek Chelsea boots with elastic side gussets.',image:PH.shoes[1]},
  {id:'sh03',category:'Shoes & Footwear',title:'Suede Tassel Loafers',  price:42000,sizes:SS,badge:'Trending',  description:'Tasselled suede loafers. Italian-inspired luxury.',image:PH.shoes[0]},
  {id:'sh04',category:'Shoes & Footwear',title:'White Leather Sneakers',price:35000,sizes:SS,badge:'',          description:'Clean white leather cupsole sneakers. The perfect casual.',image:PH.shoes[1]},
  {id:'sh05',category:'Shoes & Footwear',title:'Derby Dress Shoes',     price:52000,sizes:SS,badge:'',          description:'Open-lacing Derby in polished cognac leather.',image:PH.shoes[0]},
  {id:'sh06',category:'Shoes & Footwear',title:'Monk Strap Shoes',      price:58000,sizes:SS,badge:'Premium',   description:'Double monk-strap in burnished leather. Distinctive.',image:PH.shoes[1]},
  {id:'sh07',category:'Shoes & Footwear',title:'Canvas Casual Sneakers',price:22000,sizes:SS,badge:'',          description:'Low-top canvas sneakers with vulcanised soles.',image:PH.shoes[0]},
  {id:'sh08',category:'Shoes & Footwear',title:'Leather Slides',        price:18000,sizes:SS,badge:'New',       description:'Single-strap leather slides with cushioned footbed.',image:PH.shoes[1]},
  {id:'sh09',category:'Shoes & Footwear',title:'Side-Zip Ankle Boots',  price:45000,sizes:SS,badge:'Trending',  description:'Smooth leather ankle boots with inner zip.',image:PH.shoes[0]},
  {id:'sh10',category:'Shoes & Footwear',title:'Brogue Cap-Toe Shoes',  price:50000,sizes:SS,badge:'Limited',   description:'Decorative broguing on cap-toe Oxford. Heritage craft.',image:PH.shoes[1]},

  // JACKETS & COATS
  {id:'jk01',category:'Jackets & Coats',title:'Tailored Trench Coat',    price:75000,sizes:S,badge:'Bestseller',description:'Double-breasted trench in water-resistant gabardine.',image:PH.jackets[0]},
  {id:'jk02',category:'Jackets & Coats',title:'Quilted Bomber Jacket',   price:45000,sizes:S,badge:'New',       description:'Lightweight quilted bomber with ribbed hem.',image:PH.jackets[1]},
  {id:'jk03',category:'Jackets & Coats',title:'Wool Overcoat',           price:88000,sizes:S,badge:'Premium',   description:'Mid-length overcoat in Italian Merino wool blend.',image:PH.jackets[2]},
  {id:'jk04',category:'Jackets & Coats',title:'Leather Biker Jacket',    price:95000,sizes:S,badge:'Trending',  description:'Full-grain leather biker with asymmetric zip.',image:PH.jackets[3]},
  {id:'jk05',category:'Jackets & Coats',title:'Premium Denim Jacket',    price:32000,sizes:S,badge:'',          description:'Classic denim trucker in rigid indigo. Timeless.',image:PH.jackets[4]},
  {id:'jk06',category:'Jackets & Coats',title:'Puffer Gilet Vest',       price:28000,sizes:S,badge:'',          description:'Lightweight down-filled gilet. The layering essential.',image:PH.jackets[0]},
  {id:'jk07',category:'Jackets & Coats',title:'Varsity Letterman Jacket',price:38000,sizes:S,badge:'Limited',   description:'Wool-body varsity with leather sleeves. Collegiate.',image:PH.jackets[1]},
  {id:'jk08',category:'Jackets & Coats',title:'Safari Field Jacket',     price:42000,sizes:S,badge:'New',       description:'Multi-pocket safari jacket in cotton ripstop.',image:PH.jackets[2]},
  {id:'jk09',category:'Jackets & Coats',title:'Suede Field Jacket',      price:62000,sizes:S,badge:'Premium',   description:'Supple suede field jacket with corduroy collar.',image:PH.jackets[3]},
  {id:'jk10',category:'Jackets & Coats',title:'Rain-Shield Windbreaker', price:35000,sizes:S,badge:'',          description:'Packable windbreaker with taped seams. Always ready.',image:PH.jackets[4]},

  // SHIRTS
  {id:'sh1',category:'Shirts',title:'White Oxford Dress Shirt',  price:18000,sizes:S,badge:'Bestseller',description:'Crisp poplin Oxford with button-down collar.',image:PH.shirts[0]},
  {id:'sh2',category:'Shirts',title:'French Blue Slim Shirt',    price:16500,sizes:S,badge:'New',       description:'French blue poplin in a flattering slim fit.',image:PH.shirts[1]},
  {id:'sh3',category:'Shirts',title:'Linen Summer Shirt',        price:22000,sizes:S,badge:'',          description:'Breathable linen with a relaxed open collar.',image:PH.shirts[2]},
  {id:'sh4',category:'Shirts',title:'Mandarin Collar Shirt',     price:19500,sizes:S,badge:'Trending',  description:'Contemporary band-collar in fine cotton. Modern.',image:PH.shirts[3]},
  {id:'sh5',category:'Shirts',title:'Flannel Check Shirt',       price:17000,sizes:S,badge:'',          description:'Soft flannel in a classic red tartan check.',image:PH.shirts[4]},
  {id:'sh6',category:'Shirts',title:'Silk Blend Dress Shirt',    price:28000,sizes:S,badge:'Premium',   description:'Silk-cotton dress shirt with mother-of-pearl buttons.',image:PH.shirts[0]},
  {id:'sh7',category:'Shirts',title:'Cuban Camp Collar Shirt',   price:15000,sizes:S,badge:'New',       description:'Relaxed camp-collar in retro floral print.',image:PH.shirts[1]},
  {id:'sh8',category:'Shirts',title:'Pinstripe Business Shirt',  price:20000,sizes:S,badge:'',          description:'Fine pinstripe in classic business fit.',image:PH.shirts[2]},
  {id:'sh9',category:'Shirts',title:'Chambray Denim Shirt',      price:21000,sizes:S,badge:'',          description:'Lightweight chambray with a denim look. Versatile.',image:PH.shirts[3]},
  {id:'sh10',category:'Shirts',title:'Liberty Print Shirt',      price:14500,sizes:S,badge:'Limited',   description:'Exclusive liberty floral print on fine cotton lawn.',image:PH.shirts[4]},

  // TROUSERS & CHINOS
  {id:'tr01',category:'Trousers & Chinos',title:'Slim Fit Chinos',          price:18000,sizes:S,badge:'Bestseller',description:'Classic cotton chinos — slim leg, goes anywhere.',image:PH.trouser[0]},
  {id:'tr02',category:'Trousers & Chinos',title:'Tailored Dress Trousers',  price:28000,sizes:S,badge:'Premium',   description:'Flat-front wool-blend trousers. Sharp and clean.',image:PH.trouser[1]},
  {id:'tr03',category:'Trousers & Chinos',title:'Cargo Utility Trousers',   price:22500,sizes:S,badge:'Trending',  description:'Multi-pocket cargo with a relaxed taper.',image:PH.trouser[2]},
  {id:'tr04',category:'Trousers & Chinos',title:'Pleated Wide-Leg Trousers',price:32000,sizes:S,badge:'New',       description:'High-rise pleated trousers. Retro power dressing.',image:PH.trouser[3]},
  {id:'tr05',category:'Trousers & Chinos',title:'Khaki Slim Chinos',        price:16500,sizes:S,badge:'',          description:'Essential khaki in a contemporary slim silhouette.',image:PH.trouser[4]},
  {id:'tr06',category:'Trousers & Chinos',title:'Corduroy Trousers',        price:24000,sizes:S,badge:'',          description:'Fine-wale corduroy in earthy tones. Textured warmth.',image:PH.trouser[0]},
  {id:'tr07',category:'Trousers & Chinos',title:'Tech Stretch Trousers',    price:26000,sizes:S,badge:'New',       description:'Four-way stretch — looks formal, feels free.',image:PH.trouser[1]},
  {id:'tr08',category:'Trousers & Chinos',title:'Linen Drawstring Trousers',price:20000,sizes:S,badge:'',          description:'Relaxed linen with drawstring waist. Breezy elegance.',image:PH.trouser[2]},
  {id:'tr09',category:'Trousers & Chinos',title:'Wool Blend Trousers',      price:35000,sizes:S,badge:'Premium',   description:'Fine Italian wool-blend — the mark of a well-dressed man.',image:PH.trouser[3]},
  {id:'tr10',category:'Trousers & Chinos',title:'Jogger-Style Chinos',      price:19000,sizes:S,badge:'Trending',  description:'Elasticated-hem chinos with jogger comfort.',image:PH.trouser[4]},

  // SPORTSWEAR
  {id:'sp01',category:'Sportswear',title:'Performance Training Tee',  price:12000,sizes:S,badge:'',         description:'Sweat-wicking performance tee with mesh panels.',image:PH.sport[0]},
  {id:'sp02',category:'Sportswear',title:'Athletic Training Shorts',  price:10500,sizes:S,badge:'New',      description:'Lightweight 4" inseam shorts with a liner.',image:PH.sport[1]},
  {id:'sp03',category:'Sportswear',title:'Compression Base Leggings', price:14000,sizes:S,badge:'',         description:'Full-length compression for recovery and performance.',image:PH.sport[2]},
  {id:'sp04',category:'Sportswear',title:'Retro Track Jacket',        price:28000,sizes:S,badge:'Trending', description:'Retro track jacket with taping detail. Iconic.',image:PH.sport[3]},
  {id:'sp05',category:'Sportswear',title:'Sport Performance Polo',    price:15000,sizes:S,badge:'',         description:'Moisture-wicking polo — gym or golf, always sharp.',image:PH.sport[4]},
  {id:'sp06',category:'Sportswear',title:'Premium Athletic Hoodie',   price:25000,sizes:S,badge:'Bestseller',description:'Fleece-lined athletic hoodie. Post-gym essential.',image:PH.sport[0]},
  {id:'sp07',category:'Sportswear',title:'Running Jogger Pants',      price:18000,sizes:S,badge:'New',      description:'Tapered joggers with reflective detail. Run further.',image:PH.sport[1]},
  {id:'sp08',category:'Sportswear',title:'Sleeveless Running Vest',   price:12500,sizes:S,badge:'',         description:'Ultra-light vest with breathable mesh back.',image:PH.sport[2]},
  {id:'sp09',category:'Sportswear',title:'Napoleon Sport Cap',        price:8000, sizes:['One Size'],badge:'',description:'Structured 6-panel cap with curved brim.',image:PH.sport[3]},
  {id:'sp10',category:'Sportswear',title:'Premium Gym Duffel Bag',    price:22000,sizes:['One Size'],badge:'Limited',description:'Waxed canvas duffel with leather handles.',image:PH.sport[4]}
];
