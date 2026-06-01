import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaUser, FaEnvelope, FaLock, FaCheck } from "react-icons/fa";
import toast from "react-hot-toast";
import { authStart, loginSuccess, authFailure } from "../../features/auth/authSlice";
import AuthLayout from "../../layouts/AuthLayout";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

// Schema validation
const schema = yup.object().shape({
  name: yup.string().min(3, "Name must be at least 3 characters").required("Stately name is required"),
  email: yup.string().email("Invalid stately email format").required("Stately email is required"),
  password: yup.string().min(6, "Secret Key must be at least 6 characters").required("Secret Key is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password"), null], "Secret Keys must match")
    .required("Please confirm your secret key"),
});

/**
 * Premium luxury RegisterPage with Yup validators.
 */
const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    dispatch(authStart());

    // Simulate API latency
    setTimeout(() => {
      try {
        const newUser = {
          name: data.name,
          email: data.email,
          title: "Sovereign Gold Member",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
          memberSince: "May 2026",
          contactNumber: "+44 20 7946 0958",
          location: "Not Specified"
        };
        const dummyToken = "jwt_royal_crest_sovereign_token_signature_xxxx_yyyy";

        dispatch(loginSuccess({ user: newUser, token: dummyToken }));
        toast.success("Welcome, " + newUser.name + ". Your stately account has been created.", {
          className: "toast-luxury"
        });
        navigate("/");
      } catch (err) {
        dispatch(authFailure(err.message));
        toast.error("Registration failed. Please consult the concierge desk.");
      }
    }, 1200);
  };

  return (
    <AuthLayout>
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="text-center">
          <h2 className="font-serif text-2xl text-white tracking-wide font-normal mb-1.5">
            Join the Collection
          </h2>
          <p className="text-xs text-neutral-400">
            Create an account to gain bespoke sanctuary access.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            label="Full Stately Name"
            name="name"
            placeholder="Lord / Lady Name"
            error={errors.name}
            icon={FaUser}
            {...register("name")}
          />

          <Input
            label="Stately Email"
            name="email"
            type="email"
            placeholder="username@domain.com"
            error={errors.email}
            icon={FaEnvelope}
            {...register("email")}
          />

          <Input
            label="Secret Key"
            name="password"
            type="password"
            placeholder="••••••••"
            error={errors.password}
            icon={FaLock}
            {...register("password")}
          />

          <Input
            label="Confirm Secret Key"
            name="confirmPassword"
            type="password"
            placeholder="••••••••"
            error={errors.confirmPassword}
            icon={FaLock}
            {...register("confirmPassword")}
          />

          {/* Terms checkbox */}
          <label className="flex items-start gap-2.5 text-xs text-neutral-400 cursor-pointer pt-1 select-none font-medium">
            <input
              type="checkbox"
              required
              className="rounded-xs border-white/10 bg-neutral-900 text-gold-400 focus:ring-gold-400/30 w-4 h-4 cursor-pointer accent-gold-400 mt-0.5"
            />
            <span className="leading-normal">
              I agree to the collection's sovereign regulations, privacy declarations, and butler covenants.
            </span>
          </label>

          <Button type="submit" variant="gold" fullWidth isLoading={loading} className="mt-4 font-bold tracking-widest text-xs py-3.5">
            REGISTER STATELY ACCOUNT
          </Button>
        </form>

        {/* Footer Link */}
        <div className="text-center text-xs text-neutral-500 font-semibold mt-2">
          Already a Member?{" "}
          <Link to="/login" className="text-gold-400 hover:text-white transition-colors">
            Access Sovereign Portal
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default RegisterPage;
