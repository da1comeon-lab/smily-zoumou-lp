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

function maintenanceCount(cycleMonths: number): number {
  // 初回装着を0ヶ月目とし、初年度（12ヶ月未満）に発生するメンテナンス回数
  let count = 0;
  for (let k = 1; k * cycleMonths < 12; k += 1) count += 1;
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
    const count = maintenanceCount(cycleOptions[cycleIdx].months);
    const repairTotal = count * repairOptions[repairIdx].price;
    const additionTotal = additionOptions[additionIdx].times * ADDITION_UNIT_PRICE;
    const total = first + repairTotal + additionTotal;
    return { first, count, repairTotal, additionTotal, total, monthly: Math.round(total / 12) };
  }, [fittingIdx, cycleIdx, repairIdx, additionIdx]);

  const selectClass =
    "w-full rounded-xl border border-almond bg-white px-4 py-3 text-base font-bold text-walnut focus:outline-none focus:ring-4 focus:ring-sage/30";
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
          <dt>初回装着費用</dt>
          <dd className="font-bold text-walnut">{yen(result.first)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>リペア費用（年{result.count}回）</dt>
          <dd className="font-bold text-walnut">{yen(result.repairTotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>追加装着費用</dt>
          <dd className="font-bold text-walnut">{yen(result.additionTotal)}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-almond pt-3 text-base">
          <dt className="font-bold text-walnut">初年度の合計費用</dt>
          <dd className="font-serif text-xl font-bold text-walnut">{yen(result.total)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>月平均換算</dt>
          <dd className="font-bold text-walnut">約{yen(result.monthly)}</dd>
        </div>
      </dl>

      <p className="mt-5 text-xs leading-6 text-cocoa/85">
        ※必要な装着本数・メンテナンス頻度・リペア時間には個人差があります。表示金額はあくまで参考費用であり、実際の料金を保証するものではありません。追加装着とリペアはそれぞれ独立して計算しています。実際の施術内容によって料金が異なる場合があります。
      </p>
    </div>
  );
}
