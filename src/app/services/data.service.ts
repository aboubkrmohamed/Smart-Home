import { Injectable } from '@angular/core';

export interface Service { icon: string; en: string; ar: string; descEn: string; descAr: string; }
export interface Product { icon: string; en: string; ar: string; brand: string; }
export interface Project { img: string; titleEn: string; titleAr: string; location: string; }
export interface Testimonial { name: string; role: string; text: string; textAr: string; stars: number; }
export interface Brand { name: string; logo: string; }

@Injectable({ providedIn: 'root' })
export class DataService {

  services: Service[] = [
    { icon: 'lightbulb', en: 'Smart Lighting', ar: 'إضاءة ذكية', descEn: 'Full control of all lights via app or voice.', descAr: 'تحكم كامل في الإضاءة من التطبيق أو بالصوت.' },
    { icon: 'ac_unit', en: 'AC & Climate Control', ar: 'تحكم في التكييف', descEn: 'Automate AC schedules and temperature remotely.', descAr: 'جدولة وتحكم عن بعد في درجة الحرارة.' },
    { icon: 'security', en: 'Security Systems', ar: 'أنظمة الأمن', descEn: 'Smart cameras, locks, and motion sensors.', descAr: 'كاميرات وأقفال ذكية وحساسات حركة.' },
    { icon: 'curtains', en: 'Smart Curtains', ar: 'ستائر ذكية', descEn: 'Motorized curtains controlled by app or schedule.', descAr: 'ستائر موتور تتحكم فيها بالتطبيق أو الجدول.' },
    { icon: 'router', en: 'Home Network', ar: 'شبكة المنزل', descEn: 'Structured cabling and fast Wi-Fi coverage.', descAr: 'تمديد شبكة منظم وتغطية واي فاي قوية.' },
    { icon: 'doorbell', en: 'Video Intercom', ar: 'إنتركم مرئي', descEn: 'See and speak with visitors from your phone.', descAr: 'شاهد وتحدث مع الزوار من هاتفك في أي مكان.' },
  ];

  whyUs = [
    { icon: 'verified', en: 'Certified Installations', ar: 'تركيب معتمد', descEn: 'All systems installed by certified engineers.', descAr: 'جميع الأنظمة تركب بواسطة مهندسين معتمدين.' },
    { icon: 'support_agent', en: '24/7 Support', ar: 'دعم على مدار الساعة', descEn: 'We are always here when you need us.', descAr: 'دعم فني متواصل، نحن دائما بجانبك.' },
    { icon: 'workspace_premium', en: 'Premium Brands Only', ar: 'أفضل الماركات', descEn: 'We only work with world-class smart home brands.', descAr: 'نستخدم فقط أفضل الماركات العالمية.' },
    { icon: 'speed', en: 'Fast Installation', ar: 'تركيب سريع', descEn: 'On-time delivery and clean professional setup.', descAr: 'تسليم في الوقت المحدد وتركيب نظيف واحترافي.' },
    { icon: 'price_check', en: 'Competitive Pricing', ar: 'أسعار تنافسية', descEn: 'Best value for money in the Egyptian market.', descAr: 'أفضل قيمة مقابل المال في السوق المصري.' },
    { icon: 'emoji_events', en: '5+ Years Experience', ar: '+5 سنوات خبرة', descEn: 'Hundreds of happy smart homes across Egypt.', descAr: 'مئات المنازل الذكية السعيدة في مصر.' },
  ];

