// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Sparkles,
//   ShieldCheck,
//   FileText,
//   Zap,
//   ArrowRight,
//   CheckCircle,
//   Scale,
//   Landmark,
//   Users,
//   TrendingUp,
//   AlertCircle,
//   FileWarning,
//   Award,
//   Bell,
//   PieChart,
//   Cpu,
//   Star,
//   ChevronRight,
//   Menu,
//   X,
//   PlayCircle,
//   Send,
//   HelpCircle,
// } from "lucide-react";

// // Компонент навигации
// const Navigation = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const navigate = useNavigate();

//   const navItems = [
//     { name: "Как это работает", href: "#process" },
//     { name: "Преимущества", href: "#features" },
//     { name: "Тарифы", href: "#pricing" },
//     { name: "Отзывы", href: "#testimonials" },
//   ];

//   return (
//     <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
//       <div className="container mx-auto px-4 sm:px-6">
//         <div className="flex items-center justify-between h-16 sm:h-20">
//           {/* Logo */}
//           <div className="flex items-center gap-2">
//             <Scale className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
//             <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//               KenesHab
//             </span>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center gap-8">
//             {navItems.map((item) => (
//               <a
//                 key={item.name}
//                 href={item.href}
//                 className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium"
//               >
//                 {item.name}
//               </a>
//             ))}
//           </div>

//           {/* Desktop Buttons */}
//           <div className="hidden md:flex items-center gap-3">
//             <button
//               onClick={() => navigate("/auth/login")}
//               className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
//             >
//               Войти
//             </button>
//             <button
//               onClick={() => navigate("/auth/register")}
//               className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors shadow-lg shadow-blue-600/20"
//             >
//               Начать бесплатно
//             </button>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
//           >
//             {isMenuOpen ? (
//               <X className="w-6 h-6" />
//             ) : (
//               <Menu className="w-6 h-6" />
//             )}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="md:hidden py-4 border-t border-gray-100">
//             {navItems.map((item) => (
//               <a
//                 key={item.name}
//                 href={item.href}
//                 className="block py-3 text-gray-600 hover:text-blue-600 transition-colors"
//                 onClick={() => setIsMenuOpen(false)}
//               >
//                 {item.name}
//               </a>
//             ))}
//             <div className="flex flex-col gap-2 pt-4">
//               <button
//                 onClick={() => {
//                   navigate("/auth/login");
//                   setIsMenuOpen(false);
//                 }}
//                 className="w-full px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors text-left"
//               >
//                 Войти
//               </button>
//               <button
//                 onClick={() => {
//                   navigate("/auth/register");
//                   setIsMenuOpen(false);
//                 }}
//                 className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors text-center"
//               >
//                 Начать бесплатно
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// // Компонент баннера
// const Banner = () => {
//   const navigate = useNavigate();

//   return (
//     <section className="pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
//       <div className="container mx-auto px-4 sm:px-6">
//         <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
//           {/* Left Content */}
//           <div className="space-y-6 sm:space-y-8">
//             {/* Badge */}
//             <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium">
//               <Cpu className="w-4 h-4" />
//               <span>🤖 ИИ-платформа для урегулирования долгов</span>
//             </div>

//             {/* Heading */}
//             <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
//               Путь к{" "}
//               <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//                 договорённости
//               </span>
//             </h1>

//             {/* Description */}
//             <p className="text-base sm:text-lg text-gray-600 max-w-xl">
//               KenesHab — цифровой сервис досудебного урегулирования
//               задолженности. ИИ автоматически составит юридически грамотное
//               заявление по нормам законодательства РК.
//             </p>

//             {/* Stats */}
//             <div className="grid grid-cols-3 gap-3 sm:gap-4">
//               <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 sm:p-4">
//                 <div className="text-xl sm:text-2xl font-bold text-gray-900">
//                   10,000+
//                 </div>
//                 <div className="text-xs sm:text-sm text-gray-600">
//                   Обращений обработано
//                 </div>
//               </div>
//               <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 sm:p-4">
//                 <div className="text-xl sm:text-2xl font-bold text-gray-900">
//                   87%
//                 </div>
//                 <div className="text-xs sm:text-sm text-gray-600">
//                   Успешных решений
//                 </div>
//               </div>
//               <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 sm:p-4">
//                 <div className="text-xl sm:text-2xl font-bold text-gray-900">
//                   3 мин
//                 </div>
//                 <div className="text-xs sm:text-sm text-gray-600">
//                   Среднее время создания
//                 </div>
//               </div>
//             </div>

//             {/* CTA Buttons */}
//             <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
//               <button
//                 onClick={() => navigate("/auth/login")}
//                 className="group px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/20 hover:shadow-xl flex items-center justify-center gap-2"
//               >
//                 <span>Начать бесплатно</span>
//                 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//               </button>
//               <button className="px-6 sm:px-8 py-3 sm:py-4 bg-white hover:bg-gray-50 text-gray-700 rounded-xl font-semibold transition-all border border-gray-200 flex items-center justify-center gap-2">
//                 <PlayCircle className="w-5 h-5" />
//                 <span>Как это работает</span>
//               </button>
//             </div>

//             {/* Features */}
//             <div className="flex flex-wrap gap-3 sm:gap-4 pt-4">
//               <div className="flex items-center gap-2 text-sm text-gray-600">
//                 <CheckCircle className="w-4 h-4 text-green-500" />
//                 <span>Без проверки</span>
//               </div>
//               <div className="flex items-center gap-2 text-sm text-gray-600">
//                 <CheckCircle className="w-4 h-4 text-green-500" />
//                 <span>Паспорт РК</span>
//               </div>
//               <div className="flex items-center gap-2 text-sm text-gray-600">
//                 <CheckCircle className="w-4 h-4 text-green-500" />
//                 <span>От 18 лет</span>
//               </div>
//             </div>
//           </div>

//           {/* Right Content - Visual */}
//           <div className="relative hidden lg:block">
//             <div className="relative w-full h-[500px]">
//               {/* Abstract visualization */}
//               <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-indigo-600/10 rounded-3xl" />

//               {/* Floating cards */}
//               <div className="absolute top-10 left-10 w-64 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl animate-float">
//                 <div className="flex items-center gap-3 mb-3">
//                   <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
//                     <FileText className="w-5 h-5 text-blue-600" />
//                   </div>
//                   <div>
//                     <div className="font-semibold">Заявление сгенерировано</div>
//                     <div className="text-sm text-gray-500">
//                       ИИ обработал данные
//                     </div>
//                   </div>
//                 </div>
//                 <div className="text-xs text-gray-400">3 минуты назад</div>
//               </div>

