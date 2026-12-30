/**
 * Sample directory. Every person here is invented so the interface has
 * something to show. Replace `lawyers` with real, verified profiles.
 */
export const areaIds = [
  "labour",
  "consumer",
  "family",
  "property",
  "business",
  "criminal",
] as const;

export type AreaId = (typeof areaIds)[number];
export type LanguageId = "mn" | "en" | "ru" | "ko" | "zh";
export type DayId = "mon" | "tue" | "wed" | "thu" | "fri";
export type Slot = { id: string; day: DayId; time: string };

export type Lawyer = {
  id: string;
  name: string;
  /** Letters carved into the seal. */
  initials: string;
  areas: AreaId[];
  city: "ulaanbaatar" | "darkhan" | "erdenet";
  years: number;
  languages: LanguageId[];
  /** Tugrik for a 30 minute consultation. */
  fee: number;
  about: string;
  slots: Slot[];
};

const slots = (...values: Array<[DayId, string]>): Slot[] =>
  values.map(([day, time]) => ({ id: `${day}-${time}`, day, time }));

export const lawyers: Lawyer[] = [
  {
    id: "nomin",
    name: "Б. Номин",
    initials: "БН",
    areas: ["labour", "consumer"],
    city: "ulaanbaatar",
    years: 11,
    languages: ["mn", "en"],
    fee: 80000,
    about:
      "Ажлаас халагдсан, цалин тэтгэмжээ аваагүй ажилтнуудад зөвлөж, ажил олгогчтой хийх хэлэлцээр болон шүүхийн шатанд төлөөлдөг.",
    slots: slots(["mon", "10:00"], ["mon", "14:30"], ["wed", "11:00"], ["thu", "16:00"]),
  },
  {
    id: "temuulen",
    name: "Г. Тэмүүлэн",
    initials: "ГТ",
    areas: ["property", "business"],
    city: "ulaanbaatar",
    years: 15,
    languages: ["mn", "en", "ru"],
    fee: 120000,
    about:
      "Түрээс, худалдах, худалдан авах гэрээг гарын үсэг зурахаас өмнө шалгаж, эрсдэлтэй заалтыг засаж өгдөг.",
    slots: slots(["tue", "09:30"], ["tue", "15:00"], ["fri", "11:30"]),
  },
  {
    id: "sarnai",
    name: "Д. Сарнай",
    initials: "ДС",
    areas: ["family"],
    city: "ulaanbaatar",
    years: 9,
    languages: ["mn", "ko"],
    fee: 70000,
    about:
      "Гэрлэлт цуцлах, хүүхдийн асрамж, тэтгэлгийн асуудлыг аль болох эвлэрлээр шийдвэрлэхэд тусалдаг.",
    slots: slots(["mon", "13:00"], ["wed", "10:00"], ["wed", "17:00"], ["fri", "09:30"]),
  },
  {
    id: "bilguun",
    name: "О. Билгүүн",
    initials: "ОБ",
    areas: ["consumer", "business"],
    city: "darkhan",
    years: 6,
    languages: ["mn", "en"],
    fee: 50000,
    about:
      "Доголдолтой бараа, хугацаандаа хүргээгүй захиалга, онлайн худалдааны маргаанаар хэрэглэгчид болон жижиг бизнест зөвлөдөг.",
    slots: slots(["tue", "11:00"], ["thu", "10:30"], ["thu", "14:00"]),
  },
  {
    id: "anujin",
    name: "Э. Анужин",
    initials: "ЭА",
    areas: ["labour", "family"],
    city: "erdenet",
    years: 8,
    languages: ["mn", "ru"],
    fee: 60000,
    about:
      "Хөдөлмөрийн гэрээ, ээлжийн хуваарь, жирэмсний болон хүүхэд асрах чөлөөтэй холбоотой асуудлаар зөвлөдөг.",
    slots: slots(["mon", "11:30"], ["tue", "16:30"], ["fri", "14:00"]),
  },
  {
    id: "enkhjin",
    name: "М. Энхжин",
    initials: "МЭ",
    areas: ["business", "labour"],
    city: "ulaanbaatar",
    years: 13,
    languages: ["mn", "en", "zh"],
    fee: 110000,
    about:
      "Компани байгуулах, хувь нийлүүлэгчдийн гэрээ, дотоод журам боловсруулах ажлаар гарааны бизнесүүдтэй ажилладаг.",
    slots: slots(["wed", "09:00"], ["wed", "15:30"], ["thu", "11:00"]),
  },
  {
    id: "dulguun",
    name: "Ц. Дөлгөөн",
    initials: "ЦД",
    areas: ["criminal"],
    city: "ulaanbaatar",
    years: 18,
    languages: ["mn", "ru"],
    fee: 150000,
    about:
      "Мөрдөн шалгах ажиллагааны эхний өдрөөс эхлэн сэжигтэн, хохирогчийн эрхийг хамгаалан оролцдог.",
    slots: slots(["mon", "09:00"], ["thu", "17:30"]),
  },
  {
    id: "undral",
    name: "Х. Үндрал",
    initials: "ХҮ",
    areas: ["property", "family"],
    city: "darkhan",
    years: 7,
    languages: ["mn"],
    fee: 55000,
    about:
      "Өв залгамжлал, орон сууцны өмчлөл, хамтран өмчлөгчдийн маргаанаар зөвлөж, баримт бичиг бүрдүүлэхэд тусалдаг.",
    slots: slots(["tue", "10:00"], ["wed", "13:30"], ["fri", "16:00"]),
  },
];

export const getLawyer = (id: string) => lawyers.find((lawyer) => lawyer.id === id);

export const isAreaId = (value: string | null): value is AreaId =>
  areaIds.includes(value as AreaId);
