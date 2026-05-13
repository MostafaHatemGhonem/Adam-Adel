import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10"
      >
        <span className="inline-block py-1 px-3 rounded-full bg-surface text-secondary text-sm font-semibold mb-6 border border-secondary/20 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
          الإبداع والابتكار
        </span>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          <span className="text-gradient">أهلاً بكم</span> في مستقبل التقنية
        </h1>
        <p className="text-lg md:text-xl text-textMuted max-w-2xl mx-auto mb-10 leading-relaxed">
          نقدم حلولاً برمجية متطورة تلبي احتياجات أعمالك بأحدث التقنيات وأفضل معايير الجودة العالمية، لنساعدك على تحقيق أهدافك بكفاءة عالية.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(59,130,246,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] relative overflow-hidden group"
          >
            <span className="relative z-10">ابدأ الآن</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05, borderColor: "rgba(156,163,175,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-surface text-white px-8 py-3 rounded-xl font-semibold transition-all border border-gray-700 hover:bg-gray-800"
          >
            اكتشف المزيد
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
