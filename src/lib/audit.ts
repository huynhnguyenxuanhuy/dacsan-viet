import { db } from "@/lib/db";

interface AuditParams {
  userId: string;
  action: string;
  entity: string;
  entityId: string;
  oldData?: object;
  newData?: object;
  ip?: string;
}

export async function createAuditLog({
  userId,
  action,
  entity,
  entityId,
  oldData,
  newData,
  ip,
}: AuditParams) {
  try {
    await db.auditLog.create({
      data: {
        userId,
        action,
        entity,
        entityId,
        oldData: oldData as any,
        newData: newData as any,
        ip,
      },
    });
  } catch (error) {
    console.error("Audit log error:", error);
  }
}
