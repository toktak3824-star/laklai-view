import type { Room } from "@/types/room";
import type {
  BookingRequest,
  BookingResult,
  PriceBreakdownItem,
} from "@/types/booking";

import {
  getStayDates,
  isHoliday,
  formatDate,
} from "./dateUtils";

export function calculatePrice(
  room: Room,
  booking: BookingRequest
): BookingResult {
  const stayDates = getStayDates(
    booking.checkIn,
    booking.checkOut
  );

  const isHouse4 = room.id === "house4";
  const isHouse5 = room.id === "house5";
  const isHouse6 = room.id === "house6";

  const childAges = booking.childAges ?? [];

    // =====================================
  // แบ่งกลุ่มอายุตามเงื่อนไขใหม่
  // =====================================

  const freeChildren = childAges.filter(
  (age) => age >= 0 && age <= 9
).length;

const paidChildren = childAges.filter(
  (age) => age >= 10 && age <= 14
).length;

  const adultChildren = childAges.filter(
    (age) => age >= 15 && age <= 17
  ).length;

  const effectiveAdults =
    booking.adults + adultChildren;

  const totalGuests =
    booking.adults + childAges.length;

  // =====================================
  // จำนวนคนสำหรับคำนวณราคาบ้านภาวนา
  // =====================================

  const house5PricingGuests = Math.max(
    booking.adults +
      paidChildren +
      adultChildren +
      Math.max(0, freeChildren - 1),

    booking.adults === 1 && childAges.length > 0
      ? 2
      : 0
  );

  // =====================================
  // จำนวนคนสำหรับคำนวณราคาบ้านเพื่อน
  // =====================================

  const chargeableGuests = Math.max(
    effectiveAdults,
    booking.adults === 1 && childAges.length > 0
      ? 2
      : 0
  );

  const isSingleGuest =
    totalGuests === 1 &&
    booking.adults === 1 &&
    childAges.length === 0;

  const getHouse4HolidayPrice = (
    guests: number
  ): number | null => {
    switch (guests) {
      case 2:
        return 1900;
      case 3:
        return 2400;
      case 4:
        return 2900;
      case 5:
        return 3250;
      default:
        return null;
    }
  };

  const getDatePricing = (date: Date) => {
    const datePricing = room.pricing.datePricing ?? [];

    return datePricing.find((specialPrice) => {
      const startDate = new Date(
        `${specialPrice.startDate}T00:00:00`
      );

      const endDate = new Date(
        `${specialPrice.endDate}T23:59:59`
      );

      return date >= startDate && date <= endDate;
    });
  };

  let weekdayNights = 0;
  let holidayNights = 0;
  let roomTotal = 0;

  const breakdown: PriceBreakdownItem[] =
    stayDates.map((date) => {
      const holiday = isHoliday(date);

      let price: number;

      // =====================================
      // บ้านภาวนา
      // =====================================

      if (isHouse5) {
        const guestCount = Math.min(
          6,
          Math.max(1, house5PricingGuests)
        );

        const guestPrices = holiday
          ? room.pricing.guestPrices?.holiday
          : room.pricing.guestPrices?.weekday;

        const tierPrice = guestPrices?.[guestCount];

        const specialPrice = getDatePricing(date);

        price =
          specialPrice?.price ??
          tierPrice ??
          (holiday
            ? room.pricing.holiday
            : room.pricing.weekday);
      }

      // =====================================
      // บ้านกระท่อมวิถี
      // =====================================

      else if (isHouse6) {
  const specialPrice = getDatePricing(date);

  if (isSingleGuest) {
    price = holiday ? 800 : 690;
  } else {
    price =
      specialPrice?.price ??
      (holiday
        ? room.pricing.holiday
        : room.pricing.weekday);
  }
}

      // =====================================
      // บ้าน 1 คน
      // =====================================

      else if (isSingleGuest && holiday) {
        price = 1200;
      } else if (isSingleGuest) {
        price = 1009;
      }

      // =====================================
      // บ้านเพื่อน
      // =====================================

      else if (isHouse4 && holiday) {
        const holidayPrice =
          getHouse4HolidayPrice(chargeableGuests);

        const specialPrice = getDatePricing(date);

        price =
          holidayPrice ??
          specialPrice?.price ??
          room.pricing.holiday;
      }

      // =====================================
      // บ้านไม้และบ้านอื่น
      // =====================================

      else {
        const specialPrice = getDatePricing(date);

        price =
          specialPrice?.price ??
          (holiday
            ? room.pricing.holiday
            : room.pricing.weekday);
      }

      if (holiday) {
        holidayNights++;
      } else {
        weekdayNights++;
      }

      roomTotal += price;

      return {
        date: formatDate(date),
        type: holiday
          ? ("holiday" as const)
          : ("weekday" as const),
        price,
      };
    });

  // =====================================
  // ค่าผู้ใหญ่เพิ่มเติม
  // =====================================

  const extraAdults = Math.max(
    0,
    effectiveAdults - room.defaultGuests
  );

  const house4HolidayTierPricing =
    isHouse4 &&
    stayDates.some((date) => isHoliday(date)) &&
    chargeableGuests >= 2 &&
    chargeableGuests <= 5;

  const extraAdultTotal =
    isHouse5 || isHouse6 || house4HolidayTierPricing
      ? 0
      : extraAdults * room.extraAdultPrice;

  // =====================================
// ค่าเด็กเพิ่มเติม
// =====================================

const isOneAdultWithOneChild =
  booking.adults === 1 &&
  childAges.length === 1 &&
  childAges[0] <= 14;

const extraChildTotal =
  isHouse5 ||
  isHouse6 ||
  isOneAdultWithOneChild
    ? 0
    : paidChildren * room.extraChildBedPrice;

  // =====================================
  // ค่าเตียงเสริม
  // =====================================

  const extraBedRequired =
    childAges.length >= 2;

  const isHouse4FreeFifthChild =
    isHouse4 &&
    totalGuests === 5 &&
    freeChildren === 1;

  const extraChildBedTotal =
    isHouse5 ||
    isHouse6 ||
    house4HolidayTierPricing ||
    isHouse4FreeFifthChild
      ? 0
      : extraBedRequired && paidChildren === 0
        ? room.extraChildBedPrice
        : 0;

  // =====================================
// ค่าผู้เข้าพักคนที่ 7 บ้านภาวนา
// =====================================

const extraBreakfastTotal =
  isHouse5 &&
  totalGuests === 7 &&
  freeChildren >= 1
    ? 200
    : 0;

  // =====================================
// ส่วนลดคืนที่ 2 ทุกหลัง
// =====================================

const secondNightDiscount =
  isHouse6 ? 228 : 300;

const secondNightDiscountTotal =
  stayDates.length >= 2
    ? Math.min(
        secondNightDiscount,
        breakdown[1]?.price ?? 0
      )
    : 0;

  // =====================================
  // รวมราคาทั้งหมด
  // =====================================

  const grandTotal =
    roomTotal +
    extraAdultTotal +
    extraChildTotal +
    extraChildBedTotal +
    extraBreakfastTotal -
    secondNightDiscountTotal;

  return {
    nights: stayDates.length,
    weekdayNights,
    holidayNights,
    roomTotal,
    extraAdultTotal,
    extraChildBedTotal,
    extraChildTotal,
    extraBreakfastTotal,
    secondNightDiscountTotal,
    grandTotal,
    effectiveAdults,
    freeChildren,
    paidChildren,
    adultChildren,
    extraBedRequired,
    breakdown,
  };
}