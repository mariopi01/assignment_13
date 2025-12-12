
// import { useState } from "react";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useMutation } from "@tanstack/react-query";
// import { useDispatch } from "react-redux";
// import axios, { AxiosError } from "axios";
// import { Eye, EyeOff, Check, Loader2 } from "lucide-react"; // Hapus Utensils
// import { clsx } from "clsx";
// import { setCredentials } from "@/redux/slices/authSlice";
// import { useNavigate } from "react-router-dom";

// // --- VALIDATION SCHEMAS (ZOD) ---

// const loginSchema = z.object({
//   email: z.string().email("Invalid email address"),
//   password: z.string().min(1, "Password is required"),
// });

// const registerSchema = z.object({
//   name: z.string().min(2, "Name must be at least 2 characters"),
//   email: z.string().email("Invalid email address"),
//   phone: z.string().min(10, "Phone number must be valid"),
//   password: z.string().min(6, "Password must be at least 6 characters"),
//   confirmPassword: z.string(),
// }).refine((data) => data.password === data.confirmPassword, {
//   message: "Passwords don't match",
//   path: ["confirmPassword"],
// });

// type LoginFormValues = z.infer<typeof loginSchema>;
// type RegisterFormValues = z.infer<typeof registerSchema>;

// // --- API FUNCTIONS ---

// const API_URL = "https://restaurant-be-400174736012.asia-southeast2.run.app/api/auth";

// const registerUser = async (data: RegisterFormValues) => {
//   // eslint-disable-next-line @typescript-eslint/no-unused-vars
//   const { confirmPassword, ...payload } = data;
//   const response = await axios.post(`${API_URL}/register`, payload);
//   return response.data;
// };

// const loginUser = async (data: LoginFormValues) => {
//   const response = await axios.post(`${API_URL}/login`, data);
//   return response.data;
// };

// export default function AuthPage() {
//   const [authType, setAuthType] = useState<"signin" | "signup">("signin");
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
//   const dispatch = useDispatch();


//   // 2. INISIALISASI NAVIGATE
//   const navigate = useNavigate();


//   // --- FORMS SETUP ---
  
//   const loginForm = useForm<LoginFormValues>({
//     resolver: zodResolver(loginSchema),
//   });

//   const registerForm = useForm<RegisterFormValues>({
//     resolver: zodResolver(registerSchema),
//   });

//   // --- MUTATIONS (API CALLS) ---