//               <div className="absolute bottom-10 right-10 w-64 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl animate-float-delayed">
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
//                     <ShieldCheck className="w-5 h-5 text-green-600" />
//                   </div>
//                   <div>
//                     <div className="font-semibold">Подписано ЭЦП</div>
//                     <div className="text-sm text-gray-500">
//                       Документ готов к отправке
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Connection lines */}
//               <svg className="absolute inset-0 w-full h-full pointer-events-none">
//                 <line
//                   x1="30%"
//                   y1="30%"
//                   x2="70%"
//                   y2="70%"
//                   stroke="#94a3b8"
//                   strokeWidth="1"
//                   strokeDasharray="5 5"
//                   className="opacity-30"
//                 />
//               </svg>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// // Компонент проблемы
// const ProblemSection = () => {
//   const problems = [
//     {
//       icon: TrendingUp,
//       title: "Рост задолженности",
//       description:
//         "Просроченные кредиты растут, а вместе с ними — штрафы и пени, усугубляя финансовое положение.",
//       color: "from-red-500 to-orange-500",
//     },
//     {
//       icon: FileWarning,
//       title: "Нет единого механизма",
//       description:
//         "Отсутствие универсального инструмента для досудебного урегулирования споров с кредиторами.",
//       color: "from-yellow-500 to-amber-500",
//     },
//     {
//       icon: AlertCircle,
//       title: "Сложность процедур",
//       description:
//         "Запутанные банковские процессы и необходимость знания юридических тонкостей законодательства РК.",
//       color: "from-blue-500 to-indigo-500",
//     },
//     {
//       icon: Award,
//       title: "Высокая стоимость юристов",
//       description:
//         "Услуги профессиональных юристов часто недоступны для людей, уже находящихся в тяжелой ситуации.",
//       color: "from-purple-500 to-pink-500",
//     },
//   ];

//   return (
//     <section id="problem" className="py-16 sm:py-20 bg-white">
//       <div className="container mx-auto px-4 sm:px-6">
//         {/* Header */}
//         <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
//           <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4">
//             <AlertCircle className="w-4 h-4" />
//             <span>⚠️ Проблема</span>
//           </div>
//           <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
//             Почему заёмщикам{" "}
//             <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
//               сложно
//             </span>
//           </h2>
//           <p className="text-gray-600">
//             Миллионы казахстанцев столкнулись с проблемной задолженностью, но не
//             знают как защитить свои права
//           </p>
//         </div>

//         {/* Problem Cards */}
//         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {problems.map((problem, index) => {
//             const Icon = problem.icon;
//             return (
//               <div
//                 key={index}
//                 className="group relative bg-gray-50 rounded-2xl p-6 hover:shadow-xl transition-all hover:-translate-y-1"
//               >
//                 <div
//                   className={`w-12 h-12 rounded-xl bg-gradient-to-br ${problem.color} bg-opacity-10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
//                 >
//                   <Icon className="w-6 h-6 text-white" />
//                 </div>
//                 <h3 className="text-lg font-semibold mb-2">{problem.title}</h3>
//                 <p className="text-sm text-gray-600 leading-relaxed">
//                   {problem.description}
//                 </p>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// };

// // Компонент процесса
// const ProcessSection = () => {
//   const steps = [
//     {
//       number: "01",
//       title: "Заполните анкету",
//       description:
//         "Укажите данные о кредите, кредиторе и вашей текущей финансовой ситуации.",
//       icon: FileText,
//     },
//     {
//       number: "02",
//       title: "ИИ составит заявление",
//       description:
//         "Искусственный интеллект сформирует юридически грамотное обращение по нормам РК.",
//       icon: Cpu,
//     },
//     {
//       number: "03",
//       title: "Проверьте и подпишите",
//       description:
//         "Просмотрите сгенерированный документ, внесите правки и подпишите ЭЦП.",
//       icon: ShieldCheck,
//     },
//     {
//       number: "04",
//       title: "Отправьте кредитору",
//       description:
//         "Заявление будет направлено в банк, МФО или коллекторское агентство через платформу.",
//       icon: Send,
//     },
//   ];

//   return (
//     <section id="process" className="py-16 sm:py-20 bg-gray-50">
//       <div className="container mx-auto px-4 sm:px-6">
//         {/* Header */}
//         <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
//           <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4">
//             <Zap className="w-4 h-4" />
//             <span>🔧 Процесс</span>
//           </div>
//           <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
//             Как это{" "}
//             <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//               работает
//             </span>
//           </h2>
//           <p className="text-gray-600">
//             Четыре простых шага от проблемы к решению — всё автоматизировано
//           </p>
//         </div>

//         {/* Steps */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
//           {/* Connection line (desktop) */}
//           <div className="hidden lg:block absolute top-24 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-blue-200 to-indigo-200" />

//           {steps.map((step, index) => {
//             const Icon = step.icon;
//             return (
//               <div key={index} className="relative">
//                 <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all group">
//                   {/* Number */}
//                   <div className="text-4xl font-bold text-blue-100 mb-4 group-hover:text-blue-200 transition-colors">
//                     {step.number}
//                   </div>

//                   {/* Icon */}
//                   <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
//                     <Icon className="w-6 h-6 text-blue-600" />
//                   </div>

//                   {/* Content */}
//                   <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
//                   <p className="text-sm text-gray-600 leading-relaxed">
//                     {step.description}
//                   </p>
//                 </div>

//                 {/* Step indicator */}
//                 <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
//                   {index + 1}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// };

// // Компонент преимуществ
// const FeaturesSection = () => {
//   const features = [
//     {
//       icon: Cpu,
//       title: "ИИ-генерация документов",
//       description:
//         "Искусственный интеллект формирует юридически грамотные заявления на основе законодательства РК.",
//       gradient: "from-blue-500 to-indigo-500",
//     },
//     {
//       icon: ShieldCheck,
//       title: "Интеграция с ЭЦП",
//       description:
//         "Подписывайте документы электронной цифровой подписью прямо на платформе через NCALayer.",
//       gradient: "from-green-500 to-emerald-500",
//     },
//     {
//       icon: Landmark,
//       title: "Единое окно подачи",
//       description:
//         "Отправляйте заявления в любой банк, МФО или коллекторское агентство через одну платформу.",
//       gradient: "from-purple-500 to-pink-500",
//     },
//     {
//       icon: Bell,
//       title: "Уведомления о статусе",
//       description:
//         "Получайте уведомления о ходе рассмотрения вашего обращения в реальном времени.",
//       gradient: "from-orange-500 to-red-500",
//     },
//     {
//       icon: Zap,
//       title: "Быстрая обработка",
//       description:
//         "Заявление формируется за 3 минуты вместо нескольких дней ожидания у юриста.",
//       gradient: "from-yellow-500 to-amber-500",
//     },
//     {
//       icon: PieChart,
//       title: "Аналитика обращений",
//       description:
//         "Отслеживайте историю всех обращений, статусы и результаты в личном кабинете.",
//       gradient: "from-cyan-500 to-blue-500",
//     },
//   ];

//   return (
//     <section id="features" className="py-16 sm:py-20 bg-white">
//       <div className="container mx-auto px-4 sm:px-6">
//         {/* Header */}
//         <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
//           <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4">
//             <Sparkles className="w-4 h-4" />
//             <span>✨ Преимущества</span>
//           </div>
//           <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
//             Всё что нужно в{" "}
//             <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
//               одном месте
//             </span>
//           </h2>
//           <p className="text-gray-600">
//             Передовые технологии для защиты ваших прав — просто, быстро и
//             юридически грамотно
//           </p>
//         </div>

