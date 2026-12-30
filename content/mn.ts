import type { AreaId, DayId, LanguageId, Lawyer } from "@/lib/lawyers";

const number = new Intl.NumberFormat("mn-MN", { maximumFractionDigits: 0 });

/** All interface copy. A second language is another file with this shape. */
export const t = {
  brand: "Номч",
  meta: {
    title: "Номч: хуулийн асуултад энгийн хариулт",
    description:
      "Хуулийн асуултаа энгийн үгээр асууж, аль хуулийн ямар заалтад үндэслэснийг хараад, шаардлагатай бол хуульчтай холбогдоорой.",
    ask: "Асуулт асуух",
    lawyers: "Хуульчид",
  },
  skip: "Үндсэн хэсэг рүү очих",
  nav: { label: "Үндсэн цэс", home: "Номч, нүүр хуудас", ask: "Асуух", lawyers: "Хуульчид" },
  composer: {
    label: "Таны асуулт",
    placeholder: "Юу болсныг энгийнээр бичээрэй",
    submit: "Асуух",
  },
  home: {
    title: "Хуулийн асуултаа энгийн үгээр асуу",
    lead: "Номч хариултаа хуулийн ямар заалтад үндэслэснээ хамт харуулна. Хүний зөвлөгөө хэрэгтэй бол тэндээсээ хуульч сонгоно.",
    samples: "Жишээ асуулт",
    exampleTitle: "Хариулт бүрт хэн юу хэлснийг өнгөөр нь ялгана",
    exampleLead:
      "Цэнхэр нь Номчийн тайлбар, шар нь хуулийн заалт, улаан нь хуульч. Хариултын дугаар дээр дарж холбогдох заалтыг нь олоорой.",
    lawyersTitle: "Хэрэг тань ээдрээтэй бол хуульчаас асуу",
    lawyersLead: "Чиглэл, үнэ, сул цагийг нь хараад өөрөө сонгоно.",
    allLawyers: "Бүх хуульчийг харах",
  },
  ask: {
    title: "Юу болсон бэ?",
    lead: "Хэзээ, хэнтэй, юу тохиролцсоноо бичвэл хариулт илүү оновчтой болно.",
    conversation: "Асуулт, хариулт",
    you: "Таны асуулт",
    searching: "Холбогдох хуулийн заалтыг хайж байна",
    ready: "Хариулт бэлэн боллоо",
    startOver: "Шинээр эхлэх",
    unavailableTitle: "Энэ асуултад одоохондоо хариулж чадахгүй",
    unavailable:
      "Туршилтын хувилбар зөвхөн доорх жишээ асуултуудад хариулна. Өөр асуудлаар хуульчаас асуугаарай.",
    findLawyer: "Хуульч хайх",
    failedTitle: "Хариулт ирсэнгүй",
    failed: "Интернэт холболтоо шалгаад дахин асуугаарай. Таны асуулт хэвээр байгаа.",
    retry: "Дахин асуух",
  },
  answer: {
    explanation: "Номчийн тайлбар",
    law: "Хуулийн заалт",
    summaryNote: "Заалтыг товчилж бичсэн.",
    original: "Эх бичвэрийг legalinfo.mn-ээс унших",
    showRef: (ref: string) => `${ref} дэх заалтыг харуулах`,
    lawyer: "Хуульч",
    lawyerPrompt: "Өөрийн нөхцөл дээрээ хуульчаар нягтлуулах уу?",
    choose: "Хуульч сонгох",
  },
  lawyers: {
    title: "Хуульчид",
    lead: "Асуудлынхаа чиглэлийг сонгоод үнэ, туршлага, сул цагийг нь харьцуулаарай.",
    filter: "Чиглэлээр шүүх",
    results: "Хуульчдын жагсаалт",
    all: "Бүгд",
    count: (n: number) => `${number.format(n)} хуульч`,
    years: (n: number) => `${number.format(n)} жил ажилласан`,
    fee: (n: number) => `${number.format(n)} ₮`,
    feeUnit: "30 минут",
    next: "Ойрын сул цаг",
    sample: "Энд байгаа хуульчид зохиомол жишээ. Бодит хүн биш.",
  },
  profile: {
    back: "Бүх хуульч",
    about: "Юугаар тусалдаг вэ",
    areas: "Чиглэл",
    languages: "Хэл",
    city: "Байршил",
    experience: "Туршлага",
    book: "Цаг сонгох",
    slots: "Сул цаг",
    note: "Асуудлаа товч бичих",
    notePlaceholder: "Хуульч уулзалтын өмнө уншина",
    submit: "Цаг захиалах",
    submitHint: "Эхлээд цагаа сонгоно уу.",
    doneTitle: "Цаг сонгогдлоо",
    doneDemo: "Туршилтын хувилбар тул хүсэлт хуульчид илгээгдээгүй, төлбөр аваагүй.",
    change: "Өөр цаг сонгох",
    notFound: "Ийм хуульч олдсонгүй",
    notFoundLead: "Холбоос хуучирсан байж магадгүй. Жагсаалтаас дахин хайгаарай.",
  },
  footer: {
    disclaimer:
      "Номчийн тайлбар нь ерөнхий мэдээлэл бөгөөд хуульчийн албан ёсны зөвлөгөөг орлохгүй.",
    demo: "Туршилтын хувилбар: хариулт, хуульчдын мэдээлэл жишээ болно.",
  },
  areas: {
    labour: "Хөдөлмөр",
    consumer: "Хэрэглэгч",
    family: "Гэр бүл",
    property: "Үл хөдлөх",
    business: "Бизнес",
    criminal: "Эрүү",
  } satisfies Record<AreaId, string>,
  languages: {
    mn: "Монгол",
    en: "Англи",
    ru: "Орос",
    ko: "Солонгос",
    zh: "Хятад",
  } satisfies Record<LanguageId, string>,
  days: {
    mon: "Даваа",
    tue: "Мягмар",
    wed: "Лхагва",
    thu: "Пүрэв",
    fri: "Баасан",
  } satisfies Record<DayId, string>,
  cities: {
    ulaanbaatar: "Улаанбаатар",
    darkhan: "Дархан",
    erdenet: "Эрдэнэт",
  } satisfies Record<Lawyer["city"], string>,
};

export const list = (items: string[]) => items.join(", ");
