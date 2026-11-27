"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

const houses = [
  {
    id: "house5",
    name: "บ้านภาวนา",
    subtitle: "PHAWANA",
    x: 76,
    y: 20,
  },
  {
    id: "house4",
    name: "บ้านเพื่อน",
    subtitle: "BAN PHUEAN",
    x: 60,
    y: 40,
  },
  {
    id: "house6",
    name: "บ้านกระท่อมวิถี",
    subtitle: "WOODY CABIN",
    x: 22,
    y: 50,
  },
  {
    id: "house1",
    name: "บ้านสวนวิถี",
    subtitle: "COUNTRYSIDE HOME",
    x: 57,
    y: 70,
  },
  {
    id: "house2",
    name: "บ้านพักใจ",
    subtitle: "MIND RETREAT",
    x: 76,
    y: 56,
  },
  {
    id: "house3",
    name: "บ้านอุ่นใจ",
    subtitle: "WARM HOME",
    x: 83,
    y: 75,
  },
];

export default function RoomsPage() {
  const router = useRouter();

  const [selectedHouse, setSelectedHouse] = useState<
    (typeof houses)[number] | null
  >(null);

  const handleSelectHouse = (
    house: (typeof houses)[number]
  ) => {
    if (selectedHouse) return;

    setSelectedHouse(house);

    setTimeout(() => {
      router.push(`/rooms/${house.id}`);
    }, 650);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-950 via-green-900 to-stone-950 px-4 py-10 sm:px-6">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8 text-center">

          <p className="mb-3 text-sm tracking-[0.35em] text-green-300">
            LAKLAI VIEW • NAN
          </p>

          <h1 className="text-3xl font-bold text-amber-100 sm:text-5xl">
            เลือกบ้านพักของคุณ
          </h1>

          <p className="mt-4 text-sm leading-7 text-green-100 sm:text-base">
            สำรวจพื้นที่พักผ่อนของเราผ่านแผนผัง 3 มิติ
            <br />
            แตะบ้านที่คุณสนใจเพื่อดูรายละเอียด
          </p>

        </div>

        {/* 3D MAP */}
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-amber-200/20 bg-black shadow-2xl">

          <div
            className="relative aspect-[16/9] w-full transition-transform duration-700 ease-in-out"
            style={{
              transform: selectedHouse ? "scale(1.8)" : "scale(1)",
              transformOrigin: selectedHouse
                ? `${selectedHouse.x}% ${selectedHouse.y}%`
                : "center",
            }}
          >

            <Image
              src="/images/site-map/laklai-3d-map.webp"
              alt="แผนผัง 3 มิติ หลักลาย View วิถีบ้านป่า"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
            />

            {/* HOUSE HOTSPOTS */}
{houses.map((house) => (
  <button
    key={house.id}
    type="button"
    onClick={() => handleSelectHouse(house)}
    disabled={selectedHouse !== null}
    aria-label={`ดูรายละเอียด${house.name}`}
    title={house.name}
    style={{
      left: `${house.x}%`,
      top: `${house.y}%`,
    }}
    className={`absolute z-10 h-[18%] w-[14%] -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 border-transparent bg-transparent transition-all duration-300 hover:border-amber-300/70 hover:bg-amber-200/10 focus-visible:border-amber-300 ${
      selectedHouse?.id === house.id
        ? "border-amber-300/80 bg-amber-200/10"
        : ""
    }`}
  >
    <span className="sr-only">{house.name}</span>
  </button>
))}

          </div>

          {/* SELECTED HOUSE MESSAGE */}
          {selectedHouse && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/30">

              <div className="rounded-2xl border border-amber-200/40 bg-stone-950/90 px-8 py-6 text-center shadow-2xl">

                <p className="text-sm text-green-300">
                  LAKLAI VIEW
                </p>

                <h2 className="mt-2 text-2xl font-bold text-amber-100">
                  {selectedHouse.name}
                </h2>

                <p className="mt-3 text-sm text-white">
                  กำลังเข้าสู่หน้ารายละเอียดบ้านพัก...
                </p>

              </div>

            </div>
          )}

        </div>

{/* =====================================================
    REAL LOCATION GALLERY
===================================================== */}

<section className="mt-16 mb-12">

  {/* SECTION HEADER */}
  <div className="mb-8 text-center">

    <p className="mb-3 text-xs font-semibold tracking-[0.35em] text-green-300">
      BEYOND THE MAP • THE REAL LAKLAI VIEW
    </p>

    <h2 className="text-3xl font-bold text-amber-100 sm:text-4xl">
      สัมผัสหลักลายวิวจากสถานที่จริง
    </h2>

    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-green-100/80 sm:text-base">
      มากกว่าการพักผ่อน คือการได้สัมผัสธรรมชาติ
      วิวภูเขา ถนนคดเคี้ยว และบรรยากาศของวิถีบ้านป่า
      ที่รอให้คุณมาสัมผัสด้วยตัวเอง
    </p>

  </div>

  {/* REAL PHOTOS */}
  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

    {/* REAL VIEW 1 */}
    <div className="group overflow-hidden rounded-3xl border border-amber-200/20 bg-stone-900 shadow-2xl">

      <div className="relative aspect-[3/2] overflow-hidden bg-stone-950">

        <Image
          src="/images/site-map/real-view-1.jpg"
          alt="ภาพมุมสูงของหลักลายวิวและบ้านพักท่ามกลางธรรมชาติ"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain"
        />

      </div>

      <div className="p-5">

        <h3 className="text-lg font-bold text-amber-100">
          พื้นที่พักผ่อนท่ามกลางขุนเขา
        </h3>

        <p className="mt-2 text-sm leading-7 text-green-100/70">
          มองเห็นพื้นที่บ้านพักที่ซ่อนตัวอยู่ท่ามกลางผืนป่า
          และธรรมชาติของหลักลายวิว
        </p>

      </div>

    </div>

    {/* REAL VIEW 2 */}
    <div className="group overflow-hidden rounded-3xl border border-amber-200/20 bg-stone-900 shadow-2xl">

      <div className="relative aspect-[3/2] overflow-hidden bg-stone-950">

        <Image
          src="/images/site-map/real-view-2.jpg"
          alt="วิวภูเขาและถนนคดเคี้ยวบริเวณหลักลายวิว จังหวัดน่าน"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain"
        />

      </div>

      <div className="p-5">

        <h3 className="text-lg font-bold text-amber-100">
          วิวภูเขาและเส้นทางแห่งธรรมชาติ
        </h3>

        <p className="mt-2 text-sm leading-7 text-green-100/70">
          ถนนคดเคี้ยวผ่านแนวภูเขาและผืนป่า
          สะท้อนเสน่ห์ของการเดินทางสู่ธรรมชาติ
        </p>

      </div>

    </div>

  </div>

</section>

        {/* INSTRUCTION */}
        <div className="mt-7 text-center">

          <p className="text-sm text-green-100/80">
            👆 แตะชื่อบ้านบนแผนผังเพื่อสำรวจบ้านพักแต่ละหลัง
          </p>

          <button
            type="button"
            onClick={() => router.push("/")}
            className="mt-6 rounded-full border border-white/20 px-6 py-3 text-sm text-white transition hover:bg-white/10"
          >
            ← กลับหน้าหลัก
          </button>

        </div>

      </div>

    </main>
  );
}