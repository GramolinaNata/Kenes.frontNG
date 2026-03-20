// import { Controller, useForm } from "react-hook-form";
// import { LabeledInput } from "@/shared";
// import { useLoginMutation } from "@/features/authentication";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { createLoginSchema } from "@/features/authentication/lib/zod";
// import { useNavigate } from "react-router-dom";

// export function LoginWidget() {
//   const router = useNavigate();
//   const schema = createLoginSchema();

//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: zodResolver(schema),
//     defaultValues: {
//       login: "",
//       password: "",
//     },
//   });

//   const { mutate, isPending, error: apiError } = useLoginMutation();

//   async function onSubmit(loginData: any) {
//     try {
//       await mutate(
//         {
//           login: loginData.login,
//           password: loginData.password,
//         },
//         {
//           onSuccess: () => {
//             router("/");
//           },
//         }
//       );
//     } catch (err) {
//       console.error("Ошибка логина", err);
//     }
//   }

//   return (
//     <div className="bg-[#1F74EC] w-full min-h-screen flex flex-col items-center pt-48">
//       <div className="bg-white w-full max-w-md flex-1 rounded-t-2xl p-5 flex flex-col">
//         <div className="flex-1 overflow-y-auto">
//           <form
//             onSubmit={handleSubmit(onSubmit)}
//             className="flex flex-col gap-4"
//           >
//             <div className="grid">
//               <span className="font-semibold text-[22px]">ВОЙТИ</span>
//             </div>

//             <div className="grid gap-[33px] pb-4 max-w-[331px] px-2">
//               <div className="w-full flex flex-col gap-2">
//                 <span className="pt-[20px] font-medium text-[22px]">
//                   Данные
//                 </span>

//                 {/* login */}
//                 <Controller
//                   name="login"
//                   control={control}
//                   render={({ field }) => (
//                     <LabeledInput
//                       label="login"
//                       type="login"
//                       placeholder="+7777777777"
//                       {...field}
//                       // onChange={(e) => {
//                       //   const value = e.target.value;
//                       //   if (!value.startsWith("+")) {
//                       //     field.onChange("+" + value.replace(/\D+/g, ""));
//                       //   } else {
//                       //     field.onChange(
//                       //       "+" + value.slice(1).replace(/\D+/g, "")
//                       //     );
//                       //   }
//                       // }}
//                       value={field.value}
//                     />
//                   )}
//                 />

//                 {errors.login && (
//                   <p className="text-red-500 text-xs font-medium">
//                     {errors.login.message as string}
//                   </p>
//                 )}

//                 {/* PASSWORD */}
//                 <Controller
//                   name="password"
//                   control={control}
//                   render={({ field }) => (
//                     <LabeledInput
//                       label="ПАРОЛЬ"
//                       type="password"
//                       placeholder="Введите свой пароль"
//                       {...field}
//                     />
//                   )}
//                 />

//                 {errors.password && (
//                   <p className="text-red-500 text-xs font-medium">
//                     {errors.password.message as string}
//                   </p>
//                 )}

//                 {/* API error */}
//                 {apiError && (
//                   <p className="text-red-500 text-sm mt-2 font-medium bg-red-50 p-2 rounded">
//                     Код ошибки: {apiError.message}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <button
//                   type="submit"
//                   disabled={isPending}
//                   className="bg-[#1F74EC] text-white font-medium rounded-[21px] w-full max-w-[313px] h-[42px] hover:bg-blue-700 transition-colors disabled:bg-gray-400"
//                 >
//                   {isPending ? "Загрузка..." : "Войти"}
//                 </button>
//               </div>
//             </div>
//           </form>
//         </div>

//         <div className="flex-shrink-0 pt-4">
//           <div className="flex flex-col items-center gap-3">
//             <a href="/auth/select">
//               <span className="text-sm text-[#1F74EC] hover:text-blue-600 transition-colors cursor-pointer">
//                 У вас нет аккаунта?
//               </span>
//             </a>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { Controller, useForm } from "react-hook-form";
import { LabeledInput } from "@/shared";
import { useLoginMutation } from "@/features/authentication";
import { zodResolver } from "@hookform/resolvers/zod";
import { createLoginSchema } from "@/features/authentication/lib/zod";
import { useNavigate } from "react-router-dom";
import { Scale, ArrowRight, FileText, ShieldCheck, CheckCircle } from "lucide-react";

