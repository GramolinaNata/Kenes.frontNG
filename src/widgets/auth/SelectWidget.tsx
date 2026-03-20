// import { useState } from "react";

// export function SelectWidget() {
//   const [active, setActive] = useState("Заемщик");
//   const [expandedLawyer, setExpandedLawyer] = useState(false);
//   const [expandedCreditor, setExpandedCreditor] = useState(false);

//   const mainStatuses = [
//     {
//       name: "Заемщик",
//       link: "/auth/register/client",
//       type: "main",
//     },
//     {
//       name: "ЮРИСТ",
//       link: "/auth/register/lawyer?lawyer",
//       type: "main",
//       hasSubcategories: true,
//     },
//     {
//       name: "Кредитор",
//       link: "/auth/register/creditor?creditor",
//       type: "main",
//       hasSubcategories: true,
//     },
//   ];

//   const lawyerSubcategories = [
//     {
//       name: "Медиатор",
//       link: "/auth/register/lawyer?mediator",
//       parent: "ЮРИСТ",
//     },
//     {
//       name: "Омбудсмен",
//       link: "/auth/register/lawyer?ombudsman",
//       parent: "ЮРИСТ",
//     },
//   ];

//   const creditorSubcategories = [
//     {
//       name: "Банк",
//       link: "/auth/register/creditor?bank",
//       parent: "Кредитор",
//     },
//     {
//       name: "МФО",
//       link: "/auth/register/creditor?mfo",
//       parent: "Кредитор",
//     },
//   ];

//   const allStatuses = [
//     ...mainStatuses,
//     ...lawyerSubcategories,
//     ...creditorSubcategories,
//   ];

//   const activeLink = allStatuses.find((s) => s.name === active)?.link || "#";

//   const handleLawyerClick = () => {
//     setActive("ЮРИСТ");
//     setExpandedLawyer(!expandedLawyer);
//     // Закрываем кредитор если открыт
//     if (expandedCreditor) setExpandedCreditor(false);
//   };

//   const handleCreditorClick = () => {
//     setActive("Кредитор");
//     setExpandedCreditor(!expandedCreditor);
//     // Закрываем юриста если открыт
//     if (expandedLawyer) setExpandedLawyer(false);
//   };

//   const handleSubcategoryClick = (name: string) => {
//     setActive(name);
//   };

//   return (
//     <div className="bg-[#1F74EC] w-full min-h-screen flex flex-col items-center pt-6">
//       <div className="bg-white w-full max-w-md flex-1 rounded-t-2xl p-5 flex flex-col">
//         <div className="flex-1 overflow-y-auto">
//           <div className="flex flex-col gap-4">
//             <div className="grid">
//               <span className="font-semibold text-[22px]">Регистрация</span>
//               <span className="pt-[20px] font-medium text-[14px] text-[#969da6]">
//                 ВЫБРАТЬ СТАТУС
//               </span>
//             </div>

//             <div className="grid gap-[14px] pb-4">
//               {mainStatuses.map((item) => (
//                 <div key={item.name}>
//                   <div
//                     onClick={
//                       item.name === "ЮРИСТ"
//                         ? handleLawyerClick
//                         : item.name === "Кредитор"
//                           ? handleCreditorClick
//                           : () => setActive(item.name)
//                     }
//                     className={`flex items-center gap-[12px] rounded-[10px] px-[16px] py-[12px] cursor-pointer transition-colors duration-200 bg-white
//                       ${
//                         active === item.name ||
//                         (item.name === "ЮРИСТ" && expandedLawyer) ||
//                         (item.name === "Кредитор" && expandedCreditor)
//                           ? "border border-[#1F74EC]"
//                           : "border border-[#E6E6E6] hover:border-[#1F74EC]"
//                       }`}
//                   >
//                     <div className="min-w-[60px] min-h-[60px] rounded-[10px] bg-[repeating-linear-gradient(135deg,_#FF7E7E_0px,_#FF7E7E_2px,_transparent_2px,_transparent_8px)]" />

//                     <div className="flex-1 min-w-0">
//                       <p className="font-semibold text-[16px] leading-[20px] break-words">
//                         {item.name}
//                       </p>
//                     </div>

//                     {item.hasSubcategories && (
//                       <svg
//                         className={`w-5 h-5 transition-transform duration-200 ${
//                           (item.name === "ЮРИСТ" && expandedLawyer) ||
//                           (item.name === "Кредитор" && expandedCreditor)
//                             ? "rotate-180"
//                             : ""
//                         }`}
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M19 9l-7 7-7-7"
//                         />
//                       </svg>
//                     )}
//                   </div>

