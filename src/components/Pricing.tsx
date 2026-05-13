import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="py-20 px-4 bg-surface/30">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">خطط الأسعار التنافسية</h2>
          <p className="text-textMuted mb-8 max-w-2xl mx-auto">
            اختر الخطة التي تتناسب مع احتياجات مشروعك. نوفر لك مرونة في الدفع مع مميزات تلبي تطلعاتك.
          </p>

          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={`text-sm font-medium transition-colors duration-300 ${!isYearly ? 'text-white' : 'text-textMuted'}`}>شهري</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className={`w-14 h-7 rounded-full bg-surface border border-gray-700 relative flex items-center p-1 cursor-pointer transition-all duration-300 ${isYearly ? 'border-primary/50' : ''}`}
              aria-label="Switch to Yearly"
            >
              <motion.div 
                className="w-5 h-5 rounded-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                initial={false}
                animate={{
                  x: isYearly ? (document.dir === 'rtl' ? -28 : 28) : 0
                }}
              />
            </button>
            <span className={`text-sm font-medium transition-colors duration-300 ${isYearly ? 'text-white' : 'text-textMuted'}`}>
              سنوي <span className="text-secondary text-xs bg-secondary/10 px-2 py-0.5 rounded-full ms-1">وفر 20%</span>
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Basic Plan */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-surface rounded-3xl p-8 border border-gray-800 text-start flex flex-col group hover:border-gray-700 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold mb-2">الخطة الأساسية</h3>
            <p className="text-textMuted text-sm mb-6">مثالية للشركات الناشئة والمشاريع الصغيرة</p>
            <div className="mb-6 h-12 flex items-baseline gap-1">
              <motion.span 
                key={isYearly ? 'yearly' : 'monthly'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-bold text-white"
              >
                ${isYearly ? '49' : '59'}
              </motion.span>
              <span className="text-textMuted">/{isYearly ? 'سنوياً' : 'شهرياً'}</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {['تصميم واجهات احترافي', 'تطوير موقع متجاوب', 'دعم فني لمدة شهر', 'استضافة أساسية'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-secondary shrink-0" />
                  <span className="text-gray-300 text-sm">{feature}</span>
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-xl border border-primary/50 text-primary hover:bg-primary hover:text-white transition-all duration-300 font-semibold hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_0_15px_rgba(59,130,246,0.2)]">
              اختر الخطة
            </button>
          </motion.div>

          {/* Pro Plan */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-b from-primary/10 to-surface rounded-3xl p-8 border border-primary/30 text-start relative flex flex-col shadow-[0_0_30px_rgba(59,130,246,0.1)] group hover:border-primary/50 transition-all duration-300"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold shadow-[0_0_15px_rgba(59,130,246,0.4)]">
              الأكثر شعبية
            </div>
            <h3 className="text-2xl font-bold mb-2">الخطة الاحترافية</h3>
            <p className="text-textMuted text-sm mb-6">للشركات التي تبحث عن نمو سريع ومميزات متقدمة</p>
            <div className="mb-6 h-12 flex items-baseline gap-1">
              <motion.span 
                key={isYearly ? 'yearly' : 'monthly'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-bold text-white"
              >
                ${isYearly ? '99' : '119'}
              </motion.span>
              <span className="text-textMuted">/{isYearly ? 'سنوياً' : 'شهرياً'}</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {['كل مميزات الخطة الأساسية', 'تطبيق جوال مخصص', 'دمج الذكاء الاصطناعي', 'دعم فني على مدار الساعة', 'استضافة سحابية متقدمة'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-primary shrink-0" />
                  <span className="text-gray-300 text-sm">{feature}</span>
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-xl bg-primary text-white hover:bg-blue-600 transition-all duration-300 font-semibold shadow-[0_5px_15px_rgba(59,130,246,0.3)] hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_8px_20px_rgba(59,130,246,0.4)]">
              اختر الخطة
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
