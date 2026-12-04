export const rooms = [
  {
    id: "house1",
    title: "บ้านสวนวิถี",
    subtitle: "Countryside Lifestyle Home",
    description:
      "บ้านพักท่ามกลางธรรมชาติ พร้อมวิวภูเขาและสระน้ำแร่ธรรมชาติไว้แช่ส่วนตัว",
    cover: "/images/house1/01.jpg",

    images: Array.from({ length: 31 }, (_, i) => {
      const number = String(i + 1).padStart(2, "0");
      return `/images/house1/${number}.jpg`;
    }),

    videos: [
      "/images/house1/32.mp4",
      "/images/house1/33.mp4",
    ],

    pricing: {
      weekday: 1849,
      originalWeekday: 2390,
      holiday: 2099,
      originalHoliday: 2690,
      discountLabel: "ประหยัด 400 บาท",

      // ราคาพิเศษเดือนตุลาคม 2569
      datePricing: [
        {
          startDate: "2026-10-09",
          endDate: "2026-10-13",
          price: 1949,
          label: "ราคาพิเศษ 9–13 ตุลาคม 2569",
        },
        {
          startDate: "2026-10-21",
          endDate: "2026-10-23",
          price: 1949,
          label: "ราคาพิเศษ 21–23 ตุลาคม 2569",
        },

        // ราคาพิเศษเดือนธันวาคม 2569
        {
          startDate: "2026-12-04",
          endDate: "2026-12-04",
          price: 1949,
          label: "ราคาพิเศษ 4 ธันวาคม 2569",
        },
        {
          startDate: "2026-12-08",
          endDate: "2026-12-09",
          price: 1949,
          label: "ราคาพิเศษ 8–9 ธันวาคม 2569",
        },
        {
          startDate: "2026-12-11",
          endDate: "2026-12-11",
          price: 1949,
          label: "ราคาพิเศษ 11 ธันวาคม 2569",
        },
        {
  startDate: "2026-12-28",
  endDate: "2027-01-02",
  price: 2299,
  label: "ราคาพิเศษ 28 ธันวาคม 2569 – 2 มกราคม 2570",
},
      ],
    },

    defaultGuests: 2,
    maxGuests: 3,
    extraAdultPrice: 500,
    extraChildBedPrice: 350,
    extraBed: "ที่นอน 3 ฟุต",
    freeChildAge: 8,
  },

  {
    id: "house2",
    title: "บ้านพักใจ",
    subtitle: "Mind Retreat",
    description:
      "บ้านพักสำหรับการพักผ่อนอย่างแท้จริง เงียบสงบ เป็นส่วนตัว พร้อมวิวภูเขาและสระน้ำแร่ธรรมชาติ",
    cover: "/images/house2/01.jpg",

    images: Array.from({ length: 29 }, (_, i) => {
      const number = String(i + 1).padStart(2, "0");
      return `/images/house2/${number}.jpg`;
    }),

    videos: [
      "/images/house2/30.mp4",
    ],

    pricing: {
      weekday: 1849,
      originalWeekday: 2390,
      holiday: 2099,
      originalHoliday: 2690,
      discountLabel: "ประหยัด 400 บาท",

      // ราคาพิเศษเดือนตุลาคม 2569
      datePricing: [
        {
          startDate: "2026-10-09",
          endDate: "2026-10-13",
          price: 1949,
          label: "ราคาพิเศษ 9–13 ตุลาคม 2569",
        },
        {
          startDate: "2026-10-21",
          endDate: "2026-10-23",
          price: 1949,
          label: "ราคาพิเศษ 21–23 ตุลาคม 2569",
        },

        // ราคาพิเศษเดือนธันวาคม 2569
        {
          startDate: "2026-12-04",
          endDate: "2026-12-04",
          price: 1949,
          label: "ราคาพิเศษ 4 ธันวาคม 2569",
        },
        {
          startDate: "2026-12-08",
          endDate: "2026-12-09",
          price: 1949,
          label: "ราคาพิเศษ 8–9 ธันวาคม 2569",
        },
        {
          startDate: "2026-12-11",
          endDate: "2026-12-11",
          price: 1949,
          label: "ราคาพิเศษ 11 ธันวาคม 2569",
        },
        {
  startDate: "2026-12-28",
  endDate: "2027-01-02",
  price: 2299,
  label: "ราคาพิเศษ 28 ธันวาคม 2569 – 2 มกราคม 2570",
},
      ],
    },

    defaultGuests: 2,
    maxGuests: 3,
    extraAdultPrice: 500,
    extraChildBedPrice: 350,
    extraBed: "ที่นอน 3 ฟุต",
    freeChildAge: 8,
  },

  {
    id: "house3",
    title: "บ้านอุ่นใจ",
    subtitle: "Cozy Escape",
    description:
      "บ้านพักวิวภูเขา พร้อมสระน้ำแร่ธรรมชาติ และมุมพักผ่อนส่วนตัว",
    cover: "/images/house3/01.jpg",

    images: Array.from({ length: 28 }, (_, i) => {
      const number = String(i + 1).padStart(2, "0");
      return `/images/house3/${number}.jpg`;
    }),

    videos: [
      "/images/house3/29.mp4",
      "/images/house3/30.mp4",
      "/images/house3/31.mp4",
    ],

    pricing: {
      weekday: 1899,
      originalWeekday: 2500,
      holiday: 2149,
      originalHoliday: 2790,
      discountLabel: "ประหยัด 400 บาท",

      // ราคาพิเศษเดือนตุลาคม 2569
      datePricing: [
        {
          startDate: "2026-10-09",
          endDate: "2026-10-13",
          price: 1990,
          label: "ราคาพิเศษ 9–13 ตุลาคม 2569",
        },
        {
          startDate: "2026-10-20",
          endDate: "2026-10-23",
          price: 1990,
          label: "ราคาพิเศษ 20–23 ตุลาคม 2569",
        },

        // ราคาพิเศษเดือนธันวาคม 2569
        {
          startDate: "2026-12-04",
          endDate: "2026-12-04",
          price: 1990,
          label: "ราคาพิเศษ 4 ธันวาคม 2569",
        },
        {
          startDate: "2026-12-08",
          endDate: "2026-12-09",
          price: 1990,
          label: "ราคาพิเศษ 8–9 ธันวาคม 2569",
        },
        {
          startDate: "2026-12-11",
          endDate: "2026-12-11",
          price: 1990,
          label: "ราคาพิเศษ 11 ธันวาคม 2569",
        },
        {
  startDate: "2026-12-28",
  endDate: "2027-01-02",
  price: 2349,
  label: "ราคาพิเศษ 28 ธันวาคม 2569 – 2 มกราคม 2570",
},
      ],
    },

    defaultGuests: 2,
    maxGuests: 3,
    extraAdultPrice: 500,
    extraChildBedPrice: 350,
    extraBed: "ที่นอน 3 ฟุต",
    freeChildAge: 8,
  },

  {
    id: "house4",
title: "บ้านเพื่อน",
subtitle: "BAN PHUEAN | FRIEND'S HOUSE",
    description:
      "บ้านพักที่ให้ความรู้สึกอบอุ่นเหมือนได้มานอนบ้านเพื่อน พักผ่อนอย่างเรียบง่ายและเป็นกันเอง Feel Like Staying at a Friend's Home",
    cover: "/images/house4/01.jpg",

    images: Array.from({ length: 23 }, (_, i) => {
      const number = String(i + 1).padStart(2, "0");
      return `/images/house4/${number}.jpg`;
    }),

    videos: [],

    pricing: {
      weekday: 1614,
      originalWeekday: 2100,
      holiday: 1869,
      originalHoliday: 2290,
      discountLabel: "ประหยัด 400 บาท",

      // ราคาพิเศษเดือนตุลาคม 2569
      datePricing: [
        {
          startDate: "2026-10-09",
          endDate: "2026-10-13",
          price: 1759,
          label: "ราคาพิเศษ 9–13 ตุลาคม 2569",
        },
        {
          startDate: "2026-10-21",
          endDate: "2026-10-23",
          price: 1759,
          label: "ราคาพิเศษ 21–23 ตุลาคม 2569",
        },

        // ราคาพิเศษเดือนธันวาคม 2569
        {
          startDate: "2026-12-04",
          endDate: "2026-12-04",
          price: 1790,
          label: "ราคาพิเศษ 4 ธันวาคม 2569",
        },
        {
          startDate: "2026-12-08",
          endDate: "2026-12-09",
          price: 1790,
          label: "ราคาพิเศษ 8–9 ธันวาคม 2569",
        },
        {
          startDate: "2026-12-11",
          endDate: "2026-12-11",
          price: 1790,
          label: "ราคาพิเศษ 11 ธันวาคม 2569",
        },
        {
  startDate: "2026-12-28",
  endDate: "2027-01-02",
  price: 1900,
  label: "ราคาพิเศษ 28 ธันวาคม 2569 – 2 มกราคม 2570",
},
      ],
    },

    defaultGuests: 2,
    maxGuests: 5,
    extraAdultPrice: 500,
    extraChildBedPrice: 350,
    extraBed: "โซฟาเบด 6 ฟุต",
    freeChildAge: 8,
  },
{
  id: "house5",
  title: "บ้านภาวนา",
  subtitle: "PHAWANA | THE NATURE WAY RETREAT",
  description:
    "บ้านพักหลังใหญ่ท่ามกลางธรรมชาติ ให้คุณได้พักผ่อนอย่างเป็นส่วนตัว พร้อมพื้นที่สำหรับทำอาหารและใช้เวลาร่วมกันท่ามกลางบรรยากาศบ้านป่า มีห้องนอน ห้องน้ำ และห้องครัวพร้อมอุปกรณ์ทำอาหารครบครัน",

  cover: "/images/phawana/01.jpg",

  images: [
  ...Array.from({ length: 29 }, (_, i) => {
    const number = String(i + 1).padStart(2, "0");
    return `/images/phawana/${number}.jpg`;
  }),

  "/images/phawana/36.jpg",
  "/images/phawana/37.jpg",
  "/images/phawana/38.jpg",
  "/images/phawana/39.jpg",
],

  videos: Array.from({ length: 6 }, (_, i) => {
    const number = String(i + 30).padStart(2, "0");
    return `/images/phawana/${number}.mp4`;
  }),

  pricing: {
    // ราคาพื้นฐานสำหรับผู้เข้าพัก 2 คน
    weekday: 2200,
    originalWeekday: 2200,
    holiday: 2500,
    originalHoliday: 2500,
    discountLabel: "",

    datePricing: [],

    // ราคาตามจำนวนผู้เข้าพัก
    guestPrices: {
      weekday: {
        1: 1500,
        2: 2200,
        3: 2800,
        4: 3400,
        5: 4200,
        6: 4600,
      },
      holiday: {
        1: 1600,
        2: 2500,
        3: 3100,
        4: 3699,
        5: 4500,
        6: 4900,
      },
    },
  },

  // ส่วนลดคืนที่ 2
secondNightDiscount: 300,

  defaultGuests: 2,
  maxGuests: 7,
  extraAdultPrice: 0,
  extraChildBedPrice: 0,
  extraBed: "",
  freeChildAge: 9,
},
{
  id: "house6",
  title: "บ้านกระท่อมวิถี",
  subtitle: "WOODY CABIN HIDEAWAY",
  description:
    "กระท่อมไม้ส่วนตัวที่โอบล้อมด้วยธรรมชาติ เหมาะสำหรับสองคนที่ต้องการหลีกหนีความวุ่นวาย พักผ่อนอย่างเป็นส่วนตัว มีระเบียงขนาดใหญ่สำหรับนั่งเล่น รับประทานอาหาร ชมวิวภูเขา และจิบกาแฟท่ามกลางธรรมชาติ",

  cover: "/images/woody-cabin/01.jpg",

  images: Array.from({ length: 14 }, (_, i) => {
    const number = String(i + 1).padStart(2, "0");
    return `/images/woody-cabin/${number}.jpg`;
  }),

  videos: [
    "/images/woody-cabin/15.mp4",
    "/images/woody-cabin/16.mp4",
  ],

  pricing: {
    weekday: 1200,
    originalWeekday: 1200,
    holiday: 1450,
    originalHoliday: 1450,
    discountLabel: "",
    datePricing: [],
  },

  defaultGuests: 2,
  maxGuests: 3,
  extraAdultPrice: 0,
  extraChildBedPrice: 0,
  extraBed: "",
  freeChildAge: 9,
},
];