//                   {/* Подкатегории юриста */}
//                   {item.name === "ЮРИСТ" && expandedLawyer && (
//                     <div className="ml-8 mt-2 space-y-2">
//                       {lawyerSubcategories.map((sub) => (
//                         <div
//                           key={sub.name}
//                           onClick={() => handleSubcategoryClick(sub.name)}
//                           className={`flex items-center gap-[12px] rounded-[10px] px-[16px] py-[10px] cursor-pointer transition-colors duration-200 bg-white
//                             ${
//                               active === sub.name
//                                 ? "border border-[#1F74EC]"
//                                 : "border border-[#E6E6E6] hover:border-[#1F74EC]"
//                             }`}
//                         >
//                           <div className="min-w-[40px] min-h-[40px] rounded-[8px] bg-[repeating-linear-gradient(135deg,_#FF7E7E_0px,_#FF7E7E_2px,_transparent_2px,_transparent_8px)]" />

//                           <div className="flex-1 min-w-0">
//                             <p className="font-semibold text-[14px] leading-[18px] break-words">
//                               {sub.name}
//                             </p>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   )}

//                   {/* Подкатегории кредитора */}
//                   {item.name === "Кредитор" && expandedCreditor && (
//                     <div className="ml-8 mt-2 space-y-2">
//                       {creditorSubcategories.map((sub) => (
//                         <div
//                           key={sub.name}
//                           onClick={() => handleSubcategoryClick(sub.name)}
//                           className={`flex items-center gap-[12px] rounded-[10px] px-[16px] py-[10px] cursor-pointer transition-colors duration-200 bg-white
//                             ${
//                               active === sub.name
//                                 ? "border border-[#1F74EC]"
//                                 : "border border-[#E6E6E6] hover:border-[#1F74EC]"
//                             }`}
//                         >
//                           <div className="min-w-[40px] min-h-[40px] rounded-[8px] bg-[repeating-linear-gradient(135deg,_#FF7E7E_0px,_#FF7E7E_2px,_transparent_2px,_transparent_8px)]" />

//                           <div className="flex-1 min-w-0">
//                             <p className="font-semibold text-[14px] leading-[18px] break-words">
//                               {sub.name}
//                             </p>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//         <div className="flex-shrink-0 pt-4">
//           <div className="flex flex-col items-center gap-3">
//             <a href={activeLink} className="w-full flex justify-center">
//               <button className="bg-[#1F74EC] text-white font-medium rounded-[21px] w-full max-w-[313px] h-[42px] hover:bg-blue-700 transition-colors">
//                 Выбрать
//               </button>
//             </a>

//             <a href="/auth/login">
//               <span className="text-sm text-[#1F74EC] hover:text-blue-600 transition-colors cursor-pointer">
//                 У вас есть аккаунт?
//               </span>
//             </a>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { Scale, ArrowRight, User, Briefcase, Building2, ChevronRight, Users, Landmark, Shield, FileText, ShieldCheck, CheckCircle } from "lucide-react";

export function SelectWidget() {
  const [active, setActive] = useState("Заемщик");
  const [expandedLawyer, setExpandedLawyer] = useState(false);
  const [expandedCreditor, setExpandedCreditor] = useState(false);

  const mainStatuses = [
    { name: "Заемщик",  link: "/auth/register/client",           hasSubcategories: false },
    { name: "ЮРИСТ",    link: "/auth/register/lawyer?lawyer",     hasSubcategories: true  },
    { name: "Кредитор", link: "/auth/register/creditor?creditor", hasSubcategories: true  },
  ];

  const lawyerSubcategories = [
    { name: "Медиатор",  link: "/auth/register/lawyer?mediator"  },
    { name: "Омбудсмен", link: "/auth/register/lawyer?ombudsman" },
  ];

  const creditorSubcategories = [
    { name: "Банк", link: "/auth/register/creditor?bank" },
    { name: "МФО",  link: "/auth/register/creditor?mfo"  },
  ];

  const allStatuses = [...mainStatuses, ...lawyerSubcategories, ...creditorSubcategories];
  const activeLink = allStatuses.find((s) => s.name === active)?.link || "#";

  const handleLawyerClick = () => {
    setActive("ЮРИСТ");
    setExpandedLawyer(!expandedLawyer);
    if (expandedCreditor) setExpandedCreditor(false);
  };

  const handleCreditorClick = () => {
    setActive("Кредитор");
    setExpandedCreditor(!expandedCreditor);
    if (expandedLawyer) setExpandedLawyer(false);
  };

  const roles = [
    {
      name: "Заемщик",
      desc: "Урегулирование задолженности",
      icon: User,
      gradient: "linear-gradient(135deg, #2563eb, #4f46e5)",
      lightBg: "#eff6ff",
      lightColor: "#2563eb",
      hasSubcategories: false,
    },
    {
      name: "ЮРИСТ",
      desc: "Юридическое сопровождение",
      icon: Briefcase,
      gradient: "linear-gradient(135deg, #7c3aed, #6366f1)",
      lightBg: "#f5f3ff",
      lightColor: "#7c3aed",
      hasSubcategories: true,
    },
    {
      name: "Кредитор",
      desc: "Работа с обращениями",
      icon: Building2,
      gradient: "linear-gradient(135deg, #059669, #0891b2)",
      lightBg: "#ecfdf5",
      lightColor: "#059669",
      hasSubcategories: true,
    },
  ];

  const subRoles: Record<string, { name: string; icon: any; desc: string; link: string }[]> = {
    "ЮРИСТ": [
      { name: "Медиатор",  icon: Users,  desc: "Медиация споров",     link: "/auth/register/lawyer?mediator"  },
      { name: "Омбудсмен", icon: Shield, desc: "Защита прав граждан", link: "/auth/register/lawyer?ombudsman" },
    ],
    "Кредитор": [
      { name: "Банк", icon: Landmark,  desc: "Банковские услуги",   link: "/auth/register/creditor?bank" },
      { name: "МФО",  icon: Building2, desc: "Микрофинансирование", link: "/auth/register/creditor?mfo"  },
    ],
  };

  const activeRole = roles.find(r => r.name === active);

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

      {/* ── Фон ── */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(circle, #94a3b8 1px, transparent 1px)",
        backgroundSize: "32px 32px", opacity: 0.18, pointerEvents: "none",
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
        position: "absolute", top: "16%", left: "5%", width: "200px",
        background: "rgba(255,255,255,0.55)", backdropFilter: "blur(12px)",
        borderRadius: "16px", padding: "13px 15px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        border: "1px solid rgba(226,232,240,0.7)",
        animation: "float1 6s ease-in-out infinite",
        pointerEvents: "none", opacity: 0.75,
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
        position: "absolute", top: "12%", right: "4%", width: "190px",
        background: "rgba(255,255,255,0.55)", backdropFilter: "blur(12px)",
        borderRadius: "16px", padding: "13px 15px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        border: "1px solid rgba(226,232,240,0.7)",
        animation: "float2 7s ease-in-out infinite",
        pointerEvents: "none", opacity: 0.75,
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
        position: "absolute", bottom: "14%", right: "5%", width: "178px",
        background: "rgba(255,255,255,0.55)", backdropFilter: "blur(12px)",
        borderRadius: "16px", padding: "13px 15px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        border: "1px solid rgba(226,232,240,0.7)",
        animation: "float3 5.5s ease-in-out infinite",
        pointerEvents: "none", opacity: 0.75,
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
      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: "420px" }}>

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
            }}>Регистрация</h1>
            <p style={{ fontSize: "13px", color: "#94a3b8" }}>Кто вы на платформе?</p>
          </div>

          {/* Роли */}
          <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "8px" }}>
            {roles.map((role) => {
              const Icon = role.icon;
              const isActive = active === role.name;
              const isExpanded =
                role.name === "ЮРИСТ" ? expandedLawyer :
                role.name === "Кредитор" ? expandedCreditor : false;

              return (
                <div key={role.name}>
                  <div
                    onClick={
                      role.name === "ЮРИСТ"    ? handleLawyerClick   :
                      role.name === "Кредитор" ? handleCreditorClick :
                      () => setActive(role.name)
                    }
                    style={{
                      display: "flex", alignItems: "center", gap: "14px",
                      padding: "14px 16px", borderRadius: "14px", cursor: "pointer",
                      border: `1.5px solid ${isActive ? role.lightColor + "55" : "#f1f5f9"}`,
                      background: isActive ? role.lightBg : "#fafafa",
                      transition: "all .2s",
                    }}
                    onMouseEnter={e => {
                      if (!isActive) {
                        e.currentTarget.style.background = "#f8fafc";
                        e.currentTarget.style.borderColor = "#e2e8f0";
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isActive) {
                        e.currentTarget.style.background = "#fafafa";
                        e.currentTarget.style.borderColor = "#f1f5f9";
                      }
                    }}
                  >
                    <div style={{
                      width: "44px", height: "44px", borderRadius: "12px",
                      background: role.gradient, opacity: 0.9,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0, transition: "opacity .2s",
                    }}>
                      <Icon style={{ width: "20px", height: "20px", color: "#fff" }} />
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontSize: "14px", fontWeight: 800,
                        color: isActive ? "#0f172a" : "#374151",
                        letterSpacing: "-0.2px", marginBottom: "1px",
                      }}>{role.name}</div>
                      <div style={{ fontSize: "12px", color: "#94a3b8" }}>{role.desc}</div>
                    </div>

                    {role.hasSubcategories ? (
                      <ChevronRight style={{
                        width: "16px", height: "16px", color: "#94a3b8", flexShrink: 0,
                        transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)",
                        transition: "transform .2s",
                      }}/>
                    ) : (
                      <div style={{
                        width: "18px", height: "18px", borderRadius: "50%", flexShrink: 0,
                        border: `2px solid ${isActive ? role.lightColor : "#e2e8f0"}`,
                        background: isActive ? role.lightColor : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        transition: "all .2s",
                      }}>
                        {isActive && <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#fff" }}/>}
                      </div>
                    )}
                  </div>

                  {/* Подкатегории */}
                  {role.hasSubcategories && isExpanded && subRoles[role.name] && (
                    <div style={{ marginTop: "6px", marginLeft: "16px", display: "flex", flexDirection: "column", gap: "6px" }}>
                      {subRoles[role.name].map((sub) => {
                        const SubIcon = sub.icon;
                        const isSub = active === sub.name;
                        return (
                          <div
                            key={sub.name}
                            onClick={() => setActive(sub.name)}
                            style={{
                              display: "flex", alignItems: "center", gap: "12px",
                              padding: "11px 14px", borderRadius: "12px", cursor: "pointer",
                              border: `1.5px solid ${isSub ? role.lightColor + "55" : "#f1f5f9"}`,
                              background: isSub ? role.lightBg : "#fafafa",
                              transition: "all .2s",
                            }}
                            onMouseEnter={e => { if (!isSub) { e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.borderColor = "#e2e8f0"; }}}
                            onMouseLeave={e => { if (!isSub) { e.currentTarget.style.background = "#fafafa"; e.currentTarget.style.borderColor = "#f1f5f9"; }}}
                          >
                            <div style={{
                              width: "34px", height: "34px", borderRadius: "9px",
                              background: role.gradient, opacity: 0.75,
                              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                            }}>
                              <SubIcon style={{ width: "15px", height: "15px", color: "#fff" }} />
                            </div>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: "13px", fontWeight: 700, color: isSub ? "#0f172a" : "#374151" }}>{sub.name}</div>
                              <div style={{ fontSize: "11px", color: "#94a3b8" }}>{sub.desc}</div>
                            </div>
                            <div style={{
                              width: "16px", height: "16px", borderRadius: "50%", flexShrink: 0,
                              border: `2px solid ${isSub ? role.lightColor : "#e2e8f0"}`,
                              background: isSub ? role.lightColor : "transparent",
                              display: "flex", alignItems: "center", justifyContent: "center",
                              transition: "all .2s",
                            }}>
                              {isSub && <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#fff" }}/>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Футер */}
          <div style={{
            padding: "16px 24px 24px",
            background: "#f8fafc",
            borderTop: "1px solid #f1f5f9",
            display: "flex", flexDirection: "column", alignItems: "center", gap: "12px",
          }}>
            <a href={activeLink} style={{ width: "100%", textDecoration: "none" }}>
              <button style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: "7px",
                width: "100%", padding: "13px",
                background: activeRole?.gradient ?? "linear-gradient(135deg, #2563eb, #4f46e5)",
                color: "#fff", border: "none", borderRadius: "12px",
                fontSize: "14px", fontWeight: 700, cursor: "pointer",
                boxShadow: "0 4px 16px rgba(37,99,235,0.28)",
                transition: "all .2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(37,99,235,0.38)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(37,99,235,0.28)"; }}
              >
                Продолжить
                <ArrowRight style={{ width: "14px", height: "14px" }} />
              </button>
            </a>

            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              <span style={{ fontSize: "13px", color: "#94a3b8" }}>Уже есть аккаунт?</span>
              <a href="/auth/login" style={{
                fontSize: "13px", fontWeight: 700, color: "#2563eb", textDecoration: "none",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#1d4ed8")}
                onMouseLeave={e => (e.currentTarget.style.color = "#2563eb")}
              >Войти</a>
            </div>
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