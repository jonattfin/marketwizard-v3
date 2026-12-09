import type { IEtfRepository } from "@/app/database/interfaces/i-etf-repository";
import type { EtfThemeByIdType, EtfThemeType } from "@/shared/types";

export class EtfRepository implements IEtfRepository {
  async fetchEtfs(): Promise<EtfThemeType[]> {
    return [];
  }

  async fetchEtfById(_id: string): Promise<EtfThemeByIdType | undefined> {
    return undefined;
  }
}
