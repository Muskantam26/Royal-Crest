import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaEnvelope, FaLock, FaCrown } from "react-icons/fa";
import toast from "react-hot-toast";
import { authStart, loginSuccess, authFailure } from "../../features/auth/authSlice";
import AuthLayout from "../../layouts/AuthLayout";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

// Schema validation
const schema = yup.object().shape({
  email: yup.string().email("Invalid stately email format").required("Stately email is required"),
  password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
});

/**
 * Premium luxury LoginPage with custom validation and automated redirection.
 */
const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading } = useSelector((state) => state.auth);

  // Redirection target
  const from = location.state?.from?.pathname || "/";

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: "guest@royalcrest.com",
      password: "password123"
    }
  });

  const onSubmit = (data) => {
    dispatch(authStart());
    
    // Simulate API connection latency
    setTimeout(() => {
      try {
        const dummyUser = {
          name: "Lord Marcus von Buelow",
          email: data.email,
          title: "Sovereign Executive Member",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
          memberSince: "May 2026",
          contactNumber: "+44 20 7946 0958",
          location: "London, UK"
        };
        const dummyToken = "jwt_royal_crest_sovereign_token_signature_xxxx_yyyy";
        
        dispatch(loginSuccess({ user: dummyUser, token: dummyToken }));
        toast.success("Welcome back, " + dummyUser.name + ". Your stately session is authenticated.", {
          className: "toast-luxury"
        });
        navigate(from, { replace: true });
      } catch (err) {
        dispatch(authFailure(err.message));
        toast.error("Auth session generation failed. Please try again.");
      }
    }, 1200);
  };

  return (
    <AuthLayout>
      <div className="flex flex-col gap-6">
        {/* Card heading */}
        <div className="text-center">
          <h2 className="font-serif text-2xl text-white tracking-wide font-normal mb-1.5">
            Sovereign Portal
          </h2>
          <p className="text-xs text-neutral-400">
            Sign in to access your luxury suite reservations.
          </p>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            label="Stately Email"
            name="email"
            type="email"
            placeholder="guest@royalcrest.com"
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

          {/* Remember me and forgot */}
          <div className="flex justify-between items-center text-xs pt-1.5 select-none font-medium">
            <label className="flex items-center gap-2 text-neutral-400 cursor-pointer">
              <input
                type="checkbox"
                className="rounded-xs border-white/10 bg-neutral-900 text-gold-400 focus:ring-gold-400/30 w-4 h-4 cursor-pointer accent-gold-400"
              />
              <span>Remember Session</span>
            </label>
            <button
              type="button"
              onClick={() => alert("Concierge desk instruction: A reset token email has been dispatched to your address.")}
              className="text-gold-400 hover:text-white transition-colors cursor-pointer"
            >
              Recover Key?
            </button>
          </div>

          <Button type="submit" variant="gold" fullWidth isLoading={loading} className="mt-4 font-bold tracking-widest text-xs py-3.5">
            AUTHENTICATE SESSION
          </Button>
        </form>

        {/* Navigation back toggle */}
        <div className="text-center text-xs text-neutral-500 font-semibold mt-2">
          New to the Collection?{" "}
          <Link to="/register" className="text-gold-400 hover:text-white transition-colors">
            Register Stately Account
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;
