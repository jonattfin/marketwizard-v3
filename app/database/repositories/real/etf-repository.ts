import { asc, eq } from "drizzle-orm";
import { getDatabase } from "@/app/database/db";
import type { IEtfRepository } from "@/app/database/interfaces/i-etf-repository";
import { etfThemeDetails, etfThemes } from "@/app/database/schema";
import type { EtfThemeByIdType, EtfThemeType } from "@/shared/types";

export class EtfRepository implements IEtfRepository {
  async fetchEtfs(): Promise<EtfThemeType[]> {
    const database = getDatabase();
    const rows = await database
      .select({ data: etfThemes.data })
      .from(etfThemes)
      .orderBy(asc(etfThemes.id));

    return rows.map(({ data }) => data);
  }

  async fetchEtfById(id: string): Promise<EtfThemeByIdType | undefined> {
    const database = getDatabase();
    const [row] = await database
      .select({ data: etfThemeDetails.data })
      .from(etfThemeDetails)
      .where(eq(etfThemeDetails.theme, id))
      .limit(1);

    return row?.data;
  }
}
