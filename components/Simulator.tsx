"use client";

import { useMemo, useState } from "react";

const fittingOptions = [
  { count: "400本", price: 8000 },
  { count: "800本", price: 13000 },
  { count: "1,200本", price: 18000 },
  { count: "1,600本", price: 23000 },
  { count: "2,000本", price: 28000 }
];

const cycleOptions = [
  { label: "1ヶ月ごと", months: 1 },
  { label: "1.5ヶ月ごと", months: 1.5 },
  { label: "2ヶ月ごと", months: 2 }
];

const repairOptions = [
  { label: "1時間（4,000円）", price: 4000 },
  { label: "2時間（8,000円）", price: 8000 }
];

const additionOptions = [
  { label: "追加なし", times: 0 },
  { label: "年2回", times: 2 },
  { label: "年4回", times: 4 },
  { label: "年6回", times: 6 }
];

const ADDITION_UNIT_PRICE = 8000; // 1回400本追加の目安

// 初回装着を0ヶ月目とし、指定した年次（0始まり）の期間内に発生するメンテナンス回数。
// 初年度: 0〜12ヶ月未満 / 2年目: 12〜24ヶ月未満、というように年次ごとに数える。
function maintenanceCountInYear(cycleMonths: number, yearIndex: number): number {
  const start = yearIndex * 12;
  const end = start + 12;
  let count = 0;
  for (let k = 1; k * cycleMonths < end; k += 1) {
    if (k * cycleMonths >= start) count += 1;
  }
  return count;
}

const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;

export function Simulator() {
  const [fittingIdx, setFittingIdx] = useState(1); // 800本
  const [cycleIdx, setCycleIdx] = useState(2); // 2ヶ月ごと
  const [repairIdx, setRepairIdx] = useState(0); // 1時間
  const [additionIdx, setAdditionIdx] = useState(1); // 年2回

  const result = useMemo(() => {
    const first = fittingOptions[fittingIdx].price;
    const cycle = cycleOptions[cycleIdx].months;
    const repairPrice = repairOptions[repairIdx].price;
    const additionTotal = additionOptions[additionIdx].times * ADDITION_UNIT_PRICE;

    const count1 = maintenanceCountInYear(cycle, 0);
    const repairTotal1 = count1 * repairPrice;
    const total1 = first + repairTotal1 + additionTotal;

    const count2 = maintenanceCountInYear(cycle, 1);
    const repairTotal2 = count2 * repairPrice;
    const total2 = repairTotal2 + additionTotal;

    return {
      first,
      count1,
      repairTotal1,
      additionTotal,
      total1,
      monthly1: Math.round(total1 / 12),
      count2,
      repairTotal2,
      total2,
      monthly2: Math.round(total2 / 12)
    };
  }, [fittingIdx, cycleIdx, repairIdx, additionIdx]);

  const selectClass =
    "mt-2 min-h-[52px] w-full rounded-xl border border-almond bg-white px-4 py-3 text-base font-bold text-walnut focus:outline-none focus:ring-4 focus:ring-sage/30";
  const labelClass = "block text-sm font-bold text-cocoa";

  return (
    <div className="rounded-[1.75rem] border border-almond bg-white p-6 shadow-soft md:p-8" data-simulator>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          初回装着本数
          <select className={selectClass} value={fittingIdx} onChange={(e) => setFittingIdx(Number(e.target.value))}>
            {fittingOptions.map((o, i) => (
              <option key={o.count} value={i}>
                {o.count}：{yen(o.price)}
              </option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          メンテナンス周期
          <select className={selectClass} value={cycleIdx} onChange={(e) => setCycleIdx(Number(e.target.value))}>
            {cycleOptions.map((o, i) => (
              <option key={o.label} value={i}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          リペア時間（1回あたり）
          <select className={selectClass} value={repairIdx} onChange={(e) => setRepairIdx(Number(e.target.value))}>
            {repairOptions.map((o, i) => (
              <option key={o.label} value={i}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          年間追加装着（1回400本）
          <select className={selectClass} value={additionIdx} onChange={(e) => setAdditionIdx(Number(e.target.value))}>
            {additionOptions.map((o, i) => (
              <option key={o.label} value={i}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <dl className="mt-7 space-y-3 rounded-2xl bg-cream p-5 text-[15px] leading-7 text-cocoa">
        <div className="flex justify-between gap-4">
          <dt>初回装着費用（初年度のみ）</dt>
          <dd className="font-bold text-walnut">{yen(result.first)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>リペア費用（初年度・年{result.count1}回）</dt>
          <dd className="font-bold text-walnut">{yen(result.repairTotal1)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>追加装着費用（年{additionOptions[additionIdx].times}回）</dt>
          <dd className="font-bold text-walnut">{yen(result.additionTotal)}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-almond pt-3 text-base">
          <dt className="font-bold text-walnut">初年度の合計費用</dt>
          <dd className="font-serif text-xl font-bold text-walnut">{yen(result.total1)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>初年度の月平均換算</dt>
          <dd className="font-bold text-walnut">約{yen(result.monthly1)}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-almond pt-3">
          <dt>2年目以降のリペア費用（年{result.count2}回）</dt>
          <dd className="font-bold text-walnut">{yen(result.repairTotal2)}</dd>
        </div>
        <div className="flex justify-between gap-4 text-base">
          <dt className="font-bold text-walnut">2年目以降の年間維持費</dt>
          <dd className="font-serif text-xl font-bold text-walnut">{yen(result.total2)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>2年目以降の月平均換算</dt>
          <dd className="font-bold text-walnut">約{yen(result.monthly2)}</dd>
        </div>
      </dl>

      <p className="mt-5 text-sm leading-7 text-cocoa">
        表示金額は選択された条件に基づく参考費用です。必要な装着本数やメンテナンス周期、リペア時間は、お客様の髪の状態やご希望によって異なります。実際の費用を保証するものではありません。追加装着とリペアはそれぞれ独立して計算しています（セットメニューとの二重計上はありません）。
      </p>
    </div>
  );
}
