import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      roomId,
      checkIn,
      checkOut,
      adults,
      childAges,
    } = body;

    // =========================================
    // 1. ตรวจข้อมูล
    // =========================================

    if (!roomId || !checkIn || !checkOut) {
      return NextResponse.json(
        {
          available: false,
          error: "ข้อมูลการจองไม่ครบ",
        },
        { status: 400 }
      );
    }

    // =========================================
    // 2. ตรวจวันที่
    // =========================================

    if (checkIn >= checkOut) {
      return NextResponse.json(
        {
          available: false,
          error:
            "วันที่เช็คเอาท์ต้องมากกว่าวันเช็คอิน",
        },
        { status: 400 }
      );
    }

    const todayInThailand = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Bangkok",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    if (String(checkIn) < todayInThailand) {
      return NextResponse.json(
        {
          available: false,
          reason: "past_date",
          error: "ไม่สามารถจองวันเข้าพักย้อนหลังได้ กรุณาเลือกวันเข้าพักตั้งแต่วันนี้เป็นต้นไป",
        },
        { status: 400 }
      );
    }

    // =========================================
    // 3. ตรวจจำนวนผู้เข้าพัก
    // =========================================

    const adultCount = Number(adults ?? 0);

    const ages: number[] = Array.isArray(childAges)
      ? childAges.map(Number)
      : [];

    const youngChildren = ages.filter(
  (age) => age >= 0 && age <= 9
).length;

const olderChildren = ages.filter(
  (age) => age >= 10 && age <= 14
).length;

const adultChildren = ages.filter(
  (age) => age >= 15 && age <= 17
).length;

    const effectiveAdults =
      adultCount + adultChildren;

    const totalGuests =
      adultCount + ages.length;

      if (!Number.isInteger(adultCount) || adultCount <= 0) {
  return NextResponse.json({
    available: false,
    reason: "invalid_guests",
    message: "จำนวนผู้ใหญ่ไม่ถูกต้อง",
  }, { status: 400 });
}

if (
  ages.some(
    (age) => !Number.isInteger(age) || age < 0 || age > 15
  )
) {
  return NextResponse.json({
    available: false,
    reason: "invalid_child_age",
    message: "กรุณาระบุอายุเด็กให้ถูกต้อง (0–15 ปี)",
  }, { status: 400 });
}

    // =========================================
    // 4. กฎเฉพาะบ้าน 4
    // =========================================

    // =========================================
// 4. ตรวจสอบจำนวนผู้เข้าพักแยกตามบ้าน
// =========================================

// บ้าน 4: บ้านเพื่อน
if (roomId === "house4") {
  if (effectiveAdults > 5) {
    return NextResponse.json({
      available: false,
      reason: "guest_limit",
      message: "บ้านเพื่อนรองรับผู้ใหญ่รวมสูงสุด 5 คน",
    });
  }

  const mainGuests = effectiveAdults + olderChildren;

  if (mainGuests > 5) {
    return NextResponse.json({
      available: false,
      reason: "guest_limit",
      message:
        "บ้านเพื่อนรองรับผู้ใหญ่และเด็กอายุ 9–14 ปี รวมสูงสุด 5 คน",
    });
  }

  if (youngChildren > 1) {
    return NextResponse.json({
      available: false,
      reason: "guest_limit",
      message:
        "บ้านเพื่อนรับเด็กอายุไม่เกิน 8 ปีที่พักร่วมกับผู้ปกครองได้ฟรีสูงสุด 1 คน",
    });
  }

  if (totalGuests > 6) {
    return NextResponse.json({
      available: false,
      reason: "guest_limit",
      message:
        "บ้านเพื่อนรองรับผู้เข้าพักรวมสูงสุด 6 คน",
    });
  }

  if (totalGuests > 5 && youngChildren !== 1) {
    return NextResponse.json({
      available: false,
      reason: "guest_limit",
      message:
        "ผู้เข้าพักคนที่ 6 ต้องเป็นเด็กอายุไม่เกิน 8 ปีเท่านั้น",
    });
  }
}

// บ้าน 5: บ้านภาวนา
else if (roomId === "house5") {
  const house5FreeChildren = ages.filter(
    (age) => age >= 0 && age <= 9
  );

  if (totalGuests > 7) {
    return NextResponse.json({
      available: false,
      reason: "guest_limit",
      message:
        "บ้านภาวนารองรับผู้เข้าพักรวมสูงสุด 7 คนเท่านั้น",
    });
  }

  if (
    totalGuests === 7 &&
    house5FreeChildren.length === 0
  ) {
    return NextResponse.json({
      available: false,
      reason: "guest_limit",
      message:
        "ผู้เข้าพักคนที่ 7 ต้องเป็นเด็กอายุไม่เกิน 9 ปีเท่านั้น เนื่องจากไม่มีที่นอนเสริมเพิ่มเติม",
    });
  }
}

