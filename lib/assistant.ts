import type { AreaId } from "./lawyers";

export type Provision = {
  /** Paragraph number as printed in the law, for example "79.2". */
  ref: string;
  /** Plain summary of the paragraph, not the official wording. */
  summary: string;
};

export type Answer = {
  kind: "answer";
  area: AreaId;
  lead: string;
  points: Array<{ text: string; ref: string }>;
  law: { title: string; url: string; provisions: Provision[] };
};

export type Reply = Answer | { kind: "unavailable" };

export const LABOUR_LAW = {
  title: "Хөдөлмөрийн тухай хууль",
  url: "https://legalinfo.mn/mn/detail/16230709635751",
};
export const CONSUMER_LAW = {
  title: "Хэрэглэгчийн эрхийг хамгаалах тухай хууль",
  url: "https://legalinfo.mn/mn/detail/551",
};

export type Sample = { id: string; question: string; match: RegExp; answer: Answer };

/**
 * Sample answers. The paragraph numbers and summaries were read from
 * legalinfo.mn, but a lawyer should review them before launch.
 */
export const samples: Sample[] = [
  {
    id: "severance",
    question: "Орон тоо цөөрүүлж намайг халлаа. Тэтгэмж авах уу?",
    match: /хал(лаа|сан|агд|ж|ах)|тэтгэмж|орон тоо|цомхот/i,
    answer: {
      kind: "answer",
      area: "labour",
      lead: "Тийм. 6 сар ба түүнээс дээш ажилласан бол ажил олгогч танд нэг удаагийн тэтгэмж олгоно.",
      points: [
        {
          text: "Орон тоо хасах нь ажил олгогч гэрээ цуцалж болох үндэслэлд багтдаг.",
          ref: "80.1.1",
        },
        {
          text: "Танд 30-аас доошгүй хоногийн өмнө бичгээр эсвэл цахимаар мэдэгдсэн байх ёстой.",
          ref: "80.4",
        },
        {
          text: "Тэтгэмжийн хэмжээ ажилласан хугацаанаас хамаарч 1–4 ба түүнээс дээш сарын үндсэн цалин байна.",
          ref: "82.1",
        },
      ],
      law: {
        ...LABOUR_LAW,
        provisions: [
          {
            ref: "80.1.1",
            summary:
              "Аж ахуйн нэгж, салбар, нэгж татан буугдсан, ажлын байр, орон тоо хасагдсан бол ажил олгогч цуцалж болно.",
          },
          {
            ref: "80.4",
            summary: "Ажил олгогч 30-аас доошгүй хоногийн өмнө бичгээр эсвэл цахимаар мэдэгдэнэ.",
          },
          {
            ref: "82.1",
            summary:
              "6 сараас 2 жил бол 1, 2–5 жил бол 2, 5–10 жил бол 3, 10-аас дээш жил бол 4 ба түүнээс дээш сарын үндсэн цалинтай тэнцэх тэтгэмж.",
          },
        ],
      },
    },
  },
  {
    id: "resign",
    question: "Ажлаасаа гарах бол хэд хоногийн өмнө мэдэгдэх вэ?",
    match: /ажлаас(аа)? гар|өргөдөл|ажлаа орхи/i,
    answer: {
      kind: "answer",
      area: "labour",
      lead: "Мэдэгдлээ өгснөөс хойш 30 хоногийн дараа ажлаа орхиж болно.",
      points: [
        { text: "Гэрээгээ өөрийн санаачилгаар цуцлах эрх танд бий.", ref: "79.1" },
        {
          text: "Мэдэгдлээ бичгээр эсвэл цахимаар өгч, өгсөн огноогоо баталгаажуулж үлдээгээрэй.",
          ref: "79.2",
        },
        { text: "Эрт гарах бол ажил олгогчтойгоо тохирч хугацааг богиносгоно.", ref: "79.3" },
      ],
      law: {
        ...LABOUR_LAW,
        provisions: [
          {
            ref: "79.1",
            summary: "Ажилтан хөдөлмөр эрхлэлтийн харилцааг өөрийн санаачилгаар цуцлах эрхтэй.",
          },
          {
            ref: "79.2",
            summary: "Мэдэгдсэнээс хойш 30 хоног өнгөрвөл ажилтан ажлын байраа орхих эрхтэй.",
          },
          { ref: "79.3", summary: "Талууд тохиролцож энэ хугацааг богиносгож болно." },
        ],
      },
    },
  },
  {
    id: "refund",
    question: "Гэмтэлтэй бараа авчихлаа. Мөнгөө буцааж авч болох уу?",
    match: /бараа|дэлгүүр|доголдол|буцаа(ж|лт)|гэмтэлтэй/i,
    answer: {
      kind: "answer",
      area: "consumer",
      lead: "Болно. Доголдолтой барааг солиулах, эсвэл буцааж өгөөд үнийг нь авах эрхтэй.",
      points: [
        {
          text: "Солиулах уу, мөнгөө авах уу гэдгээ та өөрөө сонгож шаардана.",
          ref: "6.3.4",
        },
        {
          text: "Чанарын шаардлага хангаагүй барааг худалдагч буцаан авч, үнийг нь олгох үүрэгтэй.",
          ref: "12.5",
        },
      ],
      law: {
        ...CONSUMER_LAW,
        provisions: [
          {
            ref: "6.3.4",
            summary:
              "Хэрэглэгч доголдолтой барааг доголдолгүй бараагаар солиулах, эсвэл буцаан өгч үнийг авахаар шаардаж болно.",
          },
          {
            ref: "12.5",
            summary:
              "Чанарын шаардлага хангаагүй барааг үйлдвэрлэгч, худалдагч хэрэглэгчийн шаардлагаар буцаан авч, үнийг олгоно.",
          },
        ],
      },
    },
  },
];

/**
 * The only place the interface talks to the assistant. Swap the body for a
 * call to the real service and keep the return type.
 */
export async function askAssistant(question: string): Promise<Reply> {
  await new Promise((resolve) => setTimeout(resolve, 1600));
  const text = question.trim();
  const sample =
    samples.find((item) => item.question === text) ?? samples.find((item) => item.match.test(text));
  return sample?.answer ?? { kind: "unavailable" };
}
