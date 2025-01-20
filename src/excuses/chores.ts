import { TranslatedExcuse } from '../types';
import { ExcuseDatabase } from './types';

export const choresExcuses: ExcuseDatabase = {
  mild: [
    {
      text: {
        en: "I was too tired",
        fr: "J'étais trop fatigué",
        es: "Estaba demasiado cansado",
        ar: "كنت متعبًا جدًا"
      },
      backstory: {
        en: "After a long day at work, I sat down for a short break before starting the chores. Unfortunately, I dozed off, and by the time I woke up, it was too late to start anything.",
        fr: "Après une longue journée de travail, je me suis assis pour une courte pause avant de commencer les tâches ménagères. Malheureusement, je me suis assoupi, et quand je me suis réveillé, il était trop tard.",
        es: "Después de un largo día de trabajo, me senté a descansar un momento antes de empezar con las tareas. Lamentablemente, me quedé dormido y cuando desperté, ya era demasiado tarde.",
        ar: "بعد يوم طويل من العمل، جلست لأخذ استراحة قصيرة قبل البدء في الأعمال المنزلية. للأسف، غفوت وعندما استيقظت كان الوقت متأخرًا"
      },
      alibi: {
        en: "Screenshot of alarm set after nap",
        fr: "Capture d'écran de l'alarme réglée après la sieste",
        es: "Captura de pantalla de la alarma configurada después de la siesta",
        ar: "لقطة شاشة لمنبه مضبوط بعد القيلولة"
      }
    },
    {
      text: {
        en: "I got stuck in my laundry basket",
        fr: "Je suis resté coincé dans le panier à linge",
        es: "Me quedé atascado en la canasta de ropa",
        ar: "علقت داخل سلة الغسيل"
      },
      backstory: {
        en: "I thought I'd sit down for a second while sorting clothes, but I accidentally sat in the basket and got stuck.",
        fr: "J'ai voulu m'asseoir un instant en triant les vêtements, mais je me suis accidentellement assis dedans et je suis resté coincé.",
        es: "Pensé en sentarme un segundo mientras ordenaba la ropa, pero accidentalmente me senté dentro de la canasta y me quedé atrapado.",
        ar: "جلست للحظة داخل سلة الغسيل أثناء ترتيب الملابس، لكنني علقت فيها ولم أستطع الخروج بسهولة"
      },
      alibi: {
        en: "Picture of laundry basket",
        fr: "Photo du panier à linge",
        es: "Foto de la canasta de ropa",
        ar: "صورة للسلة وأنا عالق فيها"
      }
    }
  ],
  plausible: [
    {
      text: {
        en: "The power went out",
        fr: "Il y a eu une panne d'électricité",
        es: "Se fue la luz",
        ar: "انقطعت الكهرباء"
      },
      backstory: {
        en: "Just as I was about to start, the power went out, so I couldn't vacuum, wash clothes, or use any appliances. I waited, but it didn't come back in time.",
        fr: "Juste au moment de commencer, la coupure de courant m'a empêché d'utiliser l'aspirateur, de laver le linge ou d'utiliser des appareils électriques. J'ai attendu, mais l'électricité n'est pas revenue à temps.",
        es: "Justo cuando iba a empezar, hubo un corte de energía, por lo que no pude aspirar, lavar la ropa ni usar ningún electrodoméstico. Esperé, pero no volvió a tiempo.",
        ar: "عندما كنت على وشك البدء، انقطعت الكهرباء، ولم أستطع استخدام المكنسة الكهربائية أو غسل الملابس. انتظرت عودتها لكنها لم تعد في الوقت المناسب"
      },
      alibi: {
        en: "Screenshot of power outage notice",
        fr: "Capture d'écran de l'avis de coupure d'électricité",
        es: "Captura de pantalla de un aviso de corte de luz",
        ar: "لقطة شاشة لإشعار انقطاع الكهرباء"
      }
    }
  ],
  ridiculous: [
    {
      text: {
        en: "My pet made a mess right after I cleaned",
        fr: "Mon animal de compagnie a tout sali après le nettoyage",
        es: "Mi mascota hizo un desastre después de limpiar",
        ar: "قام حيواني الأليف بالفوضى بعد التنظيف"
      },
      backstory: {
        en: "I finished cleaning, but my pet knocked over a plant, and it felt pointless to start over immediately.",
        fr: "J'avais fini de nettoyer, mais mon animal a renversé une plante, et je n'avais pas le courage de recommencer tout de suite.",
        es: "Terminé de limpiar, pero mi mascota tiró una maceta, y sentí que no valía la pena empezar de nuevo de inmediato.",
        ar: "انتهيت من التنظيف، لكن حيواني الأليف أسقط أصيص نبات، ولم أرغب في بدء التنظيف من جديد فورًا"
      },
      alibi: {
        en: "Picture of pet next to the mess",
        fr: "Photo de l'animal à côté du désordre",
        es: "Foto de la mascota junto al desastre",
        ar: "صورة للحيوان الأليف بجانب الفوضى"
      }
    }
  ],
  outrageous: [
    {
      text: {
        en: "I was abducted by aliens",
        fr: "J'ai été enlevé par des extraterrestres",
        es: "Fui abducido por extraterrestres",
        ar: "تم اختطافي من قبل الفضائيين"
      },
      backstory: {
        en: "I started cleaning the kitchen, and the next thing I remember, I was lying on the couch hours later. I think aliens abducted me.",
        fr: "J'ai commencé à nettoyer la cuisine, et la prochaine chose dont je me souviens, c'est que je me suis retrouvé sur le canapé des heures plus tard.",
        es: "Empecé a limpiar la cocina, y lo siguiente que recuerdo es que estaba acostado en el sofá horas después. Creo que los extraterrestres me abdujeron.",
        ar: "بدأت في تنظيف المطبخ، وفجأة وجدت نفسي على الأريكة بعد ساعات دون أن أتذكر ما حدث"
      },
      alibi: {
        en: "Screenshot of UFO news article",
        fr: "Capture d'écran d'un article sur les OVNI",
        es: "Captura de pantalla de una noticia sobre OVNIs",
        ar: "لقطة شاشة لمقال عن ظهور الأجسام الطائرة"
      }
    }
  ]
};