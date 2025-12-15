import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Введите ФИО"),
  email: z.string().email("Введите корректный email"),
  tel: z.string().min(5, "Введите телефон"),
});

export type AddForm = z.infer<typeof contactSchema>;
