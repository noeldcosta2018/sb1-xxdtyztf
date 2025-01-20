import { TranslatedExcuse } from '../types';
import { ExcuseDatabase } from './types';

export const socialExcuses: ExcuseDatabase = {
  mild: [
    {
      text: {
        en: "I wasn't feeling well",
        fr: "Je ne me sentais pas bien",
        es: "No me sentía bien",
        ar: "لم أكن أشعر بخير"
      },
      backstory: {
        en: "I had a slight headache and thought it would go away, but it kept getting worse. I tried to rest for a bit, but it didn't help, so I decided it was best to stay home rather than risk feeling worse later.",
        fr: "J'avais un léger mal de tête et je pensais qu'il allait passer, mais il s'est aggravé. J'ai essayé de me reposer un peu, mais cela n'a pas aidé, alors j'ai décidé de rester à la maison.",
        es: "Tenía un ligero dolor de cabeza y pensé que desaparecería, pero siguió empeorando. Intenté descansar un rato, pero no mejoró, así que decidí quedarme en casa.",
        ar: "شعرت بصداع خفيف واعتقدت أنه سيزول، لكنه استمر في التفاقم. حاولت أن أرتاح قليلًا، ولكن دون جدوى، فقررت البقاء في المنزل"
      },
      alibi: {
        en: "Screenshot of a medicine receipt or a text about feeling unwell",
        fr: "Capture d'écran d'un reçu de médicament ou d'un message sur mon état de santé",
        es: "Captura de pantalla de un recibo de medicamento o un mensaje sobre sentirse mal",
        ar: "لقطة شاشة لوصفة طبية أو رسالة عن الشعور بالتعب"
      }
    },
    // Add other mild excuses here...
  ],
  plausible: [
    {
      text: {
        en: "I had car trouble",
        fr: "J'ai eu une panne de voiture",
        es: "Tuve problemas con el auto",
        ar: "تعطلت سيارتي"
      },
      backstory: {
        en: "When I was about to leave, my car wouldn't start. I tried fixing it or calling roadside assistance, but it took too long, and I didn't want to make you wait.",
        fr: "Au moment de partir, ma voiture n'a pas voulu démarrer. J'ai essayé de la réparer ou d'appeler l'assistance, mais cela a pris trop de temps.",
        es: "Cuando estaba por salir, mi auto no arrancó. Intenté arreglarlo o llamar a la asistencia, pero tardaron demasiado.",
        ar: "عندما كنت على وشك المغادرة، لم تعمل سيارتي. حاولت إصلاحها أو الاتصال بخدمة المساعدة، لكن الأمر استغرق وقتًا طويلًا"
      },
      alibi: {
        en: "Picture of the broken car or a repair receipt",
        fr: "Photo de la voiture en panne ou reçu de réparation",
        es: "Foto del auto averiado o recibo de reparación",
        ar: "صورة للسيارة المعطلة أو إيصال التصليح"
      }
    },
    // Add other plausible excuses here...
  ],
  ridiculous: [
    {
      text: {
        en: "My pet wouldn't let me leave",
        fr: "Mon animal ne voulait pas me laisser partir",
        es: "Mi mascota no me dejaba salir",
        ar: "لم يسمح لي حيواني الأليف بالمغادرة"
      },
      backstory: {
        en: "My dog/cat blocked the door and kept crying, acting really strange, and I didn't have the heart to leave them alone.",
        fr: "Mon chat/chien s'est mis devant la porte en pleurant, et je n'ai pas eu le cœur de le laisser seul.",
        es: "Mi perro/gato se puso delante de la puerta y no dejaba de llorar. No tuve corazón para dejarlo solo.",
        ar: "وقف كلبي/قطتي أمام الباب وظل يبكي بشكل غريب. لم أستطع أن أتركه وحده"
      },
      alibi: {
        en: "Picture of the pet looking upset",
        fr: "Photo de l'animal au pied de la porte",
        es: "Foto de la mascota con cara triste",
        ar: "صورة للحيوان الأليف عند الباب"
      }
    },
    // Add other ridiculous excuses here...
  ],
  outrageous: [
    {
      text: {
        en: "I was abducted by aliens",
        fr: "J'ai été enlevé par des extraterrestres",
        es: "Fui abducido por extraterrestres",
        ar: "تم اختطافي من قبل كائنات فضائية"
      },
      backstory: {
        en: "I stepped outside to get some fresh air, and suddenly I saw bright lights. The next thing I remember, I woke up hours later in my room, feeling disoriented.",
        fr: "Je suis sorti prendre l'air, j'ai vu des lumières étranges, et la prochaine chose dont je me souviens, c'est de me réveiller des heures plus tard.",
        es: "Salí a tomar aire fresco y de repente vi luces brillantes. Lo siguiente que recuerdo es despertar horas después sintiéndome desorientado.",
        ar: "خرجت لاستنشاق الهواء ورأيت أضواء ساطعة، ثم وجدت نفسي في المنزل بعد ساعات دون أن أتذكر ما حدث"
      },
      alibi: {
        en: "Screenshot of an article on UFO sightings",
        fr: "Capture d'écran d'un article sur les OVNI",
        es: "Captura de pantalla de un artículo sobre avistamientos OVNI",
        ar: "لقطة شاشة لمقال عن ظهور الأجسام الطائرة"
      }
    },
    {
      text: {
        en: "I was mistaken for a celebrity",
        fr: "On m'a pris pour une célébrité",
        es: "Me confundieron con una celebridad",
        ar: "ظنني الناس شخصية مشهورة"
      },
      backstory: {
        en: "While heading out, a group of people thought I was someone famous and started asking for autographs. I had to spend hours convincing them I wasn't.",
        fr: "En sortant, un groupe de personnes m'a confondu avec une star et m'a demandé des autographes. J'ai dû passer des heures à leur prouver que ce n'était pas moi.",
        es: "Mientras caminaba, un grupo de personas pensó que era alguien famoso y me pidieron autógrafos. Me tomó horas convencerlos de que no lo era.",
        ar: "عندما كنت في طريقي للخروج، اعتقد بعض الأشخاص أنني شخص مشهور وطلبوا مني توقيعات. استغرق الأمر وقتًا طويلًا لإقناعهم بخطئهم"
      },
      alibi: {
        en: "Selfie with \"fans\" as proof",
        fr: "Selfie avec des \"fans\" comme preuve",
        es: "Selfie con \"fans\" como prueba",
        ar: "صورة شخصية مع \"المعجبين\" كدليل"
      }
    }
  ]
};