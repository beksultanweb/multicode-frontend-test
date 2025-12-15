import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, AddForm } from "./schemas/contactSchema.ts";

interface AddContactFormProps {
  onAdd: (values: AddForm) => void;
}

const AddContactForm: React.FC<AddContactFormProps> = ({ onAdd }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddForm>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  const onSubmit = (values: AddForm) => {
    onAdd(values);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{
        marginBottom: 16,
        display: "flex",
        gap: 8,
        alignItems: "flex-start",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <input {...register("name")} placeholder="ФИО" />
        {errors.name && (
          <span style={{ color: "red", fontSize: 12 }}>
            {errors.name.message}
          </span>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <input {...register("email")} placeholder="Email" />
        {errors.email && (
          <span style={{ color: "red", fontSize: 12 }}>
            {errors.email.message}
          </span>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <input {...register("tel")} placeholder="Tel" />
        {errors.tel && (
          <span style={{ color: "red", fontSize: 12 }}>
            {errors.tel.message}
          </span>
        )}
      </div>
      <button type="submit">Добавить</button>
    </form>
  );
};

export default AddContactForm;
