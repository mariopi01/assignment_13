import { useState } from "react";
import { X, Star, Loader2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import axios from "axios";
import { clsx } from "clsx";
import { RootState } from "@/redux/store";

// Tipe data yang diterima dari MyOrders
interface ReviewData {
  transactionId: string;
  restaurantId: number;
  menuIds: number[];
}

interface ReviewProps {
  isOpen: boolean;
  onClose: () => void;
  data: ReviewData | null;
}

export default function Review({ isOpen, onClose, data }: ReviewProps) {
  const { token } = useSelector((state: RootState) => state.auth);
  const queryClient = useQueryClient();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  // --- API MUTATION ---
  const reviewMutation = useMutation({
    mutationFn: async () => {
      if (!data || !token) return;
      
      const payload = {
        transactionId: data.transactionId,
        restaurantId: data.restaurantId,
        star: rating,
        comment: comment,
        menuIds: data.menuIds
      };

      const response = await axios.post(
        "https://restaurant-be-400174736012.asia-southeast2.run.app/api/review",
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data;
    },
    onSuccess: () => {
      alert("Review created successfully!");
      // Refresh list order agar status tombol review terupdate (jika diperlukan logic tambahan)
      queryClient.invalidateQueries({ queryKey: ["myOrders"] }); 
      handleClose();
    },
    onError: (error: any) => {
      console.error("Review failed:", error);
      alert(error.response?.data?.message || "Failed to submit review");
    }
  });

  const handleSend = () => {
    if (rating === 0) {
      alert("Please give a rating first.");
      return;
    }
    reviewMutation.mutate();
  };

  const handleClose = () => {
    setRating(0);
    setComment("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    // OVERLAY
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      
      {/* CONTAINER UTAMA */}
      {/* width: 439; height: 518; padding: 24; radius: 16 */}
      <div className="w-[439px] h-[518px] bg-white rounded-[16px] p-[24px] flex flex-col gap-[24px] shadow-[0px_0px_20px_0px_#CBCACA40] relative">
        
        {/* 1. Header: Title & Close Icon */}
        <div className="flex justify-between items-center">
          <span className="text-xl font-extrabold text-[#0A0D12]">
            Give Review
          </span>
          <button 
            onClick={handleClose} 
            className="text-[#0A0D12] hover:text-gray-500 transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* 2 & 3. Rating Section (Center) */}
        <div className="flex flex-col items-center gap-4">
          <span className="text-md font-extrabold text-[#0A0D12]">
            Give Rating
          </span>
          
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((starIndex) => (
              <button
                key={starIndex}
                onClick={() => setRating(starIndex)}
                className="transition-transform hover:scale-110 focus:outline-none"
              >
                <Star 
                  size={32} 
                  fill={starIndex <= rating ? "#FDB022" : "#A4A7AE"} 
                  strokeWidth={0} 
                  className={starIndex <= rating ? "text-[#FDB022]" : "text-[#A4A7AE]"}
                />
              </button>
            ))}
          </div>
        </div>

        {/* 4. Comment Box */}
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Please share your thoughts about our service!"
          className="w-full h-[235px] rounded-[12px] border border-[#D5D7DA] p-[12px] pt-[8px] text-md text-[#0A0D12] placeholder-[#717680] resize-none outline-none focus:border-primary-100 transition"
        />

        {/* 5. Button Send */}
        <button
          onClick={handleSend}
          disabled={reviewMutation.isPending}
          className={clsx(
            "w-full h-[48px] rounded-[200px] bg-[#C12116] text-white font-bold text-md flex items-center justify-center gap-2 hover:bg-red-700 transition shadow-lg active:scale-95",
            reviewMutation.isPending && "opacity-70 cursor-not-allowed"
          )}
        >
          {reviewMutation.isPending ? <Loader2 className="animate-spin" /> : "Send"}
        </button>

      </div>
    </div>
  );
}