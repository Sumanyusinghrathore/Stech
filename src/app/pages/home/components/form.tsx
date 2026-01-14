"use client";
import FormInput from "@/app/components/FormInput/FormInput";
import React from "react";
import { useForm } from "react-hook-form";

type FormValues = {
  company: string;
  name: string;
  phone: string;
  email: string;
  project: string;
  privacy: boolean;
};

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    console.log("Form Data:", data);
    reset();
  };

  return (
    <div className="bg-white py-16 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8">
        {/* Left Image */}
        <div className="w-full md:w-1/2 h-48 md:h-80">
          <img
            src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c"
            alt="Team Work"
            className="rounded-lg w-full h-full object-cover"
          />
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 bg-white shadow-2xl rounded-tl-[40px] rounded-br-[40px] p-6 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Connect With Your <br /> Next Great Hire Today!
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Company"
                name="company"
                register={register}
                errors={errors}
                placeholder="Company"
              />
              <FormInput
                label="Your Name"
                name="name"
                register={register}
                errors={errors}
                placeholder="Your Name"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Phone Number"
                name="phone"
                register={register}
                errors={errors}
                placeholder="Phone Number"
              />
              <FormInput
                label="Email"
                name="email"
                register={register}
                errors={errors}
                type="email"
                placeholder="Email"
              />
            </div>

            <div>
              <textarea
                placeholder="Project Detail"
                {...register("project", {
                  required: "Project detail is required",
                })}
                rows={3}
                className={`text-black border rounded-lg p-3 w-full focus:outline-none focus:ring-2 
                  ${
                    errors.project
                      ? "border-red-500 focus:ring-red-400"
                      : "border-gray-300 focus:ring-yellow-400"
                  }`}
              />
              {errors.project && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.project.message}
                </span>
              )}
            </div>

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                {...register("privacy", {
                  required: "You must accept the privacy policy",
                })}
                className={`mt-1 w-4 h-4 rounded border 
                  ${errors.privacy ? "border-red-500" : "border-gray-300"}`}
              />
              <p className="text-sm text-gray-600">
                By sending this form I confirm that I have read and accept the{" "}
                <span className="text-blue-600 underline cursor-pointer">
                  Privacy Policy
                </span>
              </p>
            </div>
            {errors.privacy && (
              <span className="text-red-500 text-sm mt-1 block">
                {errors.privacy.message}
              </span>
            )}

            <button
              type="submit"
              className="bg-yellow-400 text-white px-6 py-3 rounded-lg shadow hover:bg-yellow-500 transition w-full md:w-auto"
            >
              GET CONSULTATION
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
