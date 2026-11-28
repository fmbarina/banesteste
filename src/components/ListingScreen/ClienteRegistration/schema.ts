import { z } from "zod";

import { estadosCivis } from "../../../types/ClienteTypes";

const requiredText = (message: string) => z.string().trim().min(1, message);
const amount = requiredText("Informe o valor.")
  .regex(/^\d+(\.\d{1,2})?$/, "Informe um valor monetário positivo.")
  .transform(Number);

export const clienteRegistrationSchema = z.object({
  nome: requiredText("Informe o nome completo."),
  nomeSocial: z.string().transform((value) => value.trim() || undefined),
  cpfCnpj: requiredText("Informe o CPF ou CNPJ."),
  rg: z.string().optional(),
  dataNascimento: z.iso
    .date("Informe uma data de nascimento válida.")
    .transform((day) => new Date(`${day}T00:00:00Z`)),
  estadoCivil: z.enum(estadosCivis, "Selecione o estado civil."),
  email: requiredText("Informe o e-mail."),
  codigoAgencia: z
    .string()
    .regex(/^\d+$/, "Selecione a agência.")
    .transform(Number),
  endereco: requiredText("Informe o endereço."),
  rendaAnual: amount,
  patrimonio: amount,
});

export type RegistrationField = keyof z.input<typeof clienteRegistrationSchema>;
