import { TranslatedExcuse } from '../types';
import { ExcuseDatabase } from './types';

export const workExcuses: ExcuseDatabase = {
  mild: [
    {
      text: {
        en: "I had a doctor's appointment",
        fr: "J'avais un rendez-vous médical",
        es: "Tenía una cita médica",
        ar: "كان لدي موعد طبي"
      },
      backstory: {
        en: "I had a routine medical check-up that was booked weeks ago, and I couldn't reschedule it at the last minute.",
        fr: "J'avais un examen médical programmé depuis des semaines et je ne pouvais pas le reporter à la dernière minute. Je pensais être à l'heure, mais cela a pris plus de temps que prévu.",
        es: "Tenía una revisión médica programada desde hace semanas y no podía reprogramarla en el último minuto. Pensé que terminaría a tiempo, pero se retrasó.",
        ar: "كان لدي فحص طبي مجدول منذ أسابيع ولم أستطع تأجيله في اللحظة الأخيرة. كنت أعتقد أنني سأنتهي في الوقت المناسب لكنه استغرق وقتًا أطول"
      },
      alibi: {
        en: "Appointment reminder or prescription",
        fr: "Confirmation de rendez-vous ou ordonnance",
        es: "Confirmación de la cita o receta médica",
        ar: "تأكيد الموعد أو الوصفة الطبية"
      }
    },
    {
      text: {
        en: "My internet was down",
        fr: "Ma connexion Internet ne fonctionnait pas",
        es: "Se me cayó el internet",
        ar: "انقطع الإنترنت لدي"
      },
      backstory: {
        en: "The internet service provider had an unexpected outage in my area, and I had to wait for it to be fixed before I could get back online.",
        fr: "Mon fournisseur d'accès Internet a eu une panne soudaine dans mon quartier, et j'ai dû attendre qu'il soit rétabli avant de pouvoir travailler.",
        es: "Mi proveedor de internet tuvo una falla inesperada en mi área y tuve que esperar a que se restableciera el servicio antes de poder conectarme.",
        ar: "تعرض مزود خدمة الإنترنت لعطل مفاجئ في منطقتي، وكان علي الانتظار حتى يعود الاتصال قبل أن أتمكن من العمل"
      },
      alibi: {
        en: "Screenshot of service outage message",
        fr: "Capture d'écran de l'avis de panne",
        es: "Captura de pantalla del aviso de la compañía de internet",
        ar: "لقطة شاشة لإشعار انقطاع الخدمة"
      }
    },
    {
      text: {
        en: "Needed to take my pet to the vet",
        fr: "J'ai dû emmener mon animal chez le vétérinaire",
        es: "Tuve que llevar a mi mascota al veterinario",
        ar: "اضطررت لأخذ حيواني الأليف إلى الطبيب البيطري"
      },
      backstory: {
        en: "My pet suddenly started acting strange, and I had to rush it to the vet to make sure everything was okay.",
        fr: "Mon animal a soudainement montré des signes de maladie, et j'ai dû l'emmener rapidement chez le vétérinaire pour m'assurer que tout allait bien.",
        es: "Mi mascota comenzó a comportarse de forma extraña y tuve que llevarla rápidamente al veterinario para asegurarme de que todo estuviera bien.",
        ar: "بدأ حيواني الأليف في التصرف بشكل غريب، واضطررت لنقله إلى الطبيب البيطري على الفور للتأكد من أنه بخير"
      },
      alibi: {
        en: "Vet receipt or appointment slip",
        fr: "Facture ou confirmation de rendez-vous vétérinaire",
        es: "Recibo o cita del veterinario",
        ar: "إيصال أو تأكيد موعد من العيادة البيطرية"
      }
    },
    {
      text: {
        en: "Had a minor headache",
        fr: "J'avais mal à la tête",
        es: "Me dolía la cabeza",
        ar: "كان لدي صداع شديد"
      },
      backstory: {
        en: "I woke up with a mild headache and tried to work, but it got worse, so I needed to take a short break and rest.",
        fr: "Je me suis réveillé avec un léger mal de tête, pensant qu'il disparaîtrait, mais il s'est aggravé, et je n'ai pas pu me concentrer.",
        es: "Me desperté con un dolor de cabeza leve y pensé que desaparecería, pero empeoró y no podía concentrarme en el trabajo.",
        ar: "استيقظت مع صداع خفيف، واعتقدت أنه سيزول، لكنه ازداد سوءًا ولم أتمكن من التركيز على العمل"
      },
      alibi: {
        en: "Receipt for headache medicine",
        fr: "Ticket de caisse pour médicaments",
        es: "Recibo de medicamentos",
        ar: "صورة لعلبة الدواء"
      }
    },
    {
      text: {
        en: "Got stuck in traffic",
        fr: "J'étais coincé dans les embouteillages",
        es: "Me quedé atrapado en el tráfico",
        ar: "علقت في زحمة المرور"
      },
      backstory: {
        en: "A major accident on my usual route caused a huge traffic jam, and I had no way to reach the office or work remotely.",
        fr: "Je suis parti à l'heure, mais un accident a provoqué un embouteillage monstre, et je suis resté bloqué pendant des heures.",
        es: "Salí a tiempo, pero un accidente en la carretera causó un embotellamiento y me quedé atascado durante mucho tiempo sin poder avanzar.",
        ar: "خرجت في الوقت المناسب، لكن حادثًا على الطريق تسبب في ازدحام مروري شديد، وبقيت عالقًا لفترة طويلة"
      },
      alibi: {
        en: "Traffic report or news update",
        fr: "Capture d'écran d'une application de trafic",
        es: "Captura de pantalla de una aplicación de tráfico",
        ar: "لقطة شاشة من تطبيق المرور"
      }
    },
    {
      text: {
        en: "My alarm didn't go off",
        fr: "Mon réveil n'a pas sonné",
        es: "No sonó mi alarma",
        ar: "لم يرن المنبه الخاص بي"
      },
      backstory: {
        en: "My phone's software updated overnight, which disabled my alarm, and I overslept without realizing it.",
        fr: "J'avais bien réglé mon réveil, mais mon téléphone a redémarré pendant la nuit, désactivant l'alarme. Je me suis réveillé bien plus tard.",
        es: "Configuré mi alarma, pero mi teléfono se actualizó durante la noche y la desactivó, por lo que me desperté mucho más tarde de lo planeado.",
        ar: "قمت بضبط المنبه، لكن هاتفي قام بتحديث تلقائي وأوقف المنبه، مما جعلني أستيقظ متأخرًا"
      },
      alibi: {
        en: "Screenshot of alarm settings",
        fr: "Capture d'écran des paramètres de l'alarme",
        es: "Captura de pantalla de la configuración de la alarma",
        ar: "لقطة شاشة من إعدادات المنبه"
      }
    },
    {
      text: {
        en: "Power outage at home",
        fr: "Il y a eu une coupure de courant",
        es: "Hubo un corte de luz en mi casa",
        ar: "انقطعت الكهرباء في منزلي"
      },
      backstory: {
        en: "There was a sudden power cut in my area, and without electricity, I couldn't turn on my laptop or access the internet.",
        fr: "Juste au moment où je devais commencer à travailler, l'électricité s'est coupée dans tout le quartier, m'empêchant d'utiliser mon ordinateur.",
        es: "Justo cuando estaba a punto de conectarme, se fue la luz en toda la zona y no pude encender mi computadora ni conectarme a la red.",
        ar: "انقطع التيار الكهربائي فجأة في المنزل، ولم أتمكن من تشغيل الكمبيوتر أو الاتصال بالإنترنت"
      },
      alibi: {
        en: "Utility provider notice",
        fr: "Notification de la compagnie d'électricité",
        es: "Aviso de la compañía de electricidad",
        ar: "إشعار من شركة الكهرباء"
      }
    },
    {
      text: {
        en: "My child wasn't feeling well",
        fr: "Mon enfant ne se sentait pas bien",
        es: "Mi hijo no se sentía bien",
        ar: "طفلي لم يكن يشعر بتحسن"
      },
      backstory: {
        en: "My child woke up feeling sick, and I had to take care of them and monitor their condition before focusing on work.",
        fr: "Mon enfant s'est réveillé avec de la fièvre, et j'ai dû rester à la maison pour prendre soin de lui.",
        es: "Mi hijo se despertó con fiebre y tuve que cuidarlo y monitorearlo hasta que mejorara.",
        ar: "استيقظ طفلي وهو يعاني من الحمى، وكان علي البقاء في المنزل لرعايته"
      },
      alibi: {
        en: "Doctor's note or school absence slip",
        fr: "Certificat médical ou justificatif scolaire",
        es: "Nota médica o justificante escolar",
        ar: "تقرير طبي أو ملاحظة من المدرسة"
      }
    },
    {
      text: {
        en: "Forgot important document at home",
        fr: "J'ai oublié un document important à la maison",
        es: "Olvidé un documento importante en casa",
        ar: "نسيت مستندًا هامًا في المنزل"
      },
      backstory: {
        en: "I left in a hurry and forgot a key document at home, so I had to go back and that made me lose a lot of time.",
        fr: "J'ai quitté la maison en oubliant un document essentiel, et j'ai dû retourner le chercher, ce qui m'a fait perdre du temps.",
        es: "Salí apresurado y dejé un documento clave en casa, por lo que tuve que regresar y eso me hizo perder mucho tiempo.",
        ar: "خرجت مسرعًا وتركت مستندًا مهمًا في المنزل، مما أجبرني على العودة لاسترجاعه وأدى إلى تأخري"
      },
      alibi: {
        en: "Picture of the forgotten document",
        fr: "Photo du document oublié",
        es: "Foto del documento olvidado",
        ar: "صورة للمستند المنسي"
      }
    }
  ],
  plausible: [
    {
      text: {
        en: "I had a banking issue",
        fr: "J'ai eu un problème bancaire",
        es: "Tuve un problema bancario",
        ar: "كان لدي مشكلة مصرفية"
      },
      backstory: {
        en: "I got an alert from my bank about suspicious activity on my account, and I had to visit the branch to resolve it.",
        fr: "Ma banque m'a signalé une activité suspecte sur mon compte et j'ai dû aller en agence pour régler le problème.",
        es: "Mi banco me notificó sobre una actividad sospechosa en mi cuenta y tuve que acudir personalmente para resolverlo.",
        ar: "أبلغني البنك عن نشاط مشبوه في حسابي واضطررت للذهاب إلى الفرع لحل المشكلة"
      },
      alibi: {
        en: "Bank receipt or email confirmation",
        fr: "Relevé bancaire ou e-mail de la banque",
        es: "Estado de cuenta o confirmación del banco",
        ar: "كشف حساب أو بريد إلكتروني من البنك"
      }
    },
    {
      text: {
        en: "My Wi-Fi router stopped working",
        fr: "Mon routeur Wi-Fi est tombé en panne",
        es: "Mi router de internet dejó de funcionar",
        ar: "جهاز التوجيه الخاص بالإنترنت تعطل"
      },
      backstory: {
        en: "My home router suddenly stopped functioning, and I had to wait for the technician to arrive and fix it.",
        fr: "Mon routeur a cessé de fonctionner, et j'ai dû attendre qu'un technicien vienne le réparer avant de pouvoir me connecter.",
        es: "Mi conexión dejó de funcionar porque el router se averió y tuve que esperar a que viniera un técnico a repararlo.",
        ar: "توقف جهاز التوجيه عن العمل فجأة، واضطررت إلى انتظار فني لإصلاحه قبل أن أتمكن من العمل"
      },
      alibi: {
        en: "Repair receipt or technician report",
        fr: "Facture du technicien",
        es: "Recibo del técnico de reparación",
        ar: "إيصال الإصلاح من الفني"
      }
    },
    {
      text: {
        en: "I locked myself out of my house",
        fr: "Je me suis enfermé dehors",
        es: "Me quedé fuera de casa sin llaves",
        ar: "أغلقت الباب بالخارج ونسيت المفتاح"
      },
      backstory: {
        en: "I accidentally left my keys inside while stepping out to take a call and had to wait for the locksmith to arrive.",
        fr: "J'ai fermé la porte par accident en sortant pour jeter les poubelles, et j'ai dû attendre un serrurier.",
        es: "Salí a tirar la basura y la puerta se cerró sola. Tuve que esperar a un cerrajero para poder entrar.",
        ar: "خرجت لإلقاء القمامة وأغلقت الباب ورائي بدون المفتاح، وكان علي انتظار صانع مفاتيح لفتحه"
      },
      alibi: {
        en: "Locksmith bill or a neighbor's message",
        fr: "Facture du serrurier",
        es: "Recibo del cerrajero",
        ar: "إيصال من صانع المفاتيح"
      }
    }
  ],
  ridiculous: [
    {
      text: {
        en: "My cat spilled coffee on my keyboard",
        fr: "Mon chat a renversé du café sur mon clavier",
        es: "Mi gato derramó café sobre mi teclado",
        ar: "قطتي سكبت القهوة على لوحة المفاتيح"
      },
      backstory: {
        en: "I was working with a cup of coffee, and my cat jumped onto my desk, knocking it all over my laptop.",
        fr: "Mon chat a sauté sur mon bureau et a renversé ma tasse de café sur mon ordinateur, rendant impossible de l'utiliser.",
        es: "Mientras trabajaba, mi gato saltó a la mesa y tiró toda mi taza de café sobre mi laptop. Tuve que limpiarlo todo.",
        ar: "قفزت قطتي على المكتب وأسقطت كوب القهوة بالكامل على جهاز الكمبيوتر مما أدى لتعطله"
      },
      alibi: {
        en: "Picture of spilled coffee",
        fr: "Photo du clavier taché de café",
        es: "Foto del desastre",
        ar: "صورة للوحة المفاتيح المبللة"
      }
    }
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
        en: "I was outside last night, saw strange lights, and suddenly lost track of time—must have been an alien encounter.",
        fr: "J'étais dehors à regarder les étoiles, et la prochaine chose dont je me souviens, c'est de me réveiller tard dans mon lit.",
        es: "Salí a mirar las estrellas anoche, y cuando desperté, me encontré de vuelta en mi cama mucho más tarde de lo normal.",
        ar: "خرجت للنظر إلى السماء في الليل، وفجأة فقدت وعيي واستيقظت متأخرًا في اليوم التالي"
      },
      alibi: {
        en: "Edited UFO news screenshot",
        fr: "Article de presse sur les OVNIs",
        es: "Noticia de avistamiento OVNI",
        ar: "لقطة شاشة من تقرير عن ظهور أجسام غريبة"
      }
    }
  ]
};