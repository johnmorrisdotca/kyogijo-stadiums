// The words of a judging assignment, in English and Japanese: what a mat is called, what the chart's columns are, and the sentences of the description and the table. A test holds the two languages to the same keys.
// Names and IDs are the caller's and are never translated.
import type { Language } from "./types.ts";

export interface JudgingWords {
  /** The name of a mat when the caller gives none, `{n}` its number. */
  mat: string;
  /** What a style is called on the plan, `{count}` the number of seats. */
  styleName: { kata: string; shiai: string };
  /** The chart: its heading, its columns, the word before an ID and what a seat with nobody in it says. */
  chart: { heading: string; seat: string; name: string; id: string; idLabel: string; vacant: string };
  /** The sentences of the title and the description. */
  say: { title: string; matsOne: string; matsMany: string; mat: string; seat: string; seatNoId: string; seatVacant: string; names: string; chartOnly: string; board: string; join: string };
  /** The table that says the same as the picture. */
  table: { caption: string; mat: string; seat: string; name: string; id: string };
  /** What the 3D view says of the seats' name cards. */
  turn: { standing: string; standingBadges: string; board: string };
}

export const JUDGING_WORDS: Record<Language, JudgingWords> = {
  en: {
    mat: "Mat {n}",
    styleName: { kata: "Kata, {count} judges", shiai: "Shiai, {count} officials" },
    chart: { heading: "Judging assignments", seat: "Seat", name: "Name", id: "ID", idLabel: "ID", vacant: "Not assigned" },
    say: {
      title: "Judging assignments: {style}, {mats}",
      matsOne: "1 mat",
      matsMany: "{n} mats",
      mat: "{label}: {seats}.",
      seat: "{seat} {name}, ID {id}",
      seatNoId: "{seat} {name}",
      seatVacant: "{seat} not assigned",
      names: "The names are in the seats where they fit, and in the chart of mat, seat, name and ID.",
      chartOnly: "The names are in the chart of mat, seat, name and ID.",
      board: "The officials are listed on a board at the side of the mat, each with the number of the seat, name and ID; the numbers are on the seats.",
      join: "; ",
    },
    table: { caption: "{title}", mat: "Mat", seat: "Seat", name: "Name", id: "ID" },
    turn: { standing: "A name card stands at each judge's seat, turned to face the eye, and the name of each mat stands over its judges' table.", standingBadges: "A numbered badge stands at each judge's seat, leaning back to face the eye, and the name of each mat stands over its judges' table.", board: "Mat" },
  },
  ja: {
    mat: "第{n}試合場",
    styleName: { kata: "形（{count}人制）", shiai: "試合（{count}人体制）" },
    chart: { heading: "審判員の配置", seat: "席", name: "氏名", id: "ID", idLabel: "ID", vacant: "未定" },
    say: {
      title: "審判員の配置：{style}、{mats}",
      matsOne: "試合場1面",
      matsMany: "試合場{n}面",
      mat: "{label}：{seats}。",
      seat: "{seat}は{name}（ID {id}）",
      seatNoId: "{seat}は{name}",
      seatVacant: "{seat}は未定",
      names: "氏名は、席に収まる場合は各席の中に表示し、試合場・席・氏名・IDの一覧表にも載せています。",
      chartOnly: "氏名は、試合場・席・氏名・IDの一覧表に載せています。",
      board: "審判員は、席の番号・氏名・IDとともに試合場の横の表示板に載せ、席の番号は各席に表示しています。",
      join: "、",
    },
    table: { caption: "{title}", mat: "試合場", seat: "席", name: "氏名", id: "ID" },
    turn: { standing: "各審判員の席に名札を置き、見ている方向に向くようにしています。各試合場の名前は審判員席の上に掲げています。", standingBadges: "各審判員の席に番号の丸い札を置き、見ている方向に向くようにしています。各試合場の名前は審判員席の上に掲げています。", board: "試合場" },
  },
  fr: {
    mat: "Tapis {n}",
    styleName: { kata: "Kata, {count} juges", shiai: "Shiai, {count} officiels" },
    chart: { heading: "Affectation des juges", seat: "Siège", name: "Nom", id: "ID", idLabel: "ID", vacant: "Non affecté" },
    say: {
      title: "Affectation des juges\u00a0: {style}, {mats}",
      matsOne: "1 tapis",
      matsMany: "{n} tapis",
      mat: "{label}\u00a0: {seats}.",
      seat: "{seat}\u00a0: {name}, ID {id}",
      seatNoId: "{seat}\u00a0: {name}",
      seatVacant: "{seat}\u00a0: non affecté",
      names: "Les noms sont dans les sièges quand ils y tiennent, et dans le tableau des tapis, sièges, noms et ID.",
      chartOnly: "Les noms sont dans le tableau des tapis, sièges, noms et ID.",
      board: "Les officiels sont inscrits sur un tableau à côté du tapis, chacun avec le numéro de son siège, son nom et son ID; les numéros sont sur les sièges.",
      join: "; ",
    },
    table: { caption: "{title}", mat: "Tapis", seat: "Siège", name: "Nom", id: "ID" },
    turn: { standing: "Un carton de nom se dresse à chaque siège de juge, tourné vers la caméra, et le nom de chaque tapis se dresse au-dessus de sa table des juges.", standingBadges: "Un insigne numéroté se dresse à chaque siège de juge, penché vers l'arrière, face à la caméra, et le nom de chaque tapis se dresse au-dessus de sa table des juges.", board: "Tapis" },
  },
};
