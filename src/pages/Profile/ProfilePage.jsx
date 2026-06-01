import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useSelector, useDispatch } from "react-redux";
import { FaUserCircle, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCrown, FaCalendarAlt } from "react-icons/fa";
import toast from "react-hot-toast";
import { updateProfile } from "../../features/auth/authSlice";
import MainLayout from "../../layouts/MainLayout";
import SectionTitle from "../../components/common/SectionTitle";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

// Validator schema
const schema = yup.object().shape({
  name: yup.string().min(3, "Name must be at least 3 characters").required("Full name is required"),
  phone: yup.string().min(8, "Phone must be at least 8 digits").required("Phone number is required"),
  location: yup.string().required("Location is required"),
  title: yup.string().required("Stately title is required"),
});

/**
 * Premium Protected ProfilePage for updating membership logs and concierge references.
 */
const ProfilePage = () => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.auth.user);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: currentUser?.name || "",
      phone: currentUser?.contactNumber || "",
      location: currentUser?.location || "",
      title: currentUser?.title || "Sovereign Gold Member"
    }
  });

  const onSubmit = (data) => {
    // Dispatch update
    dispatch(
      updateProfile({
        name: data.name,
        contactNumber: data.phone,
        location: data.location,
        title: data.title
      })
    );

    toast.success("Profile updates registered in sovereign rolls.", {
      className: "toast-luxury"
    });
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-6 pt-12 flex flex-col gap-8">
        
        {/* Section title */}
        <SectionTitle
          title="Sovereign Ledger"
          subtitle="Membership Profile Records"
          align="left"
          className="mb-6"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Left Column: Membership summary card */}
          <div className="glass-card p-6 border border-white/5 rounded-xs flex flex-col items-center gap-6 text-center shadow-xl relative overflow-hidden shrink-0">
            <div className="absolute top-[-30%] left-[-20%] w-[50%] h-[50%] rounded-full bg-gold-400/5 blur-[80px] pointer-events-none" />

            <div className="relative">
              <img
                src={currentUser?.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"}
                alt={currentUser?.name}
                className="w-24 h-24 rounded-full object-cover border border-gold-400/20"
              />
              <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-gold-400 border-2 border-black flex items-center justify-center text-black" title="Verified Sovereign Member">
                <FaCrown size={10} />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="font-serif text-lg text-white font-semibold tracking-wide">
                {currentUser?.name}
              </h3>
              <span className="text-[9px] uppercase tracking-widest text-gold-400 font-bold">
                {currentUser?.title}
              </span>
            </div>

            <div className="w-full border-t border-white/5 pt-4 flex flex-col gap-2.5 text-left text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <FaEnvelope className="text-gold-400/60" />
                <span>{currentUser?.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaPhone className="text-gold-400/60" />
                <span>{currentUser?.contactNumber}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-gold-400/60" />
                <span>{currentUser?.location}</span>
              </div>
              <div className="flex items-center gap-2 border-t border-white/5 pt-2.5 mt-1 text-[10px]">
                <FaCalendarAlt className="text-gold-400/60" />
                <span>MEMBER SINCE: <span className="text-white font-mono">{currentUser?.memberSince}</span></span>
              </div>
            </div>

          </div>

          {/* Right Column: Edit inputs */}
          <div className="md:col-span-2 glass-card p-6 md:p-8 border border-white/5 rounded-xs shadow-xl">
            <h3 className="font-serif text-lg text-white font-medium tracking-wide pb-3 border-b border-white/5 mb-6">
              Update Stately References
            </h3>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Full Stately Name"
                  name="name"
                  placeholder="Lord / Lady Name"
                  error={errors.name}
                  {...register("name")}
                />
                <Input
                  label="Stately Title"
                  name="title"
                  placeholder="Sovereign Gold Member"
                  error={errors.title}
                  {...register("title")}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Concierge Phone"
                  name="phone"
                  placeholder="+44 20 7946 0958"
                  error={errors.phone}
                  {...register("phone")}
                />
                <Input
                  label="Stately Location"
                  name="location"
                  placeholder="London, UK"
                  error={errors.location}
                  {...register("location")}
                />
              </div>

              {/* Immutable Email warning */}
              <div className="flex flex-col gap-1.5 opacity-50 select-none">
                <label className="text-xs uppercase tracking-wider text-gold-500 font-semibold font-serif">
                  Registered Email Address (Immutable)
                </label>
                <div className="relative flex items-center">
                  <div className="absolute left-4 text-gold-500">
                    <FaEnvelope size={18} />
                  </div>
                  <input
                    type="email"
                    disabled
                    value={currentUser?.email || ""}
                    className="w-full py-3 pl-12 pr-4 bg-neutral-900/40 border border-white/10 rounded-xs text-sm text-neutral-400 cursor-not-allowed"
                  />
                </div>
              </div>

              <Button type="submit" variant="gold" className="font-bold tracking-widest text-xs py-3.5 mt-2">
                SAVE PROFILE DETAILS
              </Button>

            </form>
          </div>

        </div>

      </div>
    </MainLayout>
  );
};

export default ProfilePage;
