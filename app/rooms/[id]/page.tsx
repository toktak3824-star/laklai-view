import type { Metadata } from "next";
import { rooms } from "@/data/rooms";
import { notFound } from "next/navigation";
import BookingForm from "@/components/BookingForm";
import RoomDetailGallery from "@/components/RoomDetailGallery";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const BASE_URL = "https://laklaiview.com";

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { id } = await params;

  const room = rooms.find((r) => r.id === id);

  if (!room) {
    return {
      title: "ไม่พบห้องพัก | Laklai View",
    };
  }

  const title = `${room.title} | Laklai View ที่พักปัว จังหวัดน่าน`;

  const description =
    `${room.description} ` +
    `ที่พักส่วนตัวท่ามกลางธรรมชาติ วิวภูเขา ใกล้ถนนเลข 3 ` +
    `เดินทางต่อไปบ่อเกลือ จังหวัดน่านได้สะดวก`;

  return {
    title,
    description,

    keywords: [
      room.title,
      "Laklai View",
      "หลักลาย View",
      "ที่พักปัว",
      "ที่พักจังหวัดน่าน",
      "ที่พักบ่อเกลือ",
      "ที่พักใกล้ถนนเลข 3",
      "บ้านพักวิวภูเขา",
      "ที่พักธรรมชาติ",
    ],

    alternates: {
      canonical: `${BASE_URL}/rooms/${room.id}`,
    },

    openGraph: {
      title,
      description,
      url: `${BASE_URL}/rooms/${room.id}`,
      siteName: "Laklai View",
      locale: "th_TH",
      type: "website",

      images: room.images?.[0]
        ? [
            {
              url: room.images[0],
              width: 1200,
              height: 800,
              alt: room.title,
            },
          ]
        : undefined,
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: room.images?.[0]
        ? [room.images[0]]
        : undefined,
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RoomDetailPage({
  params,
}: Props) {
  const { id } = await params;

  /*
   * =====================================================
   * ห้ามเปลี่ยนชื่อบ้านพักตรงนี้
   *
   * room.title จะใช้ชื่อเดิมจาก data/rooms.ts
   * เช่น บ้านแสงดาว และชื่อบ้านอื่น ๆ
   * =====================================================
   */
  const room = rooms.find((r) => r.id === id);

  if (!room) return notFound();

  const roomSchema = {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    name: room.title,
    description: room.description,
    url: `${BASE_URL}/rooms/${room.id}`,

    image: room.images.map((image) =>
      image.startsWith("http")
        ? image
        : `${BASE_URL}${image}`
    ),

    containedInPlace: {
      "@type": "LodgingBusiness",
      name: "Laklai View",
      url: BASE_URL,

      address: {
        "@type": "PostalAddress",
        addressLocality: "ปัว",
        addressRegion: "น่าน",
        addressCountry: "TH",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(roomSchema),
        }}
      />

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* =====================================================
            ROOM HEADER
        ===================================================== */}

        <section>
          <h1 className="mb-2 text-3xl font-bold text-amber-50 sm:text-4xl lg:text-5xl">
            {room.title}
          </h1>

          <p className="mb-5 text-lg italic text-green-400 sm:text-xl">
            {room.subtitle}
          </p>

          <p className="max-w-4xl text-base font-light leading-8 text-stone-100 sm:text-xl sm:leading-9">
            {room.description}
          </p>

          {/* =====================================================
              PRICE NOTICE
          ===================================================== */}

          <p className="mt-6 text-base font-semibold leading-7 text-amber-50 sm:text-lg sm:leading-8 lg:text-xl">
            ราคาจะเปลี่ยนอัตโนมัติตามวันที่ลูกค้าเลือกเข้าพัก
            ในขั้นตอนการจอง
          </p>

          {/* =====================================================
              QUICK BOOKING ACTION
          ===================================================== */}

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href="#booking"
              className="flex min-h-14 items-center justify-center rounded-full bg-[#3D7A4E] px-6 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-[#2B5B39] active:scale-[0.98] sm:text-lg"
            >
              📅 เช็กวันว่าง / จองบ้านนี้
            </a>

            <a
              href="#details"
              className="flex min-h-14 items-center justify-center rounded-full border border-stone-600 bg-stone-900 px-6 py-3.5 text-base font-semibold text-stone-100 transition hover:bg-stone-800 active:scale-[0.98] sm:text-lg"
            >
              ดูรายละเอียดบ้านพัก
            </a>
          </div>

          {/* =====================================================
              BOOKING SHORT NOTE
          ===================================================== */}

          <div className="mt-5 rounded-2xl border border-green-800/60 bg-green-950/30 p-4 text-sm leading-6 text-green-100 sm:p-5 sm:text-base">
            📅 เลือกวันเข้าพักเพื่อดูวันว่างของบ้านนี้
            และดำเนินการจองได้ทันที
          </div>
        </section>

        {/* =====================================================
            อยู่กับป่า อยู่กับเนินเขา
        ===================================================== */}

        <section className="mb-14 mt-14">
          <div className="rounded-3xl border border-green-900/60 bg-green-950/20 px-6 py-8 sm:px-10 sm:py-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
              EXPERIENCE LAKLAI
            </p>

            <h2 className="text-3xl font-bold text-amber-50 sm:text-4xl">
              อยู่กับป่า อยู่กับเนินเขา
            </h2>

            <div className="mt-6 space-y-5 text-base font-light leading-8 text-stone-200 sm:text-lg sm:leading-9">
              <p>
                หลักลาย View ตั้งอยู่ท่ามกลางป่าและเนินเขา
                การเข้าสู่บ้านพักจึงเป็นส่วนหนึ่งของประสบการณ์
              </p>

              {room.id === "house4" ? (
  <>
    <p>
      สำหรับบ้านเพื่อน สามารถจอดรถบริเวณบ้านพักได้เลย
      จากจุดจอดรถสามารถเดินเข้าสู่ที่พักได้ทันที
      ไม่ต้องเดินลงตามแนวเนินเขา
    </p>

    <p>
      บ้านเพื่อนเหมาะสำหรับผู้ที่ต้องการความสะดวกในการเข้าถึงบ้านพัก
      โดยยังคงได้สัมผัสบรรยากาศของป่าและธรรมชาติอย่างเป็นส่วนตัว
      และอยู่ติดกับร้านกาแฟ
    </p>
  </>
) : room.id === "house5" ? (
  <>
    <p>
      บ้านภาวนาตั้งอยู่ในโซนธรรมชาติที่มีความเป็นส่วนตัว
      จากลานจอดรถเดินเข้าสู่บ้านพักประมาณ 100 เมตร
      ระหว่างทางคุณจะได้สัมผัสบรรยากาศของป่าและเนินเขา
    </p>

    <div className="mt-7 rounded-2xl border border-amber-900/40 bg-stone-900/50 px-5 py-4 text-sm leading-7 text-stone-300 sm:text-base">
      <span className="font-semibold text-amber-50">
        หมายเหตุ:
      </span>{" "}
      บ้านภาวนาตั้งอยู่ห่างจากลานจอดรถประมาณ 100 เมตร
      เหมาะสำหรับผู้ที่ต้องการพักผ่อนท่ามกลางธรรมชาติและความเป็นส่วนตัว
    </div>
  </>
) : room.id === "house6" ? (
  <>
    <p>
      บ้านกระท่อมวิถีตั้งอยู่ในมุมสงบท่ามกลางธรรมชาติ
      จากลานจอดรถเดินเข้าสู่บ้านพักประมาณ 15–20 เมตร
      เหมาะสำหรับผู้ที่ต้องการบ้านพักขนาดกะทัดรัด
      และความเป็นส่วนตัว
    </p>
  </>
) : (
  <>
    <p>
                    จากจุดจอดรถ คุณจะเดินลงตามแนวเนินเขาเข้าสู่พื้นที่พักประมาณ 30-50 เมตรดอย
                    ระหว่างทางคุณจะได้สัมผัสบรรยากาศของป่า ต้นไม้ และความเงียบสงบ
                    ก่อนจะมาถึงบ้านพักที่เป็นพื้นที่ส่วนตัวของคุณ
                  </p>

                  <div className="mt-7 rounded-2xl border border-amber-900/40 bg-stone-900/50 px-5 py-4 text-sm leading-7 text-stone-300 sm:text-base">
                    <span className="font-semibold text-amber-50">หมายเหตุ:</span>{" "}
                    เส้นทางเข้าสู่บ้านพักเป็นทางเดินตามแนวเนินเขา มีช่วงลาดชัน 30-50 เมตรดอย
                    เหมาะสำหรับผู้ที่สามารถเดินตามสภาพพื้นที่ได้
                  </div>
                </>
              )}

              {room.id === "house6" ? (
  <p>
    บ้านกระท่อมวิถีเป็นบ้านพักหลังเล็กท่ามกลางธรรมชาติ
    มีพื้นที่ส่วนตัวสำหรับนั่งเล่น พักผ่อน
    ชมวิว และใช้เวลากับบรรยากาศรอบตัวอย่างเรียบง่าย
  </p>
) : room.id === "house5" ? (
  <p>
    บ้านภาวนาเป็นบ้านพักที่ให้ความเป็นส่วนตัว
    มีพื้นที่พักผ่อนและห้องครัวสำหรับทำอาหาร
    เหมาะสำหรับผู้ที่ต้องการใช้เวลาร่วมกันท่ามกลางธรรมชาติ
  </p>
) : (
  <p>
    เมื่อเข้ามาถึงแล้ว คุณจะได้พักในบ้านที่จัดเตรียม
    สิ่งอำนวยความสะดวกสำหรับการพักผ่อน
    พร้อมพื้นที่ส่วนตัวที่กลมกลืนไปกับธรรมชาติ
  </p>
)}

              <p>
                ที่นี่เราไม่ได้พยายามแยกความสะดวกสบายออกจากป่า
                แต่เราเลือกให้ความสะดวกสบายอยู่ร่วมกับป่าและเนินเขาอย่างพอดี
              </p>

              <p className="font-medium text-amber-50">
  {room.id === "house6"
    ? "เพราะบางครั้งการพักผ่อนที่ดีที่สุด คือการได้อยู่ในมุมสงบเล็ก ๆ ท่ามกลางธรรมชาติ"
    : room.id === "house5"
    ? "เพราะความสุขของการพักผ่อน คือการได้ใช้เวลาร่วมกันอย่างเป็นส่วนตัว ท่ามกลางป่าและเนินเขา"
    : "เพราะความคุ้มค่าของหลักลาย View ไม่ได้อยู่แค่ในตัวบ้าน แต่อยู่ที่การได้มาใช้ชีวิตอยู่กับป่าและเนินเขา"}
</p>

            </div>
          </div>
        </section>

        {/* =====================================================
    PHOTO GALLERY
===================================================== */}

<section
  id="details"
  className="mb-14 mt-14 scroll-mt-24"
>
  <div className="mb-8">
    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
      LAKLAI VIEW
    </p>

    <h2 className="text-3xl font-bold text-amber-50 sm:text-4xl">
      บรรยากาศบ้านพัก
    </h2>

    <p className="mt-3 text-stone-400">
      ชมบรรยากาศ ห้องพัก และมุมต่าง ๆ ภายในบ้าน
    </p>
  </div>

  {/* ==================================================
      ROOM IMAGE SLIDER
  ================================================== */}

  <RoomDetailGallery
    images={room.images}
    title={room.title}
  />
</section>

        {/* =====================================================
            VIDEO GALLERY
        ===================================================== */}

        {room.videos && room.videos.length > 0 && (
          <section className="mb-14">
            <div className="mb-8">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
                EXPERIENCE LAKLAI
              </p>

              <h2 className="text-3xl font-bold text-amber-50 sm:text-4xl">
                ชมบรรยากาศผ่านวิดีโอ
              </h2>

              <p className="mt-3 text-stone-400">
                สัมผัสบรรยากาศของบ้านพักและธรรมชาติของหลักลาย View
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {room.videos.map((video) => (
                <div
                  key={video}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-black/30 shadow-xl"
                >
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={room.images?.[0]}
                    className="h-auto w-full object-cover"
                  >
                    <source
                      src={video}
                      type="video/mp4"
                    />

                    เบราว์เซอร์ของคุณไม่รองรับการเล่นวิดีโอ
                  </video>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* =====================================================
            FACILITIES & BENEFITS
        ===================================================== */}

        <section className="mb-16">
          {/* Section Heading */}

          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
              LAKLAI VIEW EXPERIENCE
            </p>

            <h2 className="text-3xl font-bold text-amber-50 sm:text-4xl lg:text-5xl">
              สิ่งอำนวยความสะดวกและสิทธิพิเศษ
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-stone-300 sm:text-base sm:leading-8">
              เพราะการพักผ่อนที่ดี ไม่ได้มีเพียงบ้านพัก
              แต่คือรายละเอียดเล็ก ๆ ที่เราเตรียมไว้ให้คุณตลอดการเข้าพัก
            </p>
          </div>

          {/* =====================================================
              SPECIAL BENEFITS
          ===================================================== */}

          <div className="mb-10 grid gap-5 md:grid-cols-3">
            {/* Breakfast */}

            <div className="rounded-3xl border border-amber-200/10 bg-gradient-to-br from-amber-50/10 to-green-950/50 p-6 shadow-lg">
              <div className="mb-4 text-4xl">
                🍳
              </div>

              <h3 className="text-xl font-bold text-amber-50">
                อาหารเช้า
              </h3>

              <p className="mt-2 text-sm leading-7 text-stone-300">
                ที่พักพร้อมอาหารเช้า Breakfast
                ที่คุ้มค่า เติมพลังให้พร้อมออกไปสัมผัสธรรมชาติของน่าน
              </p>
            </div>

            {/* Welcome Drink */}

            <div className="rounded-3xl border border-amber-200/10 bg-gradient-to-br from-amber-50/10 to-green-950/50 p-6 shadow-lg">
              <div className="mb-4 text-4xl">
                🌼🫖
              </div>

              <h3 className="text-xl font-bold text-amber-50">
                Welcome Drink
              </h3>

              <p className="mt-2 text-sm leading-7 text-stone-300">
                เสิร์ฟชาดอกเก๊กฮวยสำหรับช่วงเช้า
                (หรือช่วงบ่ายตามจังหวะที่เหมาะสม)
                ผลิตภัณฑ์หลักลาย View
              </p>
            </div>

            {/* Drip Coffee */}

            <div className="rounded-3xl border border-amber-200/10 bg-gradient-to-br from-amber-50/10 to-green-950/50 p-6 shadow-lg">
              <div className="mb-4 text-4xl">
                ☕️
              </div>

              <h3 className="text-xl font-bold text-amber-50">
                ชุดดริปกาแฟ
              </h3>

              <p className="mt-2 text-sm leading-7 text-stone-300">
                นำเสนอด้วยกาแฟคุณภาพดีของเมืองน่าน
                พร้อมรสชาติที่เป็นเอกลักษณ์เฉพาะของหลักลาย View
              </p>
            </div>
          </div>

          {/* =====================================================
              PRIVATE MINERAL POOL
              HOUSE 1-3 ONLY
          ===================================================== */}

          {!["house4", "house5", "house6"].includes(room.id) && (
            <div className="mb-10 overflow-hidden rounded-3xl border border-green-700/40 bg-gradient-to-r from-green-950/80 via-green-900/50 to-stone-900/80 p-6 shadow-xl sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-green-500/10 text-5xl">
                  🌳🏊‍♂️
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-green-300 sm:text-3xl">
                    สระน้ำแร่ธรรมชาติส่วนตัว
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-stone-200 sm:text-base sm:leading-8">
                    สระน้ำขนาดเล็กแบบส่วนตัว
                    น้ำแร่ธรรมชาติจากน้ำประปาภูเขา
                    ให้คุณได้แช่น้ำและพักผ่อนท่ามกลางธรรมชาติ
                  </p>

                  <p className="mt-3 text-xs font-medium text-amber-200 sm:text-sm">
                    🩱 กรุณาสวมชุดว่ายน้ำเมื่อใช้บริการสระน้ำ ห้ามนำสิ่งปฏิกูลลงในสระน้ำ
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* =====================================================
              AMENITIES
          ===================================================== */}

          <div className="rounded-3xl border border-white/10 bg-stone-900/60 p-6 shadow-xl sm:p-8">
            <div className="mb-8">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
                AMENITIES
              </p>

              <h3 className="text-2xl font-bold text-amber-50 sm:text-3xl">
                😇 สิ่งอำนวยความสะดวก
              </h3>

              <p className="mt-2 text-sm text-stone-400">
  สิ่งอำนวยความสะดวกที่จัดเตรียมไว้สำหรับบ้านพักแต่ละหลัง
</p>

{/* BATHROOM DETAILS */}
{["house1", "house2", "house3"].includes(room.id) && (
  <div className="mt-7 rounded-2xl border border-green-800/50 bg-green-950/40 p-5 sm:p-6">

    <h3 className="mb-4 text-xl font-bold text-amber-50">
      🚿 รายละเอียดห้องน้ำและพื้นที่ส่วนตัว
    </h3>

    {room.id === "house1" ? (
      <div className="space-y-3 text-sm leading-7 text-stone-200 sm:text-base">
        <p>
          ห้องน้ำตั้งอยู่ด้านนอกตัวบ้าน เดินจากตัวบ้านเพียงประมาณ 3 ก้าว
          สะดวกต่อการใช้งาน
        </p>
        <p>
          ภายในมีพื้นที่กว้างขวาง แบ่งโซนการใช้งานอย่างชัดเจน
          ให้ความรู้สึกเป็นส่วนตัวสำหรับผู้เข้าพัก
        </p>
      </div>
    ) : (
      <div className="space-y-3 text-sm leading-7 text-stone-200 sm:text-base">
        <p>
          บ้านพักมีห้องน้ำทั้งหมด 2 ห้อง
          โดยห้องหนึ่งอยู่ภายในตัวบ้าน แบ่งพื้นที่โซนแห้งและโซนเปียกอย่างชัดเจน
        </p>
        <p>
          อีกหนึ่งห้องน้ำตั้งอยู่ด้านนอกตัวบ้าน
          ผู้เข้าพักต้องเดินลงมาเพื่อใช้งาน
        </p>
        <p className="font-semibold text-amber-200">
          💧 มีเครื่องทำน้ำอุ่นเฉพาะห้องน้ำด้านนอกตัวบ้าน
        </p>
      </div>
    )}

  </div>
)}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
                🛋️ พื้นที่ส่วนตัว
              </div>

              {room.id !== "house5" && room.id !== "house6" && (
  <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
    ❄️ เครื่องปรับอากาศ
  </div>
)}

              {room.id !== "house6" && (
  <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
    📌 ตู้เย็น / มินิบาร์
  </div>
)}

              <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
                🧺 ผ้าขนหนู
              </div>

              {!["house4", "house5", "house6"].includes(room.id) && (
  <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
    🧖‍♀️ เสื้อคลุมอาบน้ำ
  </div>
)}

              <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
                🫧 สบู่เหลว
              </div>

              <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
                🧻 ทิชชู / น้ำดื่ม
              </div>

              <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
                📌 ไดร์เป่าผม
              </div>

              <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
                ☕️ กาแฟซอง / โอวัลติน
              </div>

              <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
                🫖 กาน้ำร้อน
              </div>

              <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
                🔌 ปลั๊กไฟพ่วง
              </div>

              <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
                🪥 แปรงสีฟัน / ยาสีฟัน
              </div>

              <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
                🧴 สำลีก้าน
              </div>

              <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
                📌 พัดลม
              </div>

              <div className="rounded-2xl bg-white/5 p-4 text-sm text-stone-200">
                🚿 เครื่องทำน้ำอุ่น
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            BOOKING
        ===================================================== */}

        <section
          id="booking"
          className="scroll-mt-24"
        >
          <BookingForm room={room} />
        </section>
      </main>
    </>
  );
}