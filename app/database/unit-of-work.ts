import { MiscRepository } from "@/app/database/repositories/in-memory/misc-repository";

class UnitOfWork {
  private readonly _miscRepository = new MiscRepository();

  get miscRepository() {
    return this._miscRepository;
  }
}

export const unitOfWork = new UnitOfWork();
