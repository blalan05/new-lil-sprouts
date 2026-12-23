import { query, action } from "@solidjs/router";
import { db, live } from "./db";
import { requireOwner } from "./auth";
import { parseMoney, multiplyMoney, serializeMoneyDeep } from "./money";

// Get all active services
export const getServices = query(async () => {
  "use server";
  await requireOwner();
  const services = await live(db.service)
    .where({ isActive: true })
    .orderBy((service) => service.name.asc())
    .all();
  return serializeMoneyDeep(services);
}, "services");

// Get all services (including inactive) for management
export const getAllServices = query(async () => {
  "use server";
  await requireOwner();
  const services = await live(db.service).orderBy((service) => service.name.asc()).all();
  return serializeMoneyDeep(services);
}, "all-services");

// Get a single service by ID
export const getService = query(async (id: string) => {
  "use server";
  await requireOwner();
  const service = await live(db.service).where({ id }).first();
  if (!service) throw new Error("Service not found");
  return serializeMoneyDeep(service);
}, "service");

// Get service by code (for backward compatibility)
export const getServiceByCode = query(async (code: string) => {
  "use server";
  await requireOwner();
  const service = await live(db.service).where({ code }).first();
  return service ? serializeMoneyDeep(service) : null;
}, "service-by-code");

// Create a new service
export const createService = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const name = String(formData.get("name"));
    const code = String(formData.get("code"));
    const description = String(formData.get("description") || "");
    const defaultHourlyRate = String(formData.get("defaultHourlyRate") || "");
    const pricingType = String(formData.get("pricingType") || "FLAT");
    const requiresChildren = formData.get("requiresChildren") === "true";

    if (!name || !code) {
      return new Error("Name and code are required");
    }

    const existing = await live(db.service).where({ code }).first();

    if (existing) {
      return new Error("Service with this code already exists");
    }

    const service = await db.service.create({
      name,
      code: code.toUpperCase(),
      description: description || null,
      defaultHourlyRate: defaultHourlyRate ? parseMoney(defaultHourlyRate) : null,
      pricingType,
      requiresChildren,
    });

    return { success: true, service };
  } catch (err) {
    console.error("Error creating service:", err);
    return new Error(err instanceof Error ? err.message : "Failed to create service");
  }
});

// Update a service
export const updateService = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const id = String(formData.get("id"));
    const name = String(formData.get("name"));
    const description = String(formData.get("description") || "");
    const defaultHourlyRate = String(formData.get("defaultHourlyRate") || "");
    const pricingType = String(formData.get("pricingType") || "FLAT");
    const requiresChildren = formData.get("requiresChildren") === "true";
    const isActive = formData.get("isActive") === "true";

    if (!name) {
      return new Error("Name is required");
    }

    await db.service.where({ id }).updateFirst({
      name,
      description: description || null,
      defaultHourlyRate: defaultHourlyRate ? parseMoney(defaultHourlyRate) : null,
      pricingType,
      requiresChildren,
      isActive,
    });

    return { success: true };
  } catch (err) {
    console.error("Error updating service:", err);
    return new Error(err instanceof Error ? err.message : "Failed to update service");
  }
});

// Calculate rate for a service based on pricing type
export const calculateServiceRate = async (
  serviceId: string,
  childCount: number = 0
): Promise<ReturnType<typeof parseMoney> | null> => {
  "use server";
  await requireOwner();
  const service = await live(db.service).where({ id: serviceId }).first();

  if (!service || !service.defaultHourlyRate) {
    return null;
  }

  if (service.pricingType === "PER_CHILD") {
    return multiplyMoney(service.defaultHourlyRate, childCount);
  }

  return service.defaultHourlyRate;
};