//   const loginMutation = useMutation({
//     mutationFn: loginUser,
//     onSuccess: (data) => {
//       dispatch(setCredentials({ user: data.data.user, token: data.data.token }));
//       alert("Login successful! Welcome " + data.data.user.name);
//       navigate("/");
//     },
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     onError: (error: AxiosError<any>) => {
//       alert(error.response?.data?.message || "Login failed");
//     },
//   });

//   const registerMutation = useMutation({
//     mutationFn: registerUser,
//     onSuccess: () => {
//       alert("Registration successful! Please login.");
//       setAuthType("signin");
//     },
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     onError: (error: AxiosError<any>) => {
//       alert(error.response?.data?.message || "Registration failed");
//     },
//   });

//   // --- HANDLERS ---

//   const onLoginSubmit = (data: LoginFormValues) => {
//     loginMutation.mutate(data);
//   };

//   const onRegisterSubmit = (data: RegisterFormValues) => {
//     registerMutation.mutate(data);
//   };

//   const handleTabSwitch = (type: "signin" | "signup") => {
//     setAuthType(type);
//     loginForm.reset();
//     registerForm.reset();
//   };

//   return (
//     <div className="flex min-h-screen w-full bg-white font-sans">
      
//       {/* --- COLUMN KIRI (Image) --- */}
//       <div className="hidden md:block md:w-1/2 relative bg-gray-50">
//         <img
//           src="./login_image.png" 
//           alt="Food Background"
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//       </div>

//       {/* --- COLUMN KANAN (Form) --- */}
//       <div className="w-full md:w-1/2 flex items-center justify-center p-4">
        
//         <div className="w-[374px] flex flex-col gap-5">
          
//           {/* 1. Logo + Foody (UPDATED) */}
//           <div className="flex items-center gap-2">
//             {/* Menggunakan foody_logo.png */}
//             <img 
//               src="./foody_logo.png" 
//               alt="Foody Logo" 
//               className="w-10 h-10 object-contain" 
//             />
//             <span className="font-extrabold text-[30px] leading-tight text-[#0A0D12]">
//               Foody
//             </span>
//           </div>

//           {/* 2. Welcome Back / Join Us */}
//           <h1 className="font-extrabold text-[30px] leading-tight text-[#0A0D12]">
//             {authType === "signin" ? "Welcome Back" : "Create Account"}
//           </h1>

//           {/* 3. Subtitle */}
//           <p className="font-medium text-[16px] leading-normal -tracking-[0.03em] text-gray-500">
//             Good to see you again! Let’s eat
//           </p>

//           {/* 4. Tab Container */}
//           <div className="w-[374px] h-14 rounded-2xl p-2 bg-neutral-100 flex gap-2">
//             <button
//               type="button"
//               onClick={() => handleTabSwitch("signin")}
//               className={clsx(
//                 "flex-1 rounded-xl text-sm font-bold transition-all duration-200 cursor-pointer flex items-center justify-center",
//                 authType === "signin"
//                   ? "bg-white text-black shadow-[0px_0px_20px_0px_#CBCACA40]"
//                   : "text-gray-500 hover:text-black"
//               )}
//             >
//               Sign in
//             </button>
//             <button
//               type="button"
//               onClick={() => handleTabSwitch("signup")}
//               className={clsx(
//                 "flex-1 rounded-xl text-sm font-bold transition-all duration-200 cursor-pointer flex items-center justify-center",
//                 authType === "signup"
//                   ? "bg-white text-black shadow-[0px_0px_20px_0px_#CBCACA40]"
//                   : "text-gray-500 hover:text-black"
//               )}
//             >
//               Sign up
//             </button>
//           </div>

//           {/* --- FORM SECTION --- */}
          
//           {/* LOGIN FORM */}
//           {authType === "signin" && (
//             <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="flex flex-col gap-5 mt-2">
              
//               <InputGroup 
//                 label="Email" 
//                 type="email" 
                
//                 {...loginForm.register("email")}
//                 error={loginForm.formState.errors.email?.message}
//               />

//               <InputGroup 
//                 label="Password" 
//                 type={showPassword ? "text" : "password"} 
//                 isPassword 
//                 onTogglePassword={() => setShowPassword(!showPassword)}
//                 showPassword={showPassword}
//                 {...loginForm.register("password")}
//                 error={loginForm.formState.errors.password?.message}
//               />

//               <div className="flex items-center gap-2">
//                 <div className="relative flex items-center">
//                     <input
//                     type="checkbox"
//                     id="remember"
//                     className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-gray-300 checked:bg-primary-100 checked:border-primary-100 transition-all"
//                     />
//                     {/* Icon Check absolute di tengah, default hidden (opacity-0), muncul saat peer checked */}
//                     <Check 
//                     className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" 
//                     strokeWidth={3} /* Opsional: menebalkan garis centang */
//                     />
//                 </div>
//                 <label htmlFor="remember" className="text-sm font-medium text-gray-600 cursor-pointer select-none">
//                     Remember Me
//                 </label>
//                 </div>

//               <button 
//                 disabled={loginMutation.isPending}
//                 className="w-[374px] h-12 rounded-[100px]  text-[#FDFDFD] font-bold text-sm bg-red-700 transition cursor-pointer flex items-center justify-center disabled:opacity-70"
//               >
//                 {loginMutation.isPending ? <Loader2 className="animate-spin" /> : "Sign In"}
//               </button>
//             </form>
//           )}

//           {/* REGISTER FORM */}
//           {authType === "signup" && (
//             <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="flex flex-col gap-5 mt-2">
              
//               <InputGroup 
//                 label="Name" 
//                 type="text" 
                
//                 {...registerForm.register("name")}
//                 error={registerForm.formState.errors.name?.message}
//               />
              
//               <InputGroup 
//                 label="Email" 
//                 type="email" 
//                 {...registerForm.register("email")}
//                 error={registerForm.formState.errors.email?.message}
//               />

//               <InputGroup 
//                 label="Phone Number" 
//                 type="tel" 
                
//                 {...registerForm.register("phone")}
//                 error={registerForm.formState.errors.phone?.message}
//               />

//               <InputGroup 
//                 label="Password" 
//                 type={showPassword ? "text" : "password"} 
//                 isPassword 
//                 onTogglePassword={() => setShowPassword(!showPassword)}
//                 showPassword={showPassword}
//                 {...registerForm.register("password")}
//                 error={registerForm.formState.errors.password?.message}
//               />

//               <InputGroup 
//                 label="Confirm Password" 
//                 type={showConfirmPassword ? "text" : "password"} 
//                 isPassword 
//                 onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
//                 showPassword={showConfirmPassword}
//                 {...registerForm.register("confirmPassword")}
//                 error={registerForm.formState.errors.confirmPassword?.message}
//               />

//               <button 
//                 disabled={registerMutation.isPending}
//                 className="w-[374px] h-12 rounded-[100px]  text-[#FDFDFD] font-bold text-sm bg-red-700 transition cursor-pointer flex items-center justify-center disabled:opacity-70"
//               >
//                 {registerMutation.isPending ? <Loader2 className="animate-spin" /> : "Register"}
//               </button>
//             </form>
//           )}

//         </div>
//       </div>
//     </div>
//   );
// }

// // --- Reusable Component untuk Input ---
// interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
//   label: string;
//   isPassword?: boolean;
//   showPassword?: boolean;
//   onTogglePassword?: () => void;
//   error?: string;
// }

// function InputGroup({ label, isPassword, showPassword, onTogglePassword, error, ...props }: InputProps) {
//   return (
//     <div className="flex flex-col gap-1">
//       <div className={clsx(
//           "relative w-[374px] h-14 rounded-xl border px-3 py-2 flex flex-col justify-center bg-white transition-all",
//           error ? "border-red-500 focus-within:ring-2 focus-within:ring-red-200" : "border-neutral-300 focus-within:ring-2 focus-within:ring-primary-100/20"
//         )}>
//         <label className="text-xs text-gray-400 font-medium mb-0.5">
//           {label}
//         </label>
//         <div className="flex items-center justify-between">
//           <input
//             {...props}
//             className="w-full text-sm font-medium text-[#0A0D12] outline-none bg-transparent placeholder:text-gray-300"
//           />
//           {isPassword && (
//             <button
//               type="button"
//               onClick={onTogglePassword}
//               className="text-gray-400 hover:text-gray-600 cursor-pointer"
//             >
//               {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//             </button>
//           )}
//         </div>
//       </div>
//       {error && <span className="text-red-500 text-xs ml-1">{error}</span>}
//     </div>
//   );
// }


import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import axios, { AxiosError } from "axios";
import { Eye, EyeOff, Check, Loader2 } from "lucide-react";
import { clsx } from "clsx";
import { setCredentials, setLocation } from "@/redux/slices/authSlice";
import { useNavigate } from "react-router-dom";

// --- VALIDATION SCHEMAS (ZOD) ---

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be valid"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type LoginFormValues = z.infer<typeof loginSchema>;
type RegisterFormValues = z.infer<typeof registerSchema>;

// --- API FUNCTIONS ---

const API_URL = "https://restaurant-be-400174736012.asia-southeast2.run.app/api/auth";

// PERBAIKAN: Typo "constkzregisterUser" -> "const registerUser"
const registerUser = async (data: RegisterFormValues) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { confirmPassword, ...payload } = data;
  const response = await axios.post(`${API_URL}/register`, payload);
  return response.data;
};

const loginUser = async (data: LoginFormValues) => {
  const response = await axios.post(`${API_URL}/login`, data);
  return response.data;
};

export default function AuthPage() {
  const [authType, setAuthType] = useState<"signin" | "signup">("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // --- FORMS SETUP ---
  
  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  // --- MUTATIONS (API CALLS) ---

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      // 1. Simpan Kredensial User
      dispatch(setCredentials({ user: data.data.user, token: data.data.token }));
      
      // 2. Logika Deteksi Lokasi
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            // Sukses dapat lokasi real
            const { latitude, longitude } = position.coords;
            dispatch(setLocation({ lat: latitude, long: longitude }));
            
            alert("Login successful! Welcome " + data.data.user.name);
            navigate("/");
          },
          (error) => {
            console.error("Location error:", error);
            // Gagal/Ditolak -> Pakai Default (Monas)
            dispatch(setLocation({ lat: -6.1754, long: 106.8272 }));
            
            alert("Login successful! Using default location.");
            navigate("/");
          }
        );
      } else {
        // Browser tidak support geolocation
        dispatch(setLocation({ lat: -6.1754, long: 106.8272 }));
        alert("Login successful!");
        navigate("/");
      }
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: AxiosError<any>) => {
      alert(error.response?.data?.message || "Login failed");
    },
  });

  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      alert("Registration successful! Please login.");
      setAuthType("signin");
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: AxiosError<any>) => {
      alert(error.response?.data?.message || "Registration failed");
    },
  });

  // --- HANDLERS ---

  const onLoginSubmit = (data: LoginFormValues) => {
    loginMutation.mutate(data);
  };

  const onRegisterSubmit = (data: RegisterFormValues) => {
    registerMutation.mutate(data);
  };

  const handleTabSwitch = (type: "signin" | "signup") => {
    setAuthType(type);
    loginForm.reset();
    registerForm.reset();
  };

  return (
    <div className="flex min-h-screen w-full bg-white font-sans">
      
      {/* --- COLUMN KIRI (Image) --- */}
      <div className="hidden md:block md:w-1/2 relative bg-gray-50">
        <img
          src="./login_image.png" 
          alt="Food Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* --- COLUMN KANAN (Form) --- */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-4">
        
        <div className="w-[374px] flex flex-col gap-5">
          
          <div className="flex items-center gap-2">
            <img 
              src="./foody_logo.png" 
              alt="Foody Logo" 
              className="w-10 h-10 object-contain" 
            />
            <span className="font-extrabold text-[30px] leading-tight text-[#0A0D12]">
              Foody
            </span>
          </div>

          <h1 className="font-extrabold text-[30px] leading-tight text-[#0A0D12]">
            {authType === "signin" ? "Welcome Back" : "Create Account"}
          </h1>

          <p className="font-medium text-[16px] leading-normal -tracking-[0.03em] text-gray-500">
            Good to see you again! Let’s eat
          </p>

          <div className="w-[374px] h-14 rounded-2xl p-2 bg-neutral-100 flex gap-2">
            <button
              type="button"
              onClick={() => handleTabSwitch("signin")}
              className={clsx(
                "flex-1 rounded-xl text-sm font-bold transition-all duration-200 cursor-pointer flex items-center justify-center",
                authType === "signin"
                  ? "bg-white text-black shadow-[0px_0px_20px_0px_#CBCACA40]"
                  : "text-gray-500 hover:text-black"
              )}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => handleTabSwitch("signup")}
              className={clsx(
                "flex-1 rounded-xl text-sm font-bold transition-all duration-200 cursor-pointer flex items-center justify-center",
                authType === "signup"
                  ? "bg-white text-black shadow-[0px_0px_20px_0px_#CBCACA40]"
                  : "text-gray-500 hover:text-black"
              )}
            >
              Sign up
            </button>
          </div>

          {/* --- FORM SECTION --- */}
          
          {authType === "signin" && (
            <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="flex flex-col gap-5 mt-2">
              
              <InputGroup 
                label="Email" 
                type="email" 
                {...loginForm.register("email")}
                error={loginForm.formState.errors.email?.message}
              />

              <InputGroup 
                label="Password" 
                type={showPassword ? "text" : "password"} 
                isPassword 
                onTogglePassword={() => setShowPassword(!showPassword)}
                showPassword={showPassword}
                {...loginForm.register("password")}
                error={loginForm.formState.errors.password?.message}
              />

              <div className="flex items-center gap-2">
                <div className="relative flex items-center">
                    <input
                    type="checkbox"
                    id="remember"
                    // PERBAIKAN: Menggunakan class dari theme index.css
                    className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-gray-300 checked:bg-primary-100 checked:border-primary-100 transition-all"
                    />
                    <Check 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" 
                    strokeWidth={3}
                    />
                </div>
                <label htmlFor="remember" className="text-sm font-medium text-gray-600 cursor-pointer select-none">
                    Remember Me
                </label>
                </div>

              <button 
                disabled={loginMutation.isPending}
                className="w-[374px] h-12 rounded-[100px]  text-[#FDFDFD] font-bold text-sm bg-red-700 transition cursor-pointer flex items-center justify-center disabled:opacity-70"
              >
                {loginMutation.isPending ? <Loader2 className="animate-spin" /> : "Sign In"}
              </button>
            </form>
          )}

          {authType === "signup" && (
            <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="flex flex-col gap-5 mt-2">
              
              <InputGroup 
                label="Name" 
                type="text" 
                {...registerForm.register("name")}
                error={registerForm.formState.errors.name?.message}
              />
              
              <InputGroup 
                label="Email" 
                type="email" 
                {...registerForm.register("email")}
                error={registerForm.formState.errors.email?.message}
              />

              <InputGroup 
                label="Phone Number" 
                type="tel" 
                {...registerForm.register("phone")}
                error={registerForm.formState.errors.phone?.message}
              />

              <InputGroup 
                label="Password" 
                type={showPassword ? "text" : "password"} 
                isPassword 
                onTogglePassword={() => setShowPassword(!showPassword)}
                showPassword={showPassword}
                {...registerForm.register("password")}
                error={registerForm.formState.errors.password?.message}
              />

              <InputGroup 
                label="Confirm Password" 
                type={showConfirmPassword ? "text" : "password"} 
                isPassword 
                onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
                showPassword={showConfirmPassword}
                {...registerForm.register("confirmPassword")}
                error={registerForm.formState.errors.confirmPassword?.message}
              />

              <button 
                disabled={registerMutation.isPending}
                className="w-[374px] h-12 rounded-[100px]  text-[#FDFDFD] font-bold text-sm bg-red-700 transition cursor-pointer flex items-center justify-center disabled:opacity-70"
              >
                {registerMutation.isPending ? <Loader2 className="animate-spin" /> : "Register"}
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}

// --- Reusable Component untuk Input ---
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  isPassword?: boolean;
  showPassword?: boolean;
  onTogglePassword?: () => void;
  error?: string;
}

function InputGroup({ label, isPassword, showPassword, onTogglePassword, error, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className={clsx(
          "relative w-[374px] h-14 rounded-xl border px-3 py-2 flex flex-col justify-center bg-white transition-all",
          error ? "border-red-500 focus-within:ring-2 focus-within:ring-red-200" : "border-neutral-300 focus-within:ring-2 focus-within:ring-primary-100/20"
        )}>
        <label className="text-xs text-gray-400 font-medium mb-0.5">
          {label}
        </label>
        <div className="flex items-center justify-between">
          <input
            {...props}
            className="w-full text-sm font-medium text-[#0A0D12] outline-none bg-transparent placeholder:text-gray-300"
          />
          {isPassword && (
            <button
              type="button"
              onClick={onTogglePassword}
              className="text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>
      </div>
      {error && <span className="text-red-500 text-xs ml-1">{error}</span>}
    </div>
  );
}