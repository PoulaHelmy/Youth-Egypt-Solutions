import { Router } from "express";

const router = Router();

const plans = [
  {
    id: "free",
    name: "Free",
    nameAr: "مجاني",
    price: 0,
    currency: "EGP",
    billingPeriod: "monthly",
    features: ["3 daily habits", "Access to 2 challenges", "Read articles", "Basic leaderboard"],
    featuresAr: ["3 عادات يومية", "الوصول لـ 2 تحديات", "قراءة المقالات", "لوحة المتصدرين الأساسية"],
    popular: false,
  },
  {
    id: "pro_monthly",
    name: "Pro",
    nameAr: "برو",
    price: 49,
    currency: "EGP",
    billingPeriod: "monthly",
    features: [
      "Unlimited habits",
      "All challenges",
      "Premium articles & science",
      "Full leaderboard",
      "Progress analytics",
      "Priority support",
    ],
    featuresAr: [
      "عادات غير محدودة",
      "جميع التحديات",
      "مقالات وعلوم مميزة",
      "لوحة المتصدرين الكاملة",
      "تحليلات التقدم",
      "دعم أولوية",
    ],
    popular: true,
  },
  {
    id: "pro_yearly",
    name: "Pro Yearly",
    nameAr: "برو سنوي",
    price: 399,
    currency: "EGP",
    billingPeriod: "yearly",
    features: [
      "Everything in Pro",
      "Save 32% vs monthly",
      "Early access to new features",
      "Community badge",
    ],
    featuresAr: [
      "كل مميزات برو",
      "وفر 32% مقارنة بالشهري",
      "وصول مبكر للميزات الجديدة",
      "شارة المجتمع",
    ],
    popular: false,
  },
];

router.get("/subscriptions/plans", (req, res) => {
  res.json(plans);
});

export default router;
