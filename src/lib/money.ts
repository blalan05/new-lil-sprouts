/**
 * Money utilities using Prisma BigNumber for precise currency math.
 * Serialize amounts as strings at query boundaries (SolidStart wire format).
 */

import { BigNumber } from "@prisma/orm-postgres/runtime";

export type MoneyInput = BigNumber | string | number | null | undefined;

export function toDecimal(value: MoneyInput): BigNumber {
  if (value == null) {
    return new BigNumber(0);
  }
  if (BigNumber.isBigNumber(value)) {
    return value;
  }
  if (typeof value === "number") {
    if (isNaN(value) || !isFinite(value)) {
      return new BigNumber(0);
    }
    return new BigNumber(value.toFixed(2));
  }

  const cleaned = String(value).replace(/[$,\s]/g, "");
  if (!cleaned) {
    return new BigNumber(0);
  }

  try {
    return new BigNumber(cleaned);
  } catch {
    return new BigNumber(0);
  }
}

/** Serialize a money value for API responses and form display. */
export function moneyToString(value: MoneyInput): string {
  return toDecimal(value).decimalPlaces(2).toFixed(2);
}

export function parseMoney(moneyString: string): BigNumber {
  return toDecimal(moneyString);
}

export function addMoney(amount1: MoneyInput, amount2: MoneyInput): BigNumber {
  return toDecimal(amount1).plus(toDecimal(amount2));
}

export function subtractMoney(amount1: MoneyInput, amount2: MoneyInput): BigNumber {
  return toDecimal(amount1).minus(toDecimal(amount2));
}

export function multiplyMoney(amount: MoneyInput, multiplier: number): BigNumber {
  return toDecimal(amount).times(multiplier).decimalPlaces(2);
}

export function divideMoney(amount: MoneyInput, divisor: number): BigNumber {
  if (divisor === 0) {
    throw new Error("Cannot divide by zero");
  }
  return toDecimal(amount).dividedBy(divisor).decimalPlaces(2);
}

export function sumMoney(amounts: MoneyInput[]): BigNumber {
  return amounts.reduce<BigNumber>(
    (total, amount) => total.plus(toDecimal(amount)),
    new BigNumber(0),
  );
}

export function calculateSessionCost(hours: number, hourlyRate: MoneyInput): BigNumber {
  return toDecimal(hourlyRate).times(hours).decimalPlaces(2);
}

export function calculateHours(startTime: Date | number, endTime: Date | number): number {
  const startMs = typeof startTime === "number" ? startTime : startTime.getTime();
  const endMs = typeof endTime === "number" ? endTime : endTime.getTime();
  const hours = (endMs - startMs) / (1000 * 60 * 60);
  return Math.round(hours * 100) / 100;
}

export function formatMoney(
  amount: MoneyInput,
  options: {
    includeCurrencySymbol?: boolean;
    decimalPlaces?: number;
  } = {},
): string {
  const { includeCurrencySymbol = true, decimalPlaces = 2 } = options;
  const formatted = toDecimal(amount).toFixed(decimalPlaces);
  return includeCurrencySymbol ? `$${formatted}` : formatted;
}

export function moneyEquals(amount1: MoneyInput, amount2: MoneyInput): boolean {
  return toDecimal(amount1).eq(toDecimal(amount2));
}

export function compareMoney(amount1: MoneyInput, amount2: MoneyInput): number {
  return toDecimal(amount1).comparedTo(toDecimal(amount2)) ?? 0;
}

export function isPositiveMoney(amount: MoneyInput): boolean {
  return toDecimal(amount).gt(0);
}

/** Round to cents and return as a serialized string. */
export function roundMoney(amount: MoneyInput): string {
  return moneyToString(amount);
}

/** Map nullable Decimal fields to strings for client serialization. */
export function serializeOptionalMoney(value: MoneyInput | null | undefined): string | null {
  return value == null ? null : moneyToString(value);
}

const MONEY_FIELD_NAMES = new Set(["amount", "hourlyRate", "defaultHourlyRate", "amountOwed"]);

function isDecimalLike(value: unknown): value is { toFixed: (digits: number) => string } {
  return (
    value != null &&
    typeof value === "object" &&
    "toFixed" in value &&
    typeof (value as { toFixed?: unknown }).toFixed === "function"
  );
}

/** Recursively convert Prisma Decimal money fields to strings for SolidStart wire format. */
export function serializeMoneyDeep<T>(value: T): T {
  if (value == null) {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => serializeMoneyDeep(item)) as T;
  }

  if (value instanceof Date) {
    return value;
  }

  if (isDecimalLike(value)) {
    return value.toFixed(2) as T;
  }

  if (typeof value === "object") {
    const result: Record<string, unknown> = {};
    for (const [key, nestedValue] of Object.entries(value)) {
      if (MONEY_FIELD_NAMES.has(key) && nestedValue != null) {
        result[key] = moneyToString(nestedValue);
      } else {
        result[key] = serializeMoneyDeep(nestedValue);
      }
    }
    return result as T;
  }

  return value;
}
