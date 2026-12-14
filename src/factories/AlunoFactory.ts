import { AlunoController } from "../controllers/AlunoController";
import { SequelizeAlunoRepository } from "../repositories/implementation/SequelizeAlunoRepository";
import { AlunoService } from "../services/AlunoService";

export class AlunoFactory {
  public static createController(): AlunoController {
    const repository = new SequelizeAlunoRepository();
    const service = new AlunoService(repository);
    return new AlunoController(service);
  }
}