  products: Product[] = [
    { icon: 'smartphone', en: 'Smart Switch Panel', ar: 'لوحة مفاتيح ذكية', brand: 'Sonoff' },
    { icon: 'sensors', en: 'Motion Sensor', ar: 'حساس حركة', brand: 'Aqara' },
    { icon: 'lock', en: 'Smart Door Lock', ar: 'قفل باب ذكي', brand: 'Tuya' },
    { icon: 'videocam', en: 'IP Camera', ar: 'كاميرا IP', brand: 'Hikvision' },
    { icon: 'wb_incandescent', en: 'Smart Bulb RGBW', ar: 'لمبة ذكية ملونة', brand: 'Yeelight' },
    { icon: 'thermostat', en: 'Smart Thermostat', ar: 'ثيرموستات ذكي', brand: 'Hisense' },
    { icon: 'hub', en: 'Smart Hub Gateway', ar: 'جهاز التحكم المركزي', brand: 'Xiaomi' },
    { icon: 'curtains_closed', en: 'Curtain Motor', ar: 'موتور ستارة', brand: 'Zemismart' },
    { icon: 'smoke_detector', en: 'Smoke Detector', ar: 'كاشف دخان', brand: 'Fibaro' },
    { icon: 'doorbell', en: 'Video Doorbell', ar: 'جرس مرئي', brand: 'Reolink' },
    { icon: 'router', en: 'Wi-Fi Mesh System', ar: 'نظام واي فاي', brand: 'TP-Link' },
    { icon: 'electric_bolt', en: 'Smart Power Meter', ar: 'عداد طاقة ذكي', brand: 'Shelly' },
  ];

  projects: Project[] = [
    { img: 'living', titleEn: 'Smart Villa - New Cairo', titleAr: 'فيلا ذكية - القاهرة الجديدة', location: 'New Cairo' },
    { img: 'bedroom', titleEn: 'Luxury Apartment - Maadi', titleAr: 'شقة فاخرة - المعادي', location: 'Maadi' },
    { img: 'office', titleEn: 'Corporate Office - 6th Oct', titleAr: 'مكتب شركة - 6 أكتوبر', location: '6th October' },
    { img: 'kitchen', titleEn: 'Duplex - Sheikh Zayed', titleAr: 'دوبلكس - الشيخ زايد', location: 'Sheikh Zayed' },
    { img: 'security', titleEn: 'Security System - Heliopolis', titleAr: 'نظام أمن - مصر الجديدة', location: 'Heliopolis' },
    { img: 'salon', titleEn: 'Full Smart Home - 5th Settlement', titleAr: 'منزل ذكي كامل - التجمع الخامس', location: '5th Settlement' },
  ];

  testimonials: Testimonial[] = [
    { name: 'Ahmed Karim', role: 'Villa Owner - New Cairo', text: 'The team transformed our home completely. Everything works perfectly from the app.', textAr: 'الفريق حول منزلنا بالكامل. كل شيء يعمل بشكل مثالي من التطبيق.', stars: 5 },
    { name: 'Mariam Taha', role: 'Apartment Owner - Maadi', text: 'Professional installation, clean work, and great support after delivery.', textAr: 'تركيب احترافي وشغل نظيف ودعم ممتاز بعد التسليم.', stars: 5 },
    { name: 'Khaled Nasser', role: 'Business Owner - 6th October', text: 'Installed smart lighting and security for my office. Very happy with the result.', textAr: 'ركبنا إضاءة ذكية وأمن للمكتب. راضي جدا عن النتيجة.', stars: 5 },
    { name: 'Sara Mansour', role: 'Homeowner - Sheikh Zayed', text: 'The curtain automation and AC control is something I love so much now!', textAr: 'التحكم في الستائر والتكييف من أجمل ما في المنزل الذكي.', stars: 5 },
  ];

  brands: Brand[] = [
    { name: 'Sonoff', logo: 'electric_bolt' },
    { name: 'Aqara', logo: 'home' },
    { name: 'Hikvision', logo: 'videocam' },
    { name: 'Tuya', logo: 'link' },
    { name: 'Xiaomi', logo: 'smartphone' },
    { name: 'Yeelight', logo: 'lightbulb' },
    { name: 'TP-Link', logo: 'wifi' },
    { name: 'Fibaro', logo: 'lock' },
  ];
}