export function LoginWidget() {
  const router = useNavigate();
  const schema = createLoginSchema();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { login: "", password: "" },
  });

  const { mutate, isPending, error: apiError } = useLoginMutation();

  async function onSubmit(loginData: any) {
    try {
      await mutate(
        { login: loginData.login, password: loginData.password },
        { onSuccess: () => router("/") }
      );
    } catch (err) {
      console.error("Ошибка логина", err);
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f1f5f9",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      fontFamily: "-apple-system, system-ui, sans-serif",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Фон */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(circle, #94a3b8 1px, transparent 1px)",
        backgroundSize: "32px 32px",
        opacity: 0.18,
        pointerEvents: "none",
      }}/>
      <div style={{
        position: "absolute", bottom: "-250px", right: "-250px",
        width: "700px", height: "700px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 65%)",
        pointerEvents: "none",
      }}/>
      <div style={{
        position: "absolute", top: "-200px", left: "-200px",
        width: "600px", height: "600px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 65%)",
        pointerEvents: "none",
      }}/>

      {/* ── Floating card 1 — левый верх ── */}
      <div style={{
        position: "absolute", top: "18%", left: "6%",
        width: "210px",
        background: "rgba(255,255,255,0.55)", backdropFilter: "blur(12px)",
        borderRadius: "16px", padding: "13px 15px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        border: "1px solid rgba(226,232,240,0.7)",
        animation: "float1 6s ease-in-out infinite",
        pointerEvents: "none",
        opacity: 0.75,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "9px" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "rgba(239,246,255,0.8)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <FileText style={{ width: "14px", height: "14px", color: "#93c5fd" }} />
          </div>
          <div>
            <div style={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Заявление создано</div>
            <div style={{ fontSize: "11px", color: "#94a3b8" }}>ИИ обработал данные</div>
          </div>
        </div>
        <div style={{ height: "3px", background: "#f1f5f9", borderRadius: "2px", overflow: "hidden" }}>
          <div style={{ height: "100%", background: "linear-gradient(90deg, #93c5fd, #a5b4fc)", borderRadius: "2px", animation: "barfill 3s ease-in-out infinite alternate" }} />
        </div>
        <div style={{ fontSize: "10px", color: "#cbd5e1", marginTop: "5px" }}>2 минуты назад</div>
      </div>

      {/* ── Floating card 2 — правый верх ── */}
      <div style={{
        position: "absolute", top: "14%", right: "5%",
        width: "196px",
        background: "rgba(255,255,255,0.55)", backdropFilter: "blur(12px)",
        borderRadius: "16px", padding: "13px 15px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        border: "1px solid rgba(226,232,240,0.7)",
        animation: "float2 7s ease-in-out infinite",
        pointerEvents: "none",
        opacity: 0.75,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "rgba(209,250,229,0.6)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <ShieldCheck style={{ width: "14px", height: "14px", color: "#6ee7b7" }} />
          </div>
          <div>
            <div style={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Подписано ЭЦП</div>
            <div style={{ fontSize: "11px", color: "#94a3b8" }}>Документ отправлен</div>
          </div>
        </div>
      </div>

      {/* ── Floating card 3 — правый низ ── */}
      <div style={{
        position: "absolute", bottom: "16%", right: "6%",
        width: "184px",
        background: "rgba(255,255,255,0.55)", backdropFilter: "blur(12px)",
        borderRadius: "16px", padding: "13px 15px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        border: "1px solid rgba(226,232,240,0.7)",
        animation: "float3 5.5s ease-in-out infinite",
        pointerEvents: "none",
        opacity: 0.75,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "rgba(238,242,255,0.7)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <CheckCircle style={{ width: "14px", height: "14px", color: "#a5b4fc" }} />
          </div>
          <div>
            <div style={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Решение принято</div>
            <div style={{ fontSize: "11px", color: "#94a3b8" }}>Банк ответил</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: "4px", paddingTop: "6px", borderTop: "1px solid #f1f5f9" }}>
          <span style={{ fontSize: "17px", fontWeight: 900, color: "#94a3b8", letterSpacing: "-0.8px" }}>87<span style={{ fontSize: "12px", color: "#a5b4fc" }}>%</span></span>
          <span style={{ fontSize: "11px", color: "#cbd5e1" }}>успешных</span>
        </div>
      </div>

      {/* ── Основной контент ── */}
      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: "400px" }}>

        {/* Логотип */}
        <a href="/" style={{
          display: "flex", alignItems: "center", gap: "8px",
          textDecoration: "none", marginBottom: "32px",
        }}>
          <Scale style={{ width: "24px", height: "24px", color: "#2563eb" }} />
          <span style={{ fontSize: "16px", fontWeight: 800, color: "#0f172a", letterSpacing: "-0.4px" }}>
            KenesHab
          </span>
        </a>

        {/* Карточка */}
        <div style={{
          background: "#ffffff",
          borderRadius: "20px",
          border: "1px solid #e2e8f0",
          boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 16px 40px rgba(0,0,0,0.07)",
          overflow: "hidden",
        }}>
          {/* Шапка */}
          <div style={{ padding: "28px 32px 22px", borderBottom: "1px solid #f1f5f9" }}>
            <h1 style={{
              fontSize: "22px", fontWeight: 900, color: "#0f172a",
              letterSpacing: "-0.7px", marginBottom: "3px",
            }}>Вход в систему</h1>
            <p style={{ fontSize: "13px", color: "#94a3b8" }}>Личный кабинет KenesHab</p>
          </div>

          {/* Форма */}
          <div style={{ padding: "24px 32px 28px" }}>
            <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

              <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Логин</label>
                <Controller
                  name="login"
                  control={control}
                  render={({ field }) => (
                    <LabeledInput
                      label="login"
                      type="login"
                      placeholder="+7 777 777 77 77"
                      {...field}
                      value={field.value}
                    />
                  )}
                />
                {errors.login && (
                  <p style={{ fontSize: "12px", color: "#ef4444", fontWeight: 500 }}>
                    {errors.login.message as string}
                  </p>
                )}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Пароль</label>
                <Controller
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <LabeledInput
                      label="ПАРОЛЬ"
                      type="password"
                      placeholder="Введите пароль"
                      {...field}
                    />
                  )}
                />
                {errors.password && (
                  <p style={{ fontSize: "12px", color: "#ef4444", fontWeight: 500 }}>
                    {errors.password.message as string}
                  </p>
                )}
              </div>

              {apiError && (
                <div style={{
                  background: "#fef2f2", border: "1px solid #fecaca",
                  borderRadius: "10px", padding: "10px 14px",
                  fontSize: "13px", color: "#dc2626", fontWeight: 500,
                }}>
                  {apiError.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isPending}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "7px",
                  width: "100%", padding: "13px",
                  background: isPending ? "#94a3b8" : "linear-gradient(135deg, #2563eb, #4f46e5)",
                  color: "#fff", border: "none", borderRadius: "12px",
                  fontSize: "14px", fontWeight: 700,
                  cursor: isPending ? "not-allowed" : "pointer",
                  boxShadow: isPending ? "none" : "0 4px 16px rgba(37,99,235,0.28)",
                  transition: "all .2s",
                  marginTop: "2px",
                }}
                onMouseEnter={e => {
                  if (!isPending) {
                    e.currentTarget.style.transform = "translateY(-1px)";
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(37,99,235,0.38)";
                  }
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = isPending ? "none" : "0 4px 16px rgba(37,99,235,0.28)";
                }}
              >
                {isPending ? "Загрузка..." : "Войти"}
                {!isPending && <ArrowRight style={{ width: "14px", height: "14px" }} />}
              </button>
            </form>
          </div>

          {/* Футер карточки */}
          <div style={{
            padding: "16px 32px",
            background: "#f8fafc",
            borderTop: "1px solid #f1f5f9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
          }}>
            <span style={{ fontSize: "13px", color: "#94a3b8" }}>Нет аккаунта?</span>
            <a href="/auth/select" style={{
              fontSize: "13px", fontWeight: 700, color: "#2563eb",
              textDecoration: "none", transition: "color .18s",
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "#1d4ed8")}
              onMouseLeave={e => (e.currentTarget.style.color = "#2563eb")}
            >
              Зарегистрироваться
            </a>
          </div>
        </div>

        <p style={{ marginTop: "20px", fontSize: "12px", color: "#94a3b8", textAlign: "center" }}>
          Казахстан · Досудебное урегулирование долгов
        </p>
      </div>

      <style>{`
        @keyframes float1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes float3 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
        @keyframes barfill { 0%{width:30%} 100%{width:88%} }
      `}</style>
    </div>
  );
}