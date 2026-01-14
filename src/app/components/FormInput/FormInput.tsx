import React from "react";
import { FieldErrors, UseFormRegister, RegisterOptions } from "react-hook-form";

interface FormInputProps {
  label: string;
  name: string;
  register: UseFormRegister<any>;
  type?: string;
  errors: FieldErrors;
  placeholder?: string;
  rules?: RegisterOptions; // ✅ Allow passing custom validation rules
}

const FormInput: React.FC<FormInputProps> = ({
  label,
  name,
  register,
  type = "text",
  errors,
  placeholder,
  rules,
}) => {
  return (
    <div className="flex flex-col">
      {/* ✅ Accessible label */}
      <label htmlFor={name} className="text-gray-700 text-sm font-medium mb-1">
        {label}
      </label>

      <input
        id={name}
        type={type}
        placeholder={placeholder}
        {...register(name, rules || { required: `${label} is required` })}
        className={`text-black border rounded-lg p-3 w-full focus:outline-none focus:ring-2 
          ${
            errors[name]
              ? "border-red-500 focus:ring-red-400"
              : "border-gray-300 focus:ring-yellow-400"
          }`}
      />

      {errors[name] && (
        <span className="text-red-500 text-sm mt-1">
          {String(errors[name]?.message)}
        </span>
      )}
    </div>
  );
};

export default FormInput;
