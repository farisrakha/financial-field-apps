import type { MediaEntry } from './types';

/**
 * Every image the content uses, keyed for entries to refer to (PRP-0002.p1
 * §S4.7). The fields are those of a Strapi upload file. Featured images are
 * dummy Unsplash photos, three per top-level category (credits beside each);
 * replace them with FFID's own or licensed photos before launch. Avatars are
 * flat placeholders.
 */
export const MEDIA = {
	// Foto: @towfiqu999999 via Unsplash (images.unsplash.com/photo-1633158829585-23ba8f7c8caf)
	'kategori-penghasilan': {
		name: 'penghasilan-1.jpg',
		url: '/images/kategori/penghasilan-1.jpg',
		alternativeText: 'Tumpukan koin yang disusun bertingkat',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @kamil916 via Unsplash (images.unsplash.com/photo-1768207450151-30c0bf8e8091)
	'kategori-penghasilan-2': {
		name: 'penghasilan-2.jpg',
		url: '/images/kategori/penghasilan-2.jpg',
		alternativeText: 'Tumpukan koin yang makin tinggi',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @kellysikkema via Unsplash (images.unsplash.com/photo-1772588627373-729b0f47e5bb)
	'kategori-penghasilan-3': {
		name: 'penghasilan-3.jpg',
		url: '/images/kategori/penghasilan-3.jpg',
		alternativeText: 'Seseorang memeriksa dokumen keuangan',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @tierramallorca via Unsplash (images.unsplash.com/photo-1560518883-ce09059eeffa)
	'kategori-warisan': {
		name: 'warisan-1.jpg',
		url: '/images/kategori/warisan-1.jpg',
		alternativeText: 'Miniatur rumah di atas meja',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @jakubzerdzicki via Unsplash (images.unsplash.com/photo-1759428679273-11d914866394)
	'kategori-warisan-2': {
		name: 'warisan-2.jpg',
		url: '/images/kategori/warisan-2.jpg',
		alternativeText: 'Tangan memegang kunci rumah di atas miniatur rumah',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @amoltyagi2 via Unsplash (images.unsplash.com/photo-1609770231080-e321deccc34c)
	'kategori-warisan-3': {
		name: 'warisan-3.jpg',
		url: '/images/kategori/warisan-3.jpg',
		alternativeText: 'Kunci logam di lubang kunci pintu',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @towfiqu999999 via Unsplash (images.unsplash.com/photo-1626266061368-46a8f578ddd6)
	'kategori-pajak': {
		name: 'pajak-1.jpg',
		url: '/images/kategori/pajak-1.jpg',
		alternativeText: 'Seseorang menghitung dengan kalkulator di meja kerja',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @markuswinkler via Unsplash (images.unsplash.com/photo-1598432439250-0330f9130e14)
	'kategori-pajak-2': {
		name: 'pajak-2.jpg',
		url: '/images/kategori/pajak-2.jpg',
		alternativeText: 'Mesin tik dengan kertas bertuliskan pengembalian pajak',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @sasun1990 via Unsplash (images.unsplash.com/photo-1631511258193-252ab3da6b8b)
	'kategori-pajak-3': {
		name: 'pajak-3.jpg',
		url: '/images/kategori/pajak-3.jpg',
		alternativeText: 'Kalkulator, pena, dan uang di atas meja',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @jameshosejr via Unsplash (images.unsplash.com/photo-1533444273691-ebf51af8fd9c)
	'kategori-pensiun': {
		name: 'pensiun-1.jpg',
		url: '/images/kategori/pensiun-1.jpg',
		alternativeText: 'Pasangan lansia duduk di bangku taman',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @capture_it via Unsplash (images.unsplash.com/photo-1625690987114-86f5af994b49)
	'kategori-pensiun-2': {
		name: 'pensiun-2.jpg',
		url: '/images/kategori/pensiun-2.jpg',
		alternativeText: 'Pasangan lansia berambut beruban',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @chrishcush via Unsplash (images.unsplash.com/photo-1554331292-735256644d5f)
	'kategori-pensiun-3': {
		name: 'pensiun-3.jpg',
		url: '/images/kategori/pensiun-3.jpg',
		alternativeText: 'Pasangan berjalan bersama di jalan setapak',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @igorlolatto via Unsplash (images.unsplash.com/photo-1758227365187-016878604d94)
	'kategori-asuransi': {
		name: 'asuransi-1.jpg',
		url: '/images/kategori/asuransi-1.jpg',
		alternativeText: 'Figur keluarga dari kayu dan miniatur rumah',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @kkalerry via Unsplash (images.unsplash.com/photo-1628705250580-80b96d4657f6)
	'kategori-asuransi-2': {
		name: 'asuransi-2.jpg',
		url: '/images/kategori/asuransi-2.jpg',
		alternativeText: 'Keluarga bermain layang-layang di padang rumput',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @sandym10 via Unsplash (images.unsplash.com/photo-1532377416656-e35d0e574765)
	'kategori-asuransi-3': {
		name: 'asuransi-3.jpg',
		url: '/images/kategori/asuransi-3.jpg',
		alternativeText: 'Rambu kuning bergambar keluarga',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @mufidpwt via Unsplash (images.unsplash.com/photo-1619149808494-d9a0a7eba166)
	'kategori-pinjaman': {
		name: 'pinjaman-1.jpg',
		url: '/images/kategori/pinjaman-1.jpg',
		alternativeText: 'Tumpukan uang kertas Rp100.000 di tangan',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @defrino via Unsplash (images.unsplash.com/photo-1783227610802-03cb967124d1)
	'kategori-pinjaman-2': {
		name: 'pinjaman-2.jpg',
		url: '/images/kategori/pinjaman-2.jpg',
		alternativeText: 'Tangan memberikan uang kertas Rp100.000',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @mahenrin via Unsplash (images.unsplash.com/photo-1741238700424-a979c06fe29b)
	'kategori-pinjaman-3': {
		name: 'pinjaman-3.jpg',
		url: '/images/kategori/pinjaman-3.jpg',
		alternativeText: 'Tumpukan uang koin rupiah',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @nampoh via Unsplash (images.unsplash.com/photo-1611974789855-9c2a0a7236a3)
	'kategori-investasi': {
		name: 'investasi-1.jpg',
		url: '/images/kategori/investasi-1.jpg',
		alternativeText: 'Grafik candlestick pasar saham di layar',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @jakubzerdzicki via Unsplash (images.unsplash.com/photo-1768242079046-c9c633187db1)
	'kategori-investasi-2': {
		name: 'investasi-2.jpg',
		url: '/images/kategori/investasi-2.jpg',
		alternativeText: 'Jari menyentuh grafik saham di layar ponsel',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @eiskonen via Unsplash (images.unsplash.com/photo-1439434768192-c60615c1b3c8)
	'kategori-investasi-3': {
		name: 'investasi-3.jpg',
		url: '/images/kategori/investasi-3.jpg',
		alternativeText: 'Patung banteng perunggu',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @fikrirasyid via Unsplash (images.unsplash.com/photo-1534723452862-4c874018d66d)
	'kategori-gaya-hidup': {
		name: 'gaya-hidup-1.jpg',
		url: '/images/kategori/gaya-hidup-1.jpg',
		alternativeText: 'Lorong rak di toko swalayan',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @boxedwater via Unsplash (images.unsplash.com/photo-1553531889-56cc480ac5cb)
	'kategori-gaya-hidup-2': {
		name: 'gaya-hidup-2.jpg',
		url: '/images/kategori/gaya-hidup-2.jpg',
		alternativeText: 'Perempuan membawa keranjang belanja',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @silverkblack via Unsplash (images.unsplash.com/photo-1758274252296-a63b1d7d4bb8)
	'kategori-gaya-hidup-3': {
		name: 'gaya-hidup-3.jpg',
		url: '/images/kategori/gaya-hidup-3.jpg',
		alternativeText: 'Dua perempuan berbincang di kafe luar ruang',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @lkon31 via Unsplash (images.unsplash.com/photo-1757133706647-b0a6bd89288e)
	'kategori-hari-tua': {
		name: 'hari-tua-1.jpg',
		url: '/images/kategori/hari-tua-1.jpg',
		alternativeText: 'Perempuan lansia menggendong cucu',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @dunghuynh via Unsplash (images.unsplash.com/photo-1631400175304-8de55149500b)
	'kategori-hari-tua-2': {
		name: 'hari-tua-2.jpg',
		url: '/images/kategori/hari-tua-2.jpg',
		alternativeText: 'Lelaki lansia duduk di sofa',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @dimasripa via Unsplash (images.unsplash.com/photo-1717231860573-d79c7086007a)
	'kategori-hari-tua-3': {
		name: 'hari-tua-3.jpg',
		url: '/images/kategori/hari-tua-3.jpg',
		alternativeText: 'Kakek dan nenek bersama cucunya',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @nci via Unsplash (images.unsplash.com/photo-1577896849786-738ed6c78bd3)
	'kategori-keuangan-keluarga': {
		name: 'keuangan-keluarga-1.jpg',
		url: '/images/kategori/keuangan-keluarga-1.jpg',
		alternativeText: 'Keluarga bermain permainan papan bersama',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @silverkblack via Unsplash (images.unsplash.com/photo-1758686254550-c5d8f4de1b3a)
	'kategori-keuangan-keluarga-2': {
		name: 'keuangan-keluarga-2.jpg',
		url: '/images/kategori/keuangan-keluarga-2.jpg',
		alternativeText: 'Pasangan memeriksa keuangan rumah tangga',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @silverkblack via Unsplash (images.unsplash.com/photo-1758523418820-a492bf647c63)
	'kategori-keuangan-keluarga-3': {
		name: 'keuangan-keluarga-3.jpg',
		url: '/images/kategori/keuangan-keluarga-3.jpg',
		alternativeText: 'Pasangan memeriksa tagihan bulanan',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @baljkann4 via Unsplash (images.unsplash.com/photo-1766066014773-0074bf4911de)
	'kategori-karier': {
		name: 'karier-1.jpg',
		url: '/images/kategori/karier-1.jpg',
		alternativeText: 'Lelaki memegang laptop di kantor modern',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @ivanbe via Unsplash (images.unsplash.com/photo-1606877096964-c306a05f4d6f)
	'kategori-karier-2': {
		name: 'karier-2.jpg',
		url: '/images/kategori/karier-2.jpg',
		alternativeText: 'Perempuan berhijab putih bekerja',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @mimithian via Unsplash (images.unsplash.com/photo-1531536871726-00b05fd4a644)
	'kategori-karier-3': {
		name: 'karier-3.jpg',
		url: '/images/kategori/karier-3.jpg',
		alternativeText: 'Lelaki bekerja dengan laptop',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @rupixen via Unsplash (images.unsplash.com/photo-1563013544-824ae1b704d3)
	'kategori-kartu-kredit': {
		name: 'kartu-kredit-1.jpg',
		url: '/images/kategori/kartu-kredit-1.jpg',
		alternativeText: 'Seseorang memegang kartu kredit di depan laptop',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @towfiqu999999 via Unsplash (images.unsplash.com/photo-1628527304948-06157ee3c8a6)
	'kategori-kartu-kredit-2': {
		name: 'kartu-kredit-2.jpg',
		url: '/images/kategori/kartu-kredit-2.jpg',
		alternativeText: 'Kartu polos ditempelkan ke mesin pembayaran',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @claybanks via Unsplash (images.unsplash.com/photo-1556742031-c6961e8560b0)
	'kategori-kartu-kredit-3': {
		name: 'kartu-kredit-3.jpg',
		url: '/images/kategori/kartu-kredit-3.jpg',
		alternativeText: 'Kartu kredit dimasukkan ke mesin pembayaran',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @falaqkun via Unsplash (images.unsplash.com/photo-1643886024293-b5d3d6bf92b2)
	'kategori-bisnis': {
		name: 'bisnis-1.jpg',
		url: '/images/kategori/bisnis-1.jpg',
		alternativeText: 'Pembeli di depan etalase warung makan',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @prabuuuuu via Unsplash (images.unsplash.com/photo-1642473194881-c7425b3789f1)
	'kategori-bisnis-2': {
		name: 'bisnis-2.jpg',
		url: '/images/kategori/bisnis-2.jpg',
		alternativeText: 'Orang berbelanja di pasar',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	// Foto: @deviyahya via Unsplash (images.unsplash.com/photo-1567007045401-24c4f4a31920)
	'kategori-bisnis-3': {
		name: 'bisnis-3.jpg',
		url: '/images/kategori/bisnis-3.jpg',
		alternativeText: 'Sayuran di atas nampan dagangan',
		width: 1600,
		height: 900,
		mime: 'image/jpeg',
	},
	'avatar-peninjau-contoh-satu': {
		name: 'peninjau-contoh-satu.png',
		url: '/images/peninjau/peninjau-contoh-satu.png',
		alternativeText: 'Foto profil Peninjau Contoh Satu',
		width: 400,
		height: 400,
		mime: 'image/png',
	},
	'avatar-peninjau-contoh-dua': {
		name: 'peninjau-contoh-dua.png',
		url: '/images/peninjau/peninjau-contoh-dua.png',
		alternativeText: 'Foto profil Peninjau Contoh Dua',
		width: 400,
		height: 400,
		mime: 'image/png',
	},
	'avatar-peninjau-contoh-tiga': {
		name: 'peninjau-contoh-tiga.png',
		url: '/images/peninjau/peninjau-contoh-tiga.png',
		alternativeText: 'Foto profil Peninjau Contoh Tiga',
		width: 400,
		height: 400,
		mime: 'image/png',
	},
} satisfies Record<string, MediaEntry>;

/** A key of MEDIA. */
export type MediaKey = keyof typeof MEDIA;