// บ้าน 6: บ้านกระท่อมวิถี
else if (roomId === "house6") {
  const house6FreeChildren = ages.filter(
    (age) => age >= 0 && age <= 9
  );

  if (
    adultCount > 2 ||
    totalGuests > 3 ||
    ages.length > 1 ||
    house6FreeChildren.length !== ages.length
  ) {
    return NextResponse.json({
      available: false,
      reason: "guest_limit",
      message:
        "บ้านกระท่อมวิถีรองรับผู้ใหญ่ไม่เกิน 2 คน และเด็กอายุไม่เกิน 9 ปี ฟรีได้ 1 คน ไม่มีบริการเสริมที่นอน",
    });
  }
}

// บ้าน 1–3: คงกฎเดิม
else {
  if (effectiveAdults > 3) {
    return NextResponse.json({
      available: false,
      reason: "guest_limit",
      message:
        "บ้านพักรองรับผู้ใหญ่สูงสุด 3 คนเท่านั้น กรุณาเลือกบ้านพักเพิ่มอีก 1 หลัง",
    });
  }

  if (effectiveAdults === 3) {
    if (olderChildren > 0) {
      return NextResponse.json({
        available: false,
        reason: "guest_limit",
        message:
          "เมื่อมีผู้ใหญ่ 3 คน สามารถเข้าพักพร้อมเด็กอายุไม่เกิน 8 ปีได้เพียง 1 คนเท่านั้น",
      });
    }

    if (youngChildren > 1) {
      return NextResponse.json({
        available: false,
        reason: "guest_limit",
        message:
          "บ้านพักรองรับผู้ใหญ่ 3 คนและเด็กเล็กได้สูงสุด 1 คน",
      });
    }
  }

  if (effectiveAdults === 2 && olderChildren > 1) {
    return NextResponse.json({
      available: false,
      reason: "guest_limit",
      message:
        "เด็กอายุ 9–14 ปี สามารถเข้าพักร่วมกับผู้ใหญ่ 2 คนได้สูงสุด 1 คนต่อบ้านพัก",
    });
  }

  if (totalGuests > 4) {
    return NextResponse.json({
      available: false,
      reason: "guest_limit",
      message:
        "จำนวนผู้เข้าพักเกินความจุของบ้านพัก กรุณาเลือกบ้านพักเพิ่มอีก 1 หลัง",
    });
  }
}

    console.log(
      "GUEST CHECK PASSED"
    );

    console.log({
      roomId,
      adultCount,
      childAges: ages,
      youngChildren,
      olderChildren,
      adultChildren,
      effectiveAdults,
      totalGuests,
    });

    // =========================================
    // 6. ตรวจ Booking ที่มีอยู่
    //
    // confirmed = ล็อกบ้านตลอดเวลา
    //
    // pending = ล็อกบ้านเพียง 10 นาที
    // =========================================

    const pendingExpireTime = new Date(
      Date.now() - 10 * 60 * 1000
    ).toISOString();

    const {
      data: bookings,
      error: bookingError,
    } = await supabaseAdmin
      .from("bookings")
      .select(
        "id, booking_code, check_in, check_out, booking_status, created_at"
      )
      .eq("room_id", roomId)
      .or(
        `booking_status.eq.confirmed,and(booking_status.eq.pending,created_at.gt.${pendingExpireTime})`
      )
      .lt("check_in", checkOut)
      .gt("check_out", checkIn);

    if (bookingError) {
      console.error(
        "CHECK BOOKING ERROR =",
        bookingError
      );

      throw bookingError;
    }

    // =========================================
    // 7. ถ้ามี Booking ซ้อน
    // =========================================

    if (
      bookings &&
      bookings.length > 0
    ) {
      console.log(
        "พบการจองซ้ำ =",
        bookings
      );

      return NextResponse.json({
  available: false,
  reason: "booked",
  message:
    "วันที่ที่เลือกมีการจองแล้ว กรุณาเลือกวันอื่น",
});
    }

    // =========================================
    // 8. ตรวจวันที่ Admin ปิดรับจอง
    // =========================================

    const {
      data: blockedDates,
      error: blockedError,
    } = await supabaseAdmin
      .from("blocked_dates")
      .select(
        "id, room_id, blocked_date, reason"
      )
      .eq("room_id", roomId)
      .gte("blocked_date", checkIn)
      .lt("blocked_date", checkOut);

    if (blockedError) {
      console.error(
        "CHECK BLOCKED DATE ERROR =",
        blockedError
      );

      throw blockedError;
    }

    // =========================================
    // 9. ถ้ามีวันที่ถูกปิด
    // =========================================

    if (
      blockedDates &&
      blockedDates.length > 0
    ) {
      console.log(
        "พบวันที่ปิดรับจอง =",
        blockedDates
      );

      return NextResponse.json({
        available: false,
        reason: "blocked",
        message:
          "ช่วงวันที่ที่เลือกมีวันที่ปิดรับจอง",
        blockedDates,
      });
    }

    // =========================================
    // 10. ว่างทั้งหมด
    // =========================================

    console.log(
      "ช่วงวันที่นี้สามารถจองได้"
    );

    return NextResponse.json({
      available: true,
      message:
        "สามารถจองช่วงวันที่นี้ได้",
    });
  } catch (error) {
    console.error(
      "CHECK AVAILABILITY ERROR =",
      error
    );

    return NextResponse.json(
      {
        available: false,
        error:
          "ไม่สามารถตรวจสอบวันที่ว่างได้",
      },
      { status: 500 }
    );
  }
}