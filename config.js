/* =====================================================================
   CONFIG.JS — SỬA NỘI DUNG THIỆP Ở ĐÂY (chữ, ảnh, nhạc, thời gian, hiệu ứng)
   Lưu file rồi tải lại trang (F5) là thấy thay đổi.
   Nội dung lấy theo bản thiết kế Canva "Thiệp cưới" (Quang Thắng & Kim Oanh).
   ===================================================================== */
window.CONFIG = {
  /* ---------- Cô dâu chú rể ---------- */
  groom: 'Quang Thắng',
  bride: 'Kim Oanh',
  monogram: ['T', 'O'], // chữ lồng là ảnh: assets/canva/mono.png · con dấu sáp: assets/canva/seal.png
  pageTitle: 'THIỆP MỜI CƯỚI QUANG THẮNG & KIM OANH',

  /* ---------- Hoạ tiết theo thiết kế Canva (assets/canva/) ---------- */
  art: {
    mono: 'assets/canva/mono.png',
    seal: 'assets/canva/seal.png?v=2',
    and: 'assets/canva/and.png',
    magnolia: 'assets/canva/magnolia.png',
    cranes: ['assets/canva/hac-1.png', 'assets/canva/hac-2.png', 'assets/canva/hac-3.png', 'assets/canva/hac-4.png', 'assets/canva/hac-5.png'],
    drums: ['assets/canva/trong-1.png', 'assets/canva/trong-2.png', 'assets/canva/trong-3.png'],
    wave: 'assets/canva/song.png',
    divider: 'assets/canva/divider.png',
  },

  /* ---------- Mặt ngoài thiệp (giống trang 1 của Canva) ---------- */
  cover: {
    quote: 'Ngày vui của chúng tôi sẽ thêm trọn vẹn\nkhi có sự hiện diện của Quý vị.\nXin cảm ơn vì đã dành thời gian chia sẻ niềm hạnh phúc\ncùng gia đình chúng tôi',
    invite: 'Trân trọng kính mời',
  },

  /* ---------- Màn đầu ---------- */
  hero: {
    image: 'assets/images/to-11.jpg', // cùng ảnh với trang kết
    title: "We're getting married",
    tagline: 'Mong được đón Quý vị trong ngày vui của chúng tôi',
  },

  /* ---------- Đếm ngược: YYYY-MM-DD, HH:mm (giờ Việt Nam) ----------
     date = ngày cưới (tô tim đặc trên lịch), eve = ngày tiệc (tim viền) */
  countdown: {
    date: '2027-01-17',
    time: '14:00',
    eve: '2027-01-16',
    heading: 'We will become\nHusband and wife in',
    envelopeImages: ['assets/images/to-07.jpg', 'assets/images/to-08.jpg'],
  },
  saveTheDate: { image: 'assets/images/to-01.jpg', title: 'Save the Date' },

  /* ---------- Hai gia đình ---------- */
  family: {
    groom: {
      label: 'Nhà trai', father: 'Nguyễn Văn Diện', mother: 'Nguyễn Thị Mến',
      address: 'TDP Việt An - Phường Nhân Hòa - TP. Bắc Ninh',
      map: 'https://maps.app.goo.gl/cZAeTrojvyaUqXej6?g_st=iz', // '' = tự tìm trên Google Maps theo địa chỉ; dán link Google Maps chính xác vào đây nếu có
      qr: 'assets/canva/qr-nha-trai.png', // mã QR "Vị trí nhà trai" trong Canva
    },
    bride: {
      label: 'Nhà gái', father: 'Nguyễn Văn Tiệp', mother: 'Nguyễn Thị Liên',
      address: 'TDP Quế Ổ - Phường Chi Lăng - TP. Bắc Ninh',
      map: 'https://www.google.com/maps/search/?api=1&query=21.100218359113285,106.13970653712308',
      qr: 'assets/canva/qr-nha-gai.png', // mã QR "Vị trí nhà gái" trong Canva
    },
  },

  /* ---------- Lời mời + sự kiện ----------
     firstSide: tab mở sẵn ('bride' | 'groom').
     Tên khách riêng: thêm ?khach=Anh+Nam vào link. Chọn tab: ?ben=trai hoặc ?ben=gai
     Thứ và ngày âm lịch tự tính. Địa điểm xuống dòng (\n) thì dòng 2 là địa chỉ nhỏ.
     map để '' thì tự tìm theo dòng địa chỉ. */
  invitation: {
    prefix: 'Trân trọng kính mời',
    guest: 'Quý vị khách quý',
    message: 'Tới dự bữa cơm thân mật\nchung vui cùng gia đình chúng tôi',
    welcome: 'Rất hân hạnh được đón tiếp!',
    closing: 'Sự hiện diện của Quý vị là niềm vinh hạnh\ncủa Gia đình chúng tôi!',
    firstSide: 'groom',
    events: {
      groom: [
        { name: 'Bữa Cơm Thân Mật', date: '2027-01-16', time: '16:00', featured: false,
          location: 'Tư gia nhà trai\nTDP Việt An - Phường Nhân Hòa - TP. Bắc Ninh', map: 'https://maps.app.goo.gl/cZAeTrojvyaUqXej6?g_st=iz' },
        { name: 'Lễ Thành Hôn', date: '2027-01-17', time: '14:00', featured: true,
          location: 'Tư gia nhà trai\nTDP Việt An - Phường Nhân Hòa - TP. Bắc Ninh', map: 'https://maps.app.goo.gl/cZAeTrojvyaUqXej6?g_st=iz' },
      ],
      bride: [
        { name: 'Bữa Cơm Thân Mật', date: '2027-01-16', time: '16:00', featured: false,
          location: 'Tư gia nhà gái\nTDP Quế Ổ - Phường Chi Lăng - TP. Bắc Ninh', map: 'https://www.google.com/maps/search/?api=1&query=21.100218359113285,106.13970653712308' },
        { name: 'Lễ Vu Quy', date: '2027-01-17', time: '14:00', featured: true,
          location: 'Tư gia nhà gái\nTDP Quế Ổ - Phường Chi Lăng - TP. Bắc Ninh', map: 'https://www.google.com/maps/search/?api=1&query=21.100218359113285,106.13970653712308' },
      ],
    },
  },

  /* ---------- Giới thiệu cô dâu chú rể ---------- */
  couple: {
    title: 'The story of love',
    groomImage: 'assets/images/to-groom.jpg',
    brideImage: 'assets/images/to-bride.jpg',
  },

  /* ---------- Album ----------
     cover    = 2 ảnh nghiêng đầu album
     chapters = các ảnh chọn lọc bày bên ngoài. Mỗi ảnh: [khổ, file, phóng, kiểu mở]
       full  = cả hàng              half = nửa hàng (đi theo cặp)
       arch  = khung vòm cả hàng    wide = ảnh vuông tràn viền
       inset / insetR = ảnh nhỏ viền trắng đè lên góc trái / phải của ảnh đứng trước
       big   = ảnh lớn bên trái + 2 small bên phải (bigR: ngược lại, ghi bigR trước)
       phóng = cắt cận quanh điểm lấy nét (1.5 = phóng 150%); bấm xem lớn vẫn là ảnh đầy đủ
       kiểu mở = 'hoa' tulip nở · 'phac' bút chì (cần chạy tools/ve-chi.py) · 'lat' ô gạch lật · 'voan' vén khăn voan · 'quat' quạt gấp
     scene: cảnh chạy trước chương: 'cau' cầu Ô Thước · 'den' thả đèn trời
     tone: 'light' nền giấy · 'red' nền nâu trầm
     film     = các ảnh chạy trong băng phim cuối album: file, hoặc [file, phóng] */
  album: {
    cover: ['assets/images/to-04.jpg', 'assets/images/to-10.jpg'],
    chapters: [
      { tone: 'light', photos: [
        ['arch', 'assets/images/to-05.jpg', 1, 'voan'],
        ['wide', 'assets/images/to-03.jpg'],
      ] },
      { tone: 'light', scene: 'cau', photos: [
        ['full', 'assets/images/to-06.jpg', 1, 'lat'],
      ] },
      { tone: 'red', scene: 'den', photos: [
        ['arch', 'assets/images/to-09.jpg', 1, 'quat'],
      ] },
    ],
    film: [], // mỗi ảnh chỉ xuất hiện một lần trong thiệp nên không chạy băng phim lặp lại
  },

  /* ---------- Nơi lưu lời chúc + xác nhận tham dự ----------
     Dán link .../exec của Google Apps Script (cách tạo: đầu file tools/google-sheet.gs).
     Để '' thì trên GitHub Pages mỗi máy chỉ thấy lời chúc của chính máy đó. */
  backend: { googleSheet: 'https://script.google.com/macros/s/AKfycbw9OwkoxL4ypmb6T5HzP3GkFSsesf0NFJfErWd590ZsEGZoIQX26xJ2uU_Sydkr5_kzYg/exec' },

  /* ---------- Sổ lưu bút / Xác nhận / Mừng cưới / Kết ---------- */
  guestbook: {
    enabled: true,
    title: 'Sổ lưu bút',
    subtitle: 'Để lại vài dòng chúc phúc\ncho cô dâu chú rể nhé!',
    boardImage: 'assets/images/to-02.jpg',
    signatureColor: '#4a3020',
    pageSize: 5,
  },
  rsvp: { enabled: true, eyebrow: 'Xác nhận tham dự', title: 'Rất hân hạnh được đón tiếp!' },
  /* Xe đi chung: bật lại khi có giờ + điểm đón thật (enabled: true) */
  bus: {
    groom: { enabled: false, time: '', place: '', map: '', note: '' },
    bride: { enabled: false, time: '', place: '', map: '', note: '' },
  },
  gift: {
    enabled: true,
    title: 'Mừng hạnh phúc',
    message: 'Ngày vui của chúng tôi sẽ thêm trọn vẹn khi có sự hiện diện của Quý vị.',
    // mã QR "Mừng hạnh phúc" trong Canva: bản xám ở trang nhà trai, bản đen ở trang nhà gái
    groomQr: 'assets/canva/qr-mung.png', // để '' nếu muốn ẩn
    brideQr: 'assets/canva/qr-mung-2.jpg',
    // [chủ tài khoản, ngân hàng, số tài khoản] hiện dưới mã QR; để [] nếu muốn ẩn
    groomBank: [],
    brideBank: [],
  },
  footer: {
    image: 'assets/images/to-11.jpg',
    title: 'Thank you',
    message: 'Sự hiện diện của Quý vị là niềm vinh hạnh của Gia đình chúng tôi! Xin cảm ơn vì đã dành thời gian chia sẻ niềm hạnh phúc cùng gia đình chúng tôi.',
  },

  /* ---------- Nhạc ---------- */
  music: { enabled: true, src: 'assets/audio/music.mp3', volume: 0.3, autoPlay: true, startAt: 0 },

  /* ---------- HIỆU ỨNG & CHUYỂN CẢNH ---------- */
  effects: {
    // Màn mở: cảnh mở -> cửa kéo -> thiệp. Xem thử nhanh: thêm ?mo=hac | chim | cay | tim vào link
    //   style: 'hac' (trống đồng xoay, đôi chim hạc bay vào gặp nhau quanh chữ lồng T&O)
    //          'chim' | 'cay' | 'tim' (cảnh hạt sáng 3D cũ)
    //   words: hai câu hiện trong cảnh mở ('' = ẩn) · sceneSpeed: tốc độ (1 = chuẩn)
    //   autoOpenAfter: khách không chạm thì cửa tự kéo sau ngần ấy ms (0 = luôn chờ chạm) · doorMs: thời gian kéo cửa
    opening: {
      enabled: true, style: 'hac', sceneSpeed: 1, autoOpenAfter: 2500, doorMs: 1900,
      words: ['Chim liền cánh, cây liền cành', 'Một sợi tơ hồng\ntrọn đời trọn kiếp'],
    },

    reveal: { enabled: true, speed: 1, threshold: 0.08, rootMargin: '0px 0px -8% 0px' },

    // Cảnh riêng: để false là tắt
    scenes: {
      cau: { enabled: true, words: 'Ngàn năm một nhịp cầu duyên' },
      den: { enabled: true, words: 'Chạm để thả đèn chúc phúc', wishes: ['Trăm năm hạnh phúc', 'Bình an bên nhau', 'Sớm có tin vui', 'Đầu bạc răng long', 'Mãi yêu như ngày đầu', 'Vạn sự như ý'] },
      buom: false,   // đôi bướm cũ: đã thay bằng đôi hạc bay vào ở phần cô dâu chú rể
      phaoHoa: true, // pháo hoa trang kết
    },

    toss: { enabled: true, doubleTap: true, everySeconds: 25 },
    filmSeconds: 3,

    // Hạt rơi: cánh linh lan trắng, xanh non và nâu sepia
    falling: { type: 'tulips', colors: ['#ffffff', '#f8f0e2', '#ead9bc', '#c9a27a'], count: 16 },

    autoScroll: { enabled: true, pxPerSecond: 50, startAfter: 1200, resumeAfter: 2000 },
  },

  /* ---------- Điểm lấy nét [ngang, dọc] từ 0 đến 1, để ảnh không bị cắt mất mặt ---------- */
  focus: {
    'to-01.jpg': [0.45, 0.62],
    'to-02.jpg': [0.45, 0.25],
    'to-03.jpg': [0.5, 0.45],
    'to-04.jpg': [0.45, 0.3],
    'to-05.jpg': [0.55, 0.62],
    'to-06.jpg': [0.5, 0.5],
    'to-07.jpg': [0.5, 0.25],
    'to-08.jpg': [0.5, 0.48],
    'to-09.jpg': [0.5, 0.62],
    'to-10.jpg': [0.45, 0.35],
    'to-11.jpg': [0.5, 0.45],
    'to-groom.jpg': [0.55, 0.3],
    'to-bride.jpg': [0.4, 0.3],
  },
};
