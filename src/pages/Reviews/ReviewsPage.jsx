import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useSelector, useDispatch } from "react-redux";
import { FaStar, FaPenNib, FaCommentDots, FaAward } from "react-icons/fa";
import toast from "react-hot-toast";
import { addReview } from "../../features/reviews/reviewSlice";
import { HOTELS_DATA } from "../../constants/mockData";
import MainLayout from "../../layouts/MainLayout";
import SectionTitle from "../../components/common/SectionTitle";
import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import Button from "../../components/common/Button";
import ReviewCard from "../../components/cards/ReviewCard";

// Validation schema
const schema = yup.object().shape({
  hotelId: yup.string().required("Please select the property you stayed at"),
  rating: yup.number().min(1, "Please choose a rating of at least 1 star").max(5).required(),
  comment: yup.string().min(10, "Comments must be at least 10 characters").max(300, "Comments must be under 300 characters").required("Comments are required"),
});

/**
 * Premium ReviewsPage containing user testimonial submissions and rating checklists.
 */
const ReviewsPage = () => {
  const dispatch = useDispatch();
  const userReviews = useSelector((state) => state.reviews.userReviews);
  const currentUser = useSelector((state) => state.auth.user);

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      hotelId: "",
      rating: 5,
      comment: ""
    }
  });

  const activeRating = watch("rating");

  const onSubmit = (data) => {
    const targetHotel = HOTELS_DATA.find((h) => h.id === data.hotelId);
    
    const newReviewRecord = {
      id: `rev-${Math.floor(1000 + Math.random() * 9000)}`,
      hotelId: data.hotelId,
      hotelName: targetHotel?.name || "Royal Crest Collection Stay",
      rating: data.rating,
      date: "Today",
      comment: data.comment,
      author: currentUser?.name || "Sovereign Member",
      avatar: currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
    };

    dispatch(addReview(newReviewRecord));
    toast.success("Thank you. Your stately feedback has been registered.", {
      className: "toast-luxury"
    });
    
    reset();
  };

  const hotelOptions = HOTELS_DATA.map((h) => ({
    value: h.id,
    label: h.name
  }));

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-6 pt-12 flex flex-col gap-8">
        
        {/* Section title */}
        <SectionTitle
          title="Stately Chronicles & Feedback"
          subtitle="Your Privilege of Stately Reviews"
          align="left"
          className="mb-6"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Left Column: Form submission */}
          <div className="glass-card p-6 md:p-8 border border-white/5 rounded-xs shadow-xl relative overflow-hidden">
            <div className="absolute top-[-30%] left-[-20%] w-[50%] h-[50%] rounded-full bg-gold-400/5 blur-[80px] pointer-events-none" />

            <h3 className="font-serif text-lg text-white font-medium tracking-wide flex items-center gap-2 pb-3 border-b border-white/5 mb-6">
              <FaPenNib className="text-gold-400" size={14} />
              Chronicle a Review stay
            </h3>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
              
              {/* Hotel selection */}
              <Select
                label="Destination Resort"
                name="hotelId"
                placeholder="Choose property..."
                options={hotelOptions}
                error={errors.hotelId}
                {...register("hotelId")}
              />

              {/* Star selector */}
              <div className="flex flex-col gap-2.5">
                <label className="text-xs uppercase tracking-wider text-gold-500 font-semibold font-serif">
                  Stately Rating
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setValue("rating", star)}
                      className="p-1 cursor-pointer transition-colors duration-300"
                    >
                      <FaStar
                        size={24}
                        className={star <= activeRating ? "text-gold-400" : "text-neutral-700"}
                      />
                    </button>
                  ))}
                </div>
                {errors.rating && (
                  <span className="text-xs text-red-400">{errors.rating.message}</span>
                )}
              </div>

              {/* Review Text */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider text-gold-500 font-semibold font-serif">
                  Detailed Experience Feedback
                </label>
                <textarea
                  placeholder="Share details of your stay (e.g. room aesthetics, butler responsiveness, gourmet experiences, private deck comforts)..."
                  rows={4}
                  className="w-full p-4 bg-neutral-900/60 border border-white/10 rounded-xs text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-gold-400 transition-colors custom-scrollbar"
                  {...register("comment")}
                />
                {errors.comment && (
                  <span className="text-xs text-red-400">{errors.comment.message}</span>
                )}
              </div>

              <Button type="submit" variant="gold" fullWidth className="font-bold tracking-widest text-xs py-3.5 mt-2">
                SUBMIT CHRONICLE REVIEW
              </Button>

            </form>
          </div>

          {/* Right Column: Historical logs lists */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="flex items-center gap-3 pb-3 border-b border-white/5 font-serif text-lg text-white font-medium">
              <FaCommentDots className="text-gold-400" />
              Your Chronicle Contributions
            </div>

            {userReviews.length === 0 ? (
              <div className="p-8 text-center text-xs text-neutral-500 font-semibold bg-neutral-900/30 border border-white/5">
                You have not contributed any stately reviews yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {userReviews.map((rev) => (
                  <ReviewCard key={rev.id} review={rev} />
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </MainLayout>
  );
};

export default ReviewsPage;
