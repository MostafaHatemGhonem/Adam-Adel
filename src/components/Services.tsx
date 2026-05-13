import { motion, type Variants } from 'framer-motion';
import { Smartphone, Monitor, Cpu } from 'lucide-react';

const services = [
  {
    id: 'service_1',
    title: 'تصميم واجهات المستخدم',
    description: 'Description of service goes here. نقدم تصميمات عصرية وجذابة تضمن تجربة مستخدم سلسة وتزيد من تفاعل العملاء.',
    icon: Monitor,
    color: 'from-blue-500 to-cyan-400'
  },
  {
    id: 'service_2',
    title: 'تطوير تطبيقات الجوال',
    description: 'Description of service goes here. بناء تطبيقات هواتف ذكية بأداء عالي وتجربة مستخدم ممتازة عبر مختلف المنصات.',
    icon: Smartphone,
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'service_3',
    title: 'حلول الذكاء الاصطناعي',
    description: 'Description of service goes here. دمج أحدث تقنيات الذكاء الاصطناعي لتحليل البيانات وأتمتة العمليات لشركتك.',
    icon: Cpu,
    color: 'from-emerald-400 to-emerald-600'
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 12 }
  }
};

export default function Services() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">خدماتنا المتميزة</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
      </div>
      
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {services.map((service) => (
          <motion.div
            key={service.id}
            variants={itemVariants}
            className="bg-surface rounded-2xl p-8 border border-gray-800 hover:border-gray-600 transition-colors group relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-5 blur-[50px] group-hover:opacity-20 transition-opacity duration-500`} />
            
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center bg-gray-800 mb-6 text-white bg-gradient-to-br ${service.color}`}>
              <service.icon size={28} className="text-white drop-shadow-md" />
            </div>
            
            <h3 className="text-xl font-bold mb-3">{service.title}</h3>
            <p className="text-textMuted leading-relaxed mb-6">
              {service.description}
            </p>
            
            <motion.button
              whileHover={{ x: -5 }}
              className={`flex items-center gap-2 text-sm font-semibold transition-colors bg-clip-text text-transparent bg-gradient-to-r ${service.color}`}
            >
              اكتشف المزيد
              <span className="text-lg">←</span>
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
