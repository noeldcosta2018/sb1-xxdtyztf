import { TranslatedExcuse } from '../types';
import { ExcuseDatabase } from './types';

export const fitnessExcuses: ExcuseDatabase = {
  mild: [
    {
      text: {
        en: "I was feeling too tired",
        fr: "J'étais trop fatigué",
        es: "Me sentía demasiado cansado",
        ar: "كنت أشعر بالتعب الشديد"
      },
      backstory: {
        en: "I didn't sleep well last night, and when I woke up, I felt completely drained. I thought a short nap might help, but I ended up sleeping through my workout time.",
        fr: "Je n'ai pas bien dormi la nuit dernière, et quand je me suis réveillé, je me sentais complètement épuisé. Je pensais qu'une petite sieste m'aiderait, mais j'ai fini par dormir pendant mon heure d'entraînement.",
        es: "No dormí bien anoche, y cuando me desperté, me sentía completamente agotado. Pensé que una siesta corta ayudaría, pero terminé durmiendo durante mi hora de ejercicio.",
        ar: "لم أنم جيدًا الليلة الماضية، وعندما استيقظت شعرت بالإرهاق التام. ظننت أن قيلولة قصيرة قد تساعد، لكنني نمت خلال وقت التمرين"
      },
      alibi: {
        en: "Screenshot of sleep tracker",
        fr: "Capture d'écran d'une application de suivi du sommeil",
        es: "Captura de pantalla de una aplicación de seguimiento del sueño",
        ar: "لقطة شاشة من تطبيق تتبع النوم"
      }
    },
    {
      text: {
        en: "I had a lot of work to do",
        fr: "J'avais trop de travail",
        es: "Tenía mucho trabajo por hacer",
        ar: "كان لدي الكثير من العمل"
      },
      backstory: {
        en: "My workload suddenly piled up, and I had a bunch of deadlines to meet. I planned to hit the gym after finishing, but by the time I wrapped up, I was too exhausted.",
        fr: "Ma charge de travail a soudainement augmenté, et j'avais plusieurs échéances à respecter. J'avais prévu d'aller à la salle après, mais j'étais trop épuisé.",
        es: "Mi carga de trabajo aumentó de repente, y tenía varios plazos que cumplir. Planeaba ir al gimnasio después de terminar, pero cuando acabé, estaba demasiado agotado.",
        ar: "فجأة تراكمت علي الأعمال، وكان لدي العديد من المواعيد النهائية. خططت للذهاب إلى الجيم بعد إنهائها، ولكنني كنت مرهقًا جدًا"
      },
      alibi: {
        en: "Screenshot of task list or work email",
        fr: "Capture d'écran d'une liste de tâches ou d'un e-mail professionnel",
        es: "Captura de pantalla de una lista de tareas o correo de trabajo",
        ar: "لقطة شاشة من قائمة المهام أو بريد إلكتروني من العمل"
      }
    }
    // Would you like me to continue with the rest of the excuses?
  ],
  plausible: [
    // Plausible excuses will go here
  ],
  ridiculous: [
    // Ridiculous excuses will go here
  ],
  outrageous: [
    // Outrageous excuses will go here
  ]
};