//         {/* Features Grid */}
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {features.map((feature, index) => {
//             const Icon = feature.icon;
//             return (
//               <div
//                 key={index}
//                 className="group relative bg-gray-50 rounded-2xl p-6 hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden"
//               >
//                 {/* Gradient background on hover */}
//                 <div
//                   className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity`}
//                 />

//                 {/* Icon */}
//                 <div
//                   className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} bg-opacity-10 flex items-center justify-center mb-4`}
//                 >
//                   <Icon className="w-6 h-6 text-gray-700" />
//                 </div>

//                 {/* Content */}
//                 <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
//                 <p className="text-sm text-gray-600 leading-relaxed">
//                   {feature.description}
//                 </p>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// };

// // Компонент тарифов
// const PricingSection = () => {
//   const plans = [
//     {
//       name: "Базовый",
//       price: "Бесплатно",
//       period: "/ документ",
//       description: "Для первых шагов",
//       features: ["Подача заявления", "Базовые шаблоны", "Просмотр статуса"],
//       popular: false,
//       cta: "Начать бесплатно",
//     },
//     {
//       name: "Стандарт",
//       price: "3 000 ₸",
//       period: "/ документ",
//       description: "Оптимальный выбор",
//       features: [
//         "Подача заявления",
//         "Ускоренное рассмотрение",
//         "ИИ-генерация документов",
//         "Email-уведомления",
//       ],
//       popular: true,
//       cta: "Выбрать тариф",
//     },
//     {
//       name: "Про",
//       price: "7 000 ₸",
//       period: "/ документ",
//       description: "Полное сопровождение",
//       features: [
//         "Ускоренное рассмотрение",
//         "Помощь юриста",
//         "Безлимитные заявления",
//         "Приоритетная поддержка",
//         "ЭЦП-подпись",
//       ],
//       popular: false,
//       cta: "Выбрать тариф",
//     },
//   ];

//   return (
//     <section id="pricing" className="py-16 sm:py-20 bg-gray-50">
//       <div className="container mx-auto px-4 sm:px-6">
//         {/* Header */}
//         <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
//           <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4">
//             <Sparkles className="w-4 h-4" />
//             <span>💎 Тарифы</span>
//           </div>
//           <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
//             Начните бесплатно или выберите план с{" "}
//             <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
//               расширенными возможностями
//             </span>
//           </h2>
//         </div>

//         {/* Pricing Cards */}
//         <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
//           {plans.map((plan, index) => (
//             <div
//               key={index}
//               className={`relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all ${
//                 plan.popular
//                   ? "ring-2 ring-blue-500 scale-105 md:scale-105"
//                   : ""
//               }`}
//             >
//               {plan.popular && (
//                 <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
//                   Популярный
//                 </div>
//               )}

//               {/* Header */}
//               <div className="text-center mb-6">
//                 <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
//                 <p className="text-sm text-gray-600 mb-4">{plan.description}</p>
//                 <div className="flex items-end justify-center gap-1">
//                   <span className="text-3xl font-bold">{plan.price}</span>
//                   {plan.period && (
//                     <span className="text-sm text-gray-500 mb-1">
//                       {plan.period}
//                     </span>
//                   )}
//                 </div>
//               </div>

//               {/* Features */}
//               <ul className="space-y-3 mb-6">
//                 {plan.features.map((feature, idx) => (
//                   <li key={idx} className="flex items-center gap-2 text-sm">
//                     <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
//                     <span>{feature}</span>
//                   </li>
//                 ))}
//               </ul>

//               {/* CTA */}
//               <button
//                 className={`w-full py-3 rounded-xl font-semibold transition-all ${
//                   plan.popular
//                     ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20"
//                     : "bg-gray-100 hover:bg-gray-200 text-gray-700"
//                 }`}
//               >
//                 {plan.cta}
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// // Компонент отзывов
// const TestimonialsSection = () => {
//   const testimonials = [
//     {
//       name: "Азамат К.",
//       role: "Заемщик",
//       content:
//         "Был долг в трех МФО, не знал как подступиться. Сервис помог составить грамотные заявления, и в одном случае даже списали пеню. Очень удобно!",
//       rating: 5,
//     },
//     {
//       name: "Мадина С.",
//       role: "Предприниматель",
//       content:
//         "Для меня было важно быстро решить вопрос с банком. ИИ подготовил документ за пару минут, поддержка ответила на все мои вопросы. Рекомендую.",
//       rating: 5,
//     },
//     {
//       name: "Берик Т.",
//       role: "Заемщик",
//       content:
//         "Честно говоря, не верил, что это сработает. Но после отправки заявления банк предложил реструктуризацию. Спасибо команде KenesHab!",
//       rating: 5,
//     },
//   ];

//   return (
//     <section id="testimonials" className="py-16 sm:py-20 bg-white">
//       <div className="container mx-auto px-4 sm:px-6">
//         {/* Header */}
//         <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
//           <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4">
//             <Users className="w-4 h-4" />
//             <span>💬 Отзывы</span>
//           </div>
//           <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
//             Что говорят наши{" "}
//             <span className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
//               пользователи
//             </span>
//           </h2>
//           <p className="text-gray-600">
//             Мы уже помогли тысячам людей найти общий язык с кредиторами и
//             облегчить долговую нагрузку.
//           </p>
//         </div>

//         {/* Testimonials Grid */}
//         <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
//           {testimonials.map((testimonial, index) => (
//             <div
//               key={index}
//               className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-all"
//             >
//               {/* Rating */}
//               <div className="flex gap-1 mb-4">
//                 {[...Array(5)].map((_, i) => (
//                   <Star
//                     key={i}
//                     className={`w-4 h-4 ${
//                       i < testimonial.rating
//                         ? "text-yellow-400 fill-yellow-400"
//                         : "text-gray-300"
//                     }`}
//                   />
//                 ))}
//               </div>

//               {/* Content */}
//               <p className="text-gray-700 mb-4 line-clamp-4">
//                 "{testimonial.content}"
//               </p>

//               {/* Author */}
//               <div>
//                 <div className="font-semibold">{testimonial.name}</div>
//                 <div className="text-sm text-gray-500">{testimonial.role}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// // Компонент FAQ
// const FAQSection = () => {
//   const [openIndex, setOpenIndex] = useState<number | null>(null);

//   const faqs = [
//     {
//       question: "Как работает сервис KenesHab?",
//       answer:
//         "KenesHab — это цифровая платформа, которая использует искусственный интеллект для автоматического составления юридически грамотных заявлений для досудебного урегулирования задолженности. Вы заполняете анкету, ИИ формирует документ, вы подписываете его ЭЦП и отправляете кредитору через платформу.",
//     },
//     {
//       question: "Сколько стоит использование платформы?",
//       answer:
//         "У нас есть бесплатный тариф для базовых заявлений, а также платные тарифы с расширенными возможностями: 'Стандарт' (3 000 ₸/документ) и 'Про' (7 000 ₸/документ) с полным сопровождением и помощью юриста.",
//     },
//     {
//       question: "Какие документы нужны для начала работы?",
//       answer:
//         "Вам потребуется паспорт РК, данные о кредитном договоре (номер, дата, сумма), информация о кредиторе (банк, МФО), а также ЭЦП для подписания документов через NCALayer.",
//     },
//     {
//       question: "Как быстро составляется заявление?",
//       answer:
//         "ИИ формирует готовое заявление в среднем за 3 минуты. Это значительно быстрее, чем обращение к юристу, которое может занять несколько дней.",
//     },
//     {
//       question: "Что такое ЭЦП и где её взять?",
//       answer:
//         "ЭЦП (электронная цифровая подпись) — это аналог собственноручной подписи в электронном виде. В Казахстане её можно получить в любом ЦОНе или через приложение eGov mobile. Наша платформа интегрирована с NCALayer для удобного подписания.",
//     },
//   ];

//   return (
//     <section id="faq" className="py-16 sm:py-20 bg-gray-50">
//       <div className="container mx-auto px-4 sm:px-6">
//         {/* Header */}
//         <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
//           <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4">
//             <HelpCircle className="w-4 h-4" />
//             <span>❓ FAQ</span>
//           </div>
//           <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
//             Часто задаваемые{" "}
//             <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
//               вопросы
//             </span>
//           </h2>
//           <p className="text-gray-600">
//             Всё, что вам нужно знать о работе сервиса KenesHab
//           </p>
//         </div>

//         {/* FAQ Items */}
//         <div className="max-w-3xl mx-auto">
//           {faqs.map((faq, index) => (
//             <div
//               key={index}
//               className="mb-4 bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
//             >
//               <button
//                 onClick={() => setOpenIndex(openIndex === index ? null : index)}
//                 className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
//               >
//                 <span className="font-semibold text-gray-900">
//                   {faq.question}
//                 </span>
//                 <ChevronRight
//                   className={`w-5 h-5 text-gray-500 transition-transform ${
//                     openIndex === index ? "rotate-90" : ""
//                   }`}
//                 />
//               </button>

//               {openIndex === index && (
//                 <div className="px-6 pb-4 text-gray-600 border-t border-gray-100 pt-4">
//                   {faq.answer}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// // Компонент футера
// const Footer = () => {
//   return (
//     <footer className="bg-gray-900 text-white py-12 sm:py-16">
//       <div className="container mx-auto px-4 sm:px-6">
//         <div className="grid md:grid-cols-4 gap-8">
//           {/* Logo */}
//           <div className="col-span-1">
//             <div className="flex items-center gap-2 mb-4">
//               <Scale className="w-6 h-6 text-blue-400" />
//               <span className="text-xl font-bold">KenesHab</span>
//             </div>
//             <p className="text-sm text-gray-400 mb-4">
//               Цифровой сервис досудебного урегулирования задолженности с
//               использованием ИИ.
//             </p>
//             <div className="flex gap-4">
//               {/* Social icons placeholder */}
//               <div className="w-8 h-8 bg-gray-800 rounded-lg" />
//               <div className="w-8 h-8 bg-gray-800 rounded-lg" />
//               <div className="w-8 h-8 bg-gray-800 rounded-lg" />
//             </div>
//           </div>

//           {/* Links */}
//           <div className="col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
//             <div>
//               <h4 className="font-semibold mb-4">Продукт</h4>
//               <ul className="space-y-2 text-sm text-gray-400">
//                 <li>
//                   <a
//                     href="#process"
//                     className="hover:text-white transition-colors"
//                   >
//                     Как это работает
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#features"
//                     className="hover:text-white transition-colors"
//                   >
//                     Преимущества
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#pricing"
//                     className="hover:text-white transition-colors"
//                   >
//                     Тарифы
//                   </a>
//                 </li>
//               </ul>
//             </div>
//             <div>
//               <h4 className="font-semibold mb-4">Поддержка</h4>
//               <ul className="space-y-2 text-sm text-gray-400">
//                 <li>
//                   <a href="#faq" className="hover:text-white transition-colors">
//                     FAQ
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#" className="hover:text-white transition-colors">
//                     Документация
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#" className="hover:text-white transition-colors">
//                     Контакты
//                   </a>
//                 </li>
//               </ul>
//             </div>
//             <div>
//               <h4 className="font-semibold mb-4">Юридическое</h4>
//               <ul className="space-y-2 text-sm text-gray-400">
//                 <li>
//                   <a href="#" className="hover:text-white transition-colors">
//                     Политика конфиденциальности
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#" className="hover:text-white transition-colors">
//                     Условия использования
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#" className="hover:text-white transition-colors">
//                     Публичная оферта
//                   </a>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         {/* Copyright */}
//         <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
//           © 2026 KenesHab. Все права защищены.
//         </div>
//       </div>
//     </footer>
//   );
// };

// // Главный компонент страницы
// export default function Specialist() {
//   return (
//     <div className="min-h-screen bg-white">
//       <Navigation />
//       <Banner />
//       <ProblemSection />
//       <ProcessSection />
//       <FeaturesSection />
//       <PricingSection />
//       <TestimonialsSection />
//       <FAQSection />
//       <Footer />

//       {/* Global Styles */}
//       <style>{`
//         @keyframes float {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-20px); }
//         }
//         @keyframes float-delayed {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-15px); }
//         }
//         .animate-float {
//           animation: float 6s ease-in-out infinite;
//         }
//         .animate-float-delayed {
//           animation: float-delayed 7s ease-in-out infinite;
//         }
//         .line-clamp-4 {
//           display: -webkit-box;
//           -webkit-line-clamp: 4;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }
//       `}</style>
//     </div>
//   );
// }




import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  ShieldCheck,
  FileText,
  Zap,
  ArrowRight,
  CheckCircle,
  Scale,
  Landmark,
  Users,
  TrendingUp,
  AlertCircle,
  FileWarning,
  Award,
  Bell,
  PieChart,
  Cpu,
  Star,
  ChevronRight,
  Menu,
  X,
  PlayCircle,
  Send,
  HelpCircle,
} from "lucide-react";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const navItems = [
    { name: "Как это работает", href: "#process" },
    { name: "Преимущества", href: "#features" },
    { name: "Тарифы", href: "#pricing" },
    { name: "Отзывы", href: "#testimonials" },
  ];
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center gap-2">
            <Scale className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">KenesHab</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a key={item.name} href={item.href} className="text-gray-500 hover:text-gray-900 transition-colors text-sm font-medium">{item.name}</a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button onClick={() => navigate("/auth/login")} className="px-4 py-2 text-sm font-semibold text-gray-500 hover:text-gray-900 transition-colors">Войти</button>
            <button onClick={() => navigate("/auth/register")} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-600/20 hover:-translate-y-px">Начать бесплатно</button>
          </div>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            {navItems.map((item) => (
              <a key={item.name} href={item.href} className="block py-3 text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsMenuOpen(false)}>{item.name}</a>
            ))}
            <div className="flex flex-col gap-2 pt-4">
              <button onClick={() => { navigate("/auth/login"); setIsMenuOpen(false); }} className="w-full px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl text-left">Войти</button>
              <button onClick={() => { navigate("/auth/register"); setIsMenuOpen(false); }} className="w-full px-4 py-3 bg-blue-600 text-white rounded-xl font-bold text-center">Начать бесплатно</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const Banner = () => {
  const navigate = useNavigate();
  return (
    <section style={{ paddingTop: "96px", background: "#fff", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0, backgroundImage: "radial-gradient(circle, #dde6ff 1px, transparent 1px)", backgroundSize: "28px 28px", opacity: 0.6 }} />
      <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(239,246,255,0.97) 0%, rgba(255,255,255,0.5) 60%, transparent 100%)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "120px", zIndex: 1, background: "linear-gradient(transparent, #fff)" }} />
      <div className="container mx-auto px-4 sm:px-6" style={{ position: "relative", zIndex: 2 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "72px", alignItems: "center", paddingBottom: "80px" }}>
          <div className="space-y-6 sm:space-y-8">
            <div style={{ display: "inline-flex", alignItems: "center", gap: "7px", background: "linear-gradient(135deg,#eff6ff,#eef2ff)", border: "1px solid rgba(99,102,241,0.15)", color: "#4f46e5", padding: "6px 14px", borderRadius: "100px", fontSize: "12px", fontWeight: 700 }}>
              <Cpu className="w-3.5 h-3.5" />
              ИИ-платформа для урегулирования долгов
            </div>
            <h1 style={{ fontSize: "clamp(44px,5.5vw,68px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-2.5px", color: "#0f172a" }}>
              Путь к{" "}
              <span style={{ background: "linear-gradient(135deg,#2563eb 0%,#4f46e5 50%,#7c3aed 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>договорённости</span>
            </h1>
            <p style={{ fontSize: "17px", color: "#64748b", lineHeight: 1.7, maxWidth: "460px" }}>
              KenesHab — цифровой сервис досудебного урегулирования задолженности. ИИ автоматически составит юридически грамотное заявление по нормам законодательства РК.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px" }}>
              {[{ num: "10 000+", label: "Обращений обработано" }, { num: "87%", label: "Успешных решений" }, { num: "3 мин", label: "Среднее время" }].map((s) => (
                <div key={s.num} style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "14px", padding: "14px 16px" }}>
                  <div style={{ fontSize: "22px", fontWeight: 900, color: "#0f172a", letterSpacing: "-1px" }}>{s.num}</div>
                  <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "2px", fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button onClick={() => navigate("/auth/login")} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "14px 26px", background: "linear-gradient(135deg,#2563eb,#4f46e5)", color: "#fff", border: "none", borderRadius: "14px", fontSize: "15px", fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 24px rgba(37,99,235,0.28),inset 0 1px 0 rgba(255,255,255,0.15)", transition: "all .25s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 10px 36px rgba(37,99,235,0.38),inset 0 1px 0 rgba(255,255,255,0.15)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(37,99,235,0.28),inset 0 1px 0 rgba(255,255,255,0.15)"; }}>
                Начать бесплатно <ArrowRight className="w-4 h-4" />
              </button>
              <button style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "14px 22px", background: "#fff", color: "#374151", border: "1px solid #e2e8f0", borderRadius: "14px", fontSize: "15px", fontWeight: 600, cursor: "pointer", transition: "all .2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#94a3b8"; e.currentTarget.style.color = "#0f172a"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.color = "#374151"; }}>
                <PlayCircle className="w-4 h-4" /> Как это работает
              </button>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              {["Без проверки", "Паспорт РК", "От 18 лет"].map((c) => (
                <div key={c} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#64748b", fontWeight: 500 }}>
                  <CheckCircle className="w-4 h-4" style={{ color: "#10b981" }} /> {c}
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: "relative", height: "500px" }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: "28px", background: "linear-gradient(135deg,#eff6ff 0%,#eef2ff 50%,#f5f3ff 100%)", border: "1px solid rgba(99,102,241,0.12)" }}>
              <div style={{ position: "absolute", top: "-60px", right: "-60px", width: "280px", height: "280px", borderRadius: "50%", background: "radial-gradient(circle,rgba(99,102,241,0.08),transparent 70%)" }} />
              <div style={{ position: "absolute", bottom: "-40px", left: "-40px", width: "200px", height: "200px", borderRadius: "50%", background: "radial-gradient(circle,rgba(37,99,235,0.07),transparent 70%)" }} />
              <div style={{ position: "absolute", inset: 0, borderRadius: "28px", overflow: "hidden", backgroundImage: "radial-gradient(circle,rgba(99,102,241,0.08) 1px,transparent 1px)", backgroundSize: "24px 24px" }} />
            </div>
            <div style={{ position: "absolute", top: "36px", left: "28px", width: "256px", background: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)", borderRadius: "18px", padding: "18px 20px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05),0 20px 40px rgba(0,0,0,0.08)", border: "1px solid rgba(255,255,255,0.9)", animation: "float1 6s ease-in-out infinite" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                <div style={{ width: "38px", height: "38px", borderRadius: "11px", background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <FileText className="w-4 h-4" style={{ color: "#2563eb" }} />
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>Заявление сгенерировано</div>
                  <div style={{ fontSize: "11px", color: "#94a3b8" }}>ИИ обработал данные</div>
                </div>
              </div>
              <div style={{ height: "4px", background: "#f1f5f9", borderRadius: "2px", overflow: "hidden" }}>
                <div style={{ height: "100%", background: "linear-gradient(90deg,#2563eb,#6366f1)", borderRadius: "2px", animation: "barfill 3s ease-in-out infinite alternate" }} />
              </div>
              <div style={{ fontSize: "11px", color: "#cbd5e1", marginTop: "8px" }}>3 минуты назад</div>
            </div>
            <div style={{ position: "absolute", bottom: "56px", right: "24px", width: "232px", background: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)", borderRadius: "18px", padding: "18px 20px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05),0 20px 40px rgba(0,0,0,0.08)", border: "1px solid rgba(255,255,255,0.9)", animation: "float2 7s ease-in-out infinite" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "38px", height: "38px", borderRadius: "11px", background: "#d1fae5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <ShieldCheck className="w-4 h-4" style={{ color: "#059669" }} />
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>Подписано ЭЦП</div>
                  <div style={{ fontSize: "11px", color: "#94a3b8" }}>Документ готов к отправке</div>
                </div>
              </div>
            </div>
            <div style={{ position: "absolute", top: "205px", right: "20px", width: "162px", background: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)", borderRadius: "18px", padding: "18px 20px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05),0 20px 40px rgba(0,0,0,0.08)", border: "1px solid rgba(255,255,255,0.9)", animation: "float3 5.5s ease-in-out infinite" }}>
              <div style={{ fontSize: "32px", fontWeight: 900, color: "#0f172a", letterSpacing: "-1.5px", lineHeight: 1 }}>87<span style={{ fontSize: "18px", color: "#2563eb" }}>%</span></div>
              <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px" }}>Успешных решений</div>
              <div style={{ display: "flex", gap: "3px", marginTop: "10px" }}>
                {[1,2,3,4,5].map(i => (<div key={i} style={{ flex: 1, height: "3px", borderRadius: "2px", background: i <= 4 ? "#2563eb" : "#e2e8f0" }} />))}
              </div>
            </div>
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
              <line x1="30%" y1="30%" x2="70%" y2="70%" stroke="#c7d2fe" strokeWidth="1" strokeDasharray="5 5" opacity="0.6" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProblemSection = () => {
  const problems = [
    { icon: TrendingUp, title: "Рост задолженности", description: "Просроченные кредиты растут, а вместе с ними — штрафы и пени, усугубляя финансовое положение.", iconBg: "#fef2f2", iconColor: "#dc2626", borderHover: "#fca5a5" },
    { icon: FileWarning, title: "Нет единого механизма", description: "Отсутствие универсального инструмента для досудебного урегулирования споров с кредиторами.", iconBg: "#eff6ff", iconColor: "#2563eb", borderHover: "#93c5fd" },
    { icon: AlertCircle, title: "Сложность процедур", description: "Запутанные банковские процессы и необходимость знания юридических тонкостей законодательства РК.", iconBg: "#eef2ff", iconColor: "#4f46e5", borderHover: "#a5b4fc" },
    { icon: Award, title: "Высокая стоимость юристов", description: "Услуги профессиональных юристов часто недоступны для людей, уже находящихся в тяжёлой ситуации.", iconBg: "#f5f3ff", iconColor: "#7c3aed", borderHover: "#c4b5fd" },
  ];
  return (
    <section id="problem" style={{ background: "#fff", padding: "96px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontSize: "200px", fontWeight: 900, color: "transparent", WebkitTextStroke: "1px rgba(226,232,240,0.45)", letterSpacing: "-8px", userSelect: "none", zIndex: 0, whiteSpace: "nowrap" }}>ПРОБЛЕМА</div>
      <div className="container mx-auto px-4 sm:px-6" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: "64px", alignItems: "start", marginBottom: "52px" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#fef2f2", color: "#dc2626", padding: "5px 12px", borderRadius: "100px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: "18px" }}>
              <AlertCircle className="w-3 h-3" /> Проблема
            </div>
            <h2 style={{ fontSize: "clamp(30px,3vw,42px)", fontWeight: 900, letterSpacing: "-1.8px", color: "#0f172a", lineHeight: 1.1 }}>
              Почему заёмщикам{" "}
              <span style={{ background: "linear-gradient(135deg,#dc2626,#7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>сложно</span>
            </h2>
          </div>
          <p style={{ fontSize: "16px", color: "#64748b", lineHeight: 1.75, maxWidth: "480px", paddingTop: "50px" }}>Миллионы казахстанцев столкнулись с проблемной задолженностью, но не знают как защитить свои права</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px" }}>
          {problems.map((p, i) => {
            const Icon = p.icon;
            return (
              <div key={i} style={{ padding: "28px 24px", borderRadius: "20px", background: "#fafafa", border: "1.5px solid #f1f5f9", transition: "all .3s", cursor: "default", position: "relative", overflow: "hidden" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = p.borderHover; e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 20px 48px rgba(0,0,0,0.07)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#fafafa"; e.currentTarget.style.borderColor = "#f1f5f9"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ width: "46px", height: "46px", borderRadius: "13px", background: p.iconBg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                  <Icon className="w-5 h-5" style={{ color: p.iconColor }} />
                </div>
                <h3 style={{ fontSize: "15px", fontWeight: 800, color: "#0f172a", marginBottom: "10px", letterSpacing: "-0.3px" }}>{p.title}</h3>
                <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.65 }}>{p.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const steps = [
    { number: "01", icon: FileText, title: "Заполните анкету", description: "Укажите данные о кредите, кредиторе и вашей текущей финансовой ситуации." },
    { number: "02", icon: Cpu, title: "ИИ составит заявление", description: "Искусственный интеллект сформирует юридически грамотное обращение по нормам РК." },
    { number: "03", icon: ShieldCheck, title: "Проверьте и подпишите", description: "Просмотрите сгенерированный документ, внесите правки и подпишите ЭЦП." },
    { number: "04", icon: Send, title: "Отправьте кредитору", description: "Заявление будет направлено в банк, МФО или коллекторское агентство через платформу." },
  ];
  return (
    <section id="process" style={{ background: "#f8fafc", padding: "96px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", bottom: "-20px", right: "5%", fontSize: "260px", fontWeight: 900, color: "transparent", WebkitTextStroke: "1px rgba(226,232,240,0.55)", letterSpacing: "-8px", userSelect: "none", zIndex: 0, lineHeight: 1 }}>04</div>
      <div className="container mx-auto px-4 sm:px-6" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#eff6ff", color: "#2563eb", padding: "5px 12px", borderRadius: "100px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: "18px" }}>
            <Zap className="w-3 h-3" /> Процесс
          </div>
          <h2 style={{ fontSize: "clamp(30px,3vw,42px)", fontWeight: 900, letterSpacing: "-1.8px", color: "#0f172a", marginBottom: "14px" }}>
            Как это{" "}
            <span style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>работает</span>
          </h2>
          <p style={{ fontSize: "16px", color: "#64748b", maxWidth: "480px", margin: "0 auto", lineHeight: 1.7 }}>Четыре простых шага от проблемы к решению — всё автоматизировано</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "0", position: "relative" }}>
          <div style={{ position: "absolute", top: "40px", left: "12.5%", right: "12.5%", height: "1px", background: "linear-gradient(90deg,transparent,#c7d2fe,#a5b4fc,transparent)", zIndex: 0 }} />
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} style={{ padding: "0 20px", textAlign: "center", position: "relative" }}>
                <div style={{ position: "relative", marginBottom: "24px", zIndex: 1 }}>
                  <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "#fff", border: "1.5px solid #e0e7ff", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto", boxShadow: "0 4px 20px rgba(99,102,241,0.1)", position: "relative" }}>
                    <div style={{ width: "52px", height: "52px", background: "linear-gradient(135deg,#2563eb,#6366f1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 16px rgba(37,99,235,0.3)" }}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div style={{ position: "absolute", top: "-4px", right: "-4px", width: "22px", height: "22px", borderRadius: "50%", background: "#0f172a", border: "2px solid #f8fafc", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "9px", fontWeight: 900, color: "#fff", letterSpacing: "0.5px" }}>{step.number}</div>
                  </div>
                </div>
                <div style={{ background: "#fff", borderRadius: "18px", padding: "22px 18px", border: "1.5px solid #f1f5f9", boxShadow: "0 1px 3px rgba(0,0,0,0.04)", transition: "all .25s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#c7d2fe"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(99,102,241,0.1)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#f1f5f9"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.04)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                  <h3 style={{ fontSize: "14px", fontWeight: 800, color: "#0f172a", marginBottom: "8px", letterSpacing: "-0.2px" }}>{step.title}</h3>
                  <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.65 }}>{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const FeaturesSection = () => {
  const features = [
    { icon: Cpu, title: "ИИ-генерация документов", description: "Искусственный интеллект формирует юридически грамотные заявления на основе законодательства РК." },
    { icon: ShieldCheck, title: "Интеграция с ЭЦП", description: "Подписывайте документы электронной цифровой подписью прямо на платформе через NCALayer." },
    { icon: Landmark, title: "Единое окно подачи", description: "Отправляйте заявления в любой банк, МФО или коллекторское агентство через одну платформу." },
    { icon: Bell, title: "Уведомления о статусе", description: "Получайте уведомления о ходе рассмотрения вашего обращения в реальном времени." },
    { icon: Zap, title: "Быстрая обработка", description: "Заявление формируется за 3 минуты вместо нескольких дней ожидания у юриста." },
    { icon: PieChart, title: "Аналитика обращений", description: "Отслеживайте историю всех обращений, статусы и результаты в личном кабинете." },
  ];
  return (
    <section id="features" style={{ background: "#fff", padding: "96px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "-200px", right: "-200px", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle,rgba(99,102,241,0.05),transparent 70%)" }} />
      <div className="container mx-auto px-4 sm:px-6" style={{ position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "380px 1fr", gap: "80px", alignItems: "end", marginBottom: "60px" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#f5f3ff", color: "#7c3aed", padding: "5px 12px", borderRadius: "100px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: "18px" }}>
              <Sparkles className="w-3 h-3" /> Преимущества
            </div>
            <h2 style={{ fontSize: "clamp(30px,3vw,42px)", fontWeight: 900, letterSpacing: "-1.8px", color: "#0f172a", lineHeight: 1.1 }}>
              Всё что нужно в{" "}
              <span style={{ background: "linear-gradient(135deg,#7c3aed,#2563eb)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>одном месте</span>
            </h2>
          </div>
          <p style={{ fontSize: "16px", color: "#64748b", lineHeight: 1.75, paddingBottom: "4px" }}>Передовые технологии для защиты ваших прав — просто, быстро и юридически грамотно</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }}>
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} style={{ padding: "28px", borderRadius: "20px", border: "1.5px solid #f1f5f9", background: "#fafafa", transition: "all .25s", cursor: "default", position: "relative", overflow: "hidden" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = "#c7d2fe"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(99,102,241,0.09)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#fafafa"; e.currentTarget.style.borderColor = "#f1f5f9"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}>
                <div style={{ width: "46px", height: "46px", borderRadius: "13px", background: "linear-gradient(135deg,#eff6ff,#eef2ff)", border: "1px solid #e0e7ff", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "18px" }}>
                  <Icon className="w-5 h-5" style={{ color: "#4f46e5" }} />
                </div>
                <h3 style={{ fontSize: "14px", fontWeight: 800, color: "#0f172a", marginBottom: "8px", letterSpacing: "-0.2px" }}>{f.title}</h3>
                <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.65 }}>{f.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const PricingSection = () => {
  const plans = [
    { name: "Базовый", price: "Бесплатно", period: "", description: "Для первых шагов", features: ["Подача заявления", "Базовые шаблоны", "Просмотр статуса"], popular: false, cta: "Начать бесплатно" },
    { name: "Стандарт", price: "3 000 ₸", period: "/ документ", description: "Оптимальный выбор", features: ["Подача заявления", "Ускоренное рассмотрение", "ИИ-генерация документов", "Email-уведомления"], popular: true, cta: "Выбрать тариф" },
    { name: "Про", price: "7 000 ₸", period: "/ документ", description: "Полное сопровождение", features: ["Ускоренное рассмотрение", "Помощь юриста", "Безлимитные заявления", "Приоритетная поддержка", "ЭЦП-подпись"], popular: false, cta: "Выбрать тариф" },
  ];
  return (
    <section id="pricing" style={{ background: "#f8fafc", padding: "96px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", bottom: "-200px", left: "-200px", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle,rgba(37,99,235,0.04),transparent 70%)" }} />
      <div className="container mx-auto px-4 sm:px-6" style={{ position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#dcfce7", color: "#166534", padding: "5px 12px", borderRadius: "100px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: "18px" }}>
            <Sparkles className="w-3 h-3" /> Тарифы
          </div>
          <h2 style={{ fontSize: "clamp(30px,3vw,42px)", fontWeight: 900, letterSpacing: "-1.8px", color: "#0f172a", marginBottom: "14px", maxWidth: "640px", margin: "0 auto 14px" }}>
            Начните бесплатно или выберите план с{" "}
            <span style={{ background: "linear-gradient(135deg,#059669,#2563eb)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>расширенными возможностями</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px", maxWidth: "900px", margin: "0 auto" }}>
          {plans.map((plan, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: "22px", padding: "30px", border: plan.popular ? "2px solid #2563eb" : "1.5px solid #e2e8f0", boxShadow: plan.popular ? "0 0 0 4px rgba(37,99,235,0.07),0 20px 48px rgba(37,99,235,0.12)" : "0 1px 3px rgba(0,0,0,0.04)", position: "relative", transition: "all .25s", transform: plan.popular ? "scale(1.02)" : "scale(1)" }}
              onMouseEnter={e => { if (!plan.popular) { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.08)"; }}}
              onMouseLeave={e => { if (!plan.popular) { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.04)"; }}}>
              {plan.popular && (<div style={{ position: "absolute", top: "-13px", left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg,#2563eb,#4f46e5)", color: "#fff", fontSize: "11px", fontWeight: 700, padding: "4px 14px", borderRadius: "100px", whiteSpace: "nowrap", letterSpacing: "0.3px" }}>Популярный</div>)}
              <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", color: "#94a3b8", marginBottom: "10px" }}>{plan.name}</div>
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#0f172a", letterSpacing: "-1.5px", lineHeight: 1, marginBottom: "4px" }}>{plan.price}{plan.period && <span style={{ fontSize: "14px", fontWeight: 400, color: "#94a3b8", letterSpacing: 0 }}> {plan.period}</span>}</div>
              <div style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "20px", paddingBottom: "20px", borderBottom: "1px solid #f1f5f9" }}>{plan.description}</div>
              <ul style={{ listStyle: "none", padding: 0, marginBottom: "22px", display: "flex", flexDirection: "column", gap: "9px" }}>
                {plan.features.map((feat, j) => (
                  <li key={j} style={{ display: "flex", alignItems: "center", gap: "9px", fontSize: "13px", color: "#374151" }}>
                    <CheckCircle className="w-4 h-4" style={{ color: plan.popular ? "#2563eb" : "#10b981", flexShrink: 0 }} />{feat}
                  </li>
                ))}
              </ul>
              <button style={{ width: "100%", padding: "12px", borderRadius: "12px", fontSize: "13px", fontWeight: 700, cursor: "pointer", transition: "all .2s", background: plan.popular ? "linear-gradient(135deg,#2563eb,#4f46e5)" : "#fff", color: plan.popular ? "#fff" : "#0f172a", border: plan.popular ? "none" : "1.5px solid #e2e8f0", boxShadow: plan.popular ? "0 4px 16px rgba(37,99,235,0.3)" : "none" }}
                onMouseEnter={e => { if (!plan.popular) { e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.borderColor = "#94a3b8"; }}}
                onMouseLeave={e => { if (!plan.popular) { e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = "#e2e8f0"; }}}>{plan.cta}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialsSection = () => {
  const testimonials = [
    { name: "Азамат К.", role: "Заёмщик", content: "Был долг в трёх МФО, не знал как подступиться. Сервис помог составить грамотные заявления, и в одном случае даже списали пеню. Очень удобно!", initials: "АК", rating: 5 },
    { name: "Мадина С.", role: "Предприниматель", content: "Для меня было важно быстро решить вопрос с банком. ИИ подготовил документ за пару минут, поддержка ответила на все мои вопросы. Рекомендую.", initials: "МС", rating: 5 },
    { name: "Берик Т.", role: "Заёмщик", content: "Честно говоря, не верил, что это сработает. Но после отправки заявления банк предложил реструктуризацию. Спасибо команде KenesHab!", initials: "БТ", rating: 5 },
  ];
  return (
    <section id="testimonials" style={{ background: "#fff", padding: "96px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontSize: "160px", fontWeight: 900, color: "transparent", WebkitTextStroke: "1px rgba(226,232,240,0.45)", letterSpacing: "-4px", userSelect: "none", zIndex: 0, whiteSpace: "nowrap" }}>ОТЗЫВЫ</div>
      <div className="container mx-auto px-4 sm:px-6" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: "64px", alignItems: "end", marginBottom: "52px" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#fefce8", color: "#120058", padding: "5px 12px", borderRadius: "100px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: "18px" }}>
              <Users className="w-3 h-3" /> Отзывы
            </div>
            <h2 style={{ fontSize: "clamp(30px,3vw,42px)", fontWeight: 900, letterSpacing: "-1.8px", color: "#0f172a", lineHeight: 1.1 }}>
              Что говорят наши{" "}
              <span style={{ background: "#2563eb", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>пользователи</span>
            </h2>
          </div>
          <p style={{ fontSize: "16px", color: "#64748b", lineHeight: 1.75, paddingBottom: "4px" }}>Мы уже помогли тысячам людей найти общий язык с кредиторами и облегчить долговую нагрузку.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{ background: "#fafafa", borderRadius: "20px", padding: "28px", border: "1.5px solid #f1f5f9", transition: "all .25s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = "#0d007e"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.06)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#fafafa"; e.currentTarget.style.borderColor = "#f1f5f9"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}>
              <div style={{ display: "flex", gap: "3px", marginBottom: "14px" }}>
                {[...Array(t.rating)].map((_, j) => (<Star key={j} className="w-3.5 h-3.5" style={{ fill: "#fbbf24", color: "#fbbf24" }} />))}
              </div>
              <p style={{ fontSize: "14px", color: "#374151", lineHeight: 1.75, marginBottom: "20px", fontStyle: "italic" }}>"{t.content}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", borderTop: "1px solid #f1f5f9", paddingTop: "18px" }}>
                <div style={{ width: "38px", height: "38px", borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#6366f1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 800, color: "#fff", flexShrink: 0 }}>{t.initials}</div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>{t.name}</div>
                  <div style={{ fontSize: "12px", color: "#94a3b8" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqs = [
    { question: "Как работает сервис KenesHab?", answer: "KenesHab — это цифровая платформа, которая использует искусственный интеллект для автоматического составления юридически грамотных заявлений для досудебного урегулирования задолженности. Вы заполняете анкету, ИИ формирует документ, вы подписываете его ЭЦП и отправляете кредитору через платформу." },
    { question: "Сколько стоит использование платформы?", answer: "У нас есть бесплатный тариф для базовых заявлений, а также платные тарифы с расширенными возможностями: «Стандарт» (3 000 ₸/документ) и «Про» (7 000 ₸/документ) с полным сопровождением и помощью юриста." },
    { question: "Какие документы нужны для начала работы?", answer: "Вам потребуется паспорт РК, данные о кредитном договоре (номер, дата, сумма), информация о кредиторе (банк, МФО), а также ЭЦП для подписания документов через NCALayer." },
    { question: "Как быстро составляется заявление?", answer: "ИИ формирует готовое заявление в среднем за 3 минуты. Это значительно быстрее, чем обращение к юристу, которое может занять несколько дней." },
    { question: "Что такое ЭЦП и где её взять?", answer: "ЭЦП (электронная цифровая подпись) — это аналог собственноручной подписи в электронном виде. В Казахстане её можно получить в любом ЦОНе или через приложение eGov mobile. Наша платформа интегрирована с NCALayer для удобного подписания." },
  ];
  return (
    <section id="faq" style={{ background: "#f8fafc", padding: "96px 0", position: "relative", overflow: "hidden" }}>
      <div className="container mx-auto px-4 sm:px-6">
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#eef2ff", color: "#4338ca", padding: "5px 12px", borderRadius: "100px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: "18px" }}>
            <HelpCircle className="w-3 h-3" /> FAQ
          </div>
          <h2 style={{ fontSize: "clamp(30px,3vw,42px)", fontWeight: 900, letterSpacing: "-1.8px", color: "#0f172a", marginBottom: "14px" }}>
            Часто задаваемые{" "}
            <span style={{ background: "linear-gradient(135deg,#4338ca,#2563eb)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>вопросы</span>
          </h2>
          <p style={{ fontSize: "16px", color: "#64748b", maxWidth: "480px", margin: "0 auto", lineHeight: 1.7 }}>Всё, что вам нужно знать о работе сервиса KenesHab</p>
        </div>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          {faqs.map((faq, index) => (
            <div key={index} style={{ marginBottom: "10px", borderRadius: "16px", overflow: "hidden", background: "#fff", border: `1.5px solid ${openIndex === index ? "#c7d2fe" : "#f1f5f9"}`, boxShadow: openIndex === index ? "0 4px 20px rgba(99,102,241,0.08)" : "none", transition: "all .2s" }}>
              <button onClick={() => setOpenIndex(openIndex === index ? null : index)} style={{ width: "100%", padding: "18px 22px", textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", background: "transparent", border: "none", cursor: "pointer" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#fafafa"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
                <span style={{ fontWeight: 700, color: "#0f172a", fontSize: "14px", letterSpacing: "-0.2px" }}>{faq.question}</span>
                <ChevronRight className="w-5 h-5" style={{ color: "#94a3b8", flexShrink: 0, transform: openIndex === index ? "rotate(90deg)" : "rotate(0deg)", transition: "transform .2s" }} />
              </button>
              {openIndex === index && (
                <div style={{ padding: "0 22px 18px", fontSize: "14px", color: "#64748b", lineHeight: 1.75, borderTop: "1px solid #f1f5f9", paddingTop: "14px" }}>{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer style={{ background: "#0f172a", padding: "64px 0 28px" }}>
    <div className="container mx-auto px-4 sm:px-6">
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", gap: "48px", marginBottom: "48px" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
            <Scale className="w-6 h-6 text-blue-400" />
            <span style={{ fontSize: "17px", fontWeight: 800, color: "#fff", letterSpacing: "-0.3px" }}>KenesHab</span>
          </div>
          <p style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.7, maxWidth: "240px", marginBottom: "20px" }}>Цифровой сервис досудебного урегулирования задолженности с использованием ИИ.</p>
          <div style={{ display: "flex", gap: "8px" }}>
            {["TG", "VK", "IN"].map(s => (<div key={s} style={{ width: "32px", height: "32px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", color: "#475569", fontWeight: 700, cursor: "pointer" }}>{s}</div>))}
          </div>
        </div>
        {[
          { title: "Продукт", links: ["Как это работает", "Преимущества", "Тарифы"] },
          { title: "Поддержка", links: ["FAQ", "Документация", "Контакты"] },
          { title: "Юридическое", links: ["Политика конфиденциальности", "Условия использования", "Публичная оферта"] },
        ].map(col => (
          <div key={col.title}>
            <h4 style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", color: "#475569", marginBottom: "14px" }}>{col.title}</h4>
            {col.links.map(link => (
              <a key={link} href="#" style={{ display: "block", fontSize: "13px", color: "#334155", textDecoration: "none", marginBottom: "9px", transition: "color .18s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#94a3b8")}
                onMouseLeave={e => (e.currentTarget.style.color = "#334155")}>{link}</a>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "22px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <p style={{ fontSize: "12px", color: "#334155" }}>© 2026 KenesHab. Все права защищены.</p>
        <div style={{ display: "flex", gap: "8px" }}>
          {["Казахстан 🇰🇿", "ИИ-платформа", "ЭЦП"].map(tag => (<span key={tag} style={{ fontSize: "11px", padding: "4px 10px", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "100px", color: "#334155" }}>{tag}</span>))}
        </div>
      </div>
    </div>
  </footer>
);

export default function Specialist() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Banner />
      <ProblemSection />
      <ProcessSection />
      <FeaturesSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
      <style>{`
        @keyframes float1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
        @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes float3 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }
        @keyframes barfill { 0%{width:30%} 100%{width:87%} }
        .line-clamp-4 { display:-webkit-box; -webkit-line-clamp:4; -webkit-box-orient:vertical; overflow:hidden; }
      `}</style>
    </div>
  );
}