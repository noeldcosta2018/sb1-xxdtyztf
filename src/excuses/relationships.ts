import { TranslatedExcuse } from '../types';
import { ExcuseDatabase } from './types';

export const relationshipsExcuses: ExcuseDatabase = {
  mild: [
    {
      text: {
        en: "I was too tired",
        fr: "J'étais trop fatigué",
        es: "Estaba demasiado cansado",
        ar: "كنت متعبًا جدًا"
      },
      backstory: {
        en: "I had a long day at work, and by the time I got home, I was completely drained. I thought I'd take a short nap before meeting up, but I fell asleep longer than planned.",
        fr: "J'ai eu une longue journée de travail, et en rentrant chez moi, j'étais complètement épuisé. J'ai voulu faire une courte sieste avant de sortir, mais j'ai dormi plus longtemps que prévu.",
        es: "Tuve un día largo en el trabajo y, cuando llegué a casa, estaba completamente agotado. Pensé en tomar una siesta corta antes de salir, pero dormí más de lo planeado.",
        ar: "كان لدي يوم طويل في العمل، وعندما عدت إلى المنزل، كنت منهكًا تمامًا. قررت أخذ قيلولة قصيرة قبل الخروج، لكنني نمت أكثر مما خططت"
      },
      alibi: {
        en: "Screenshot of an alarm set for a nap",
        fr: "Capture d'écran de l'alarme réglée pour la sieste",
        es: "Captura de pantalla de la alarma configurada para la siesta",
        ar: "لقطة شاشة لمنبه مضبوط بعد القيلولة"
      }
    },
    {
      text: {
        en: "I got caught up with work",
        fr: "J'étais pris par le travail",
        es: "Me atrapó el trabajo",
        ar: "انشغلت في العمل"
      },
      backstory: {
        en: "A last-minute project landed on my desk, and I couldn't leave it unfinished. I kept hoping to wrap it up quickly, but one thing led to another, and I lost track of time.",
        fr: "Un projet de dernière minute est tombé sur mon bureau, et je ne pouvais pas partir sans le finir. Je pensais le terminer rapidement, mais cela a pris plus de temps que prévu.",
        es: "Un proyecto de última hora llegó a mi escritorio y no podía dejarlo sin terminar. Pensé que terminaría rápido, pero se complicó y perdí la noción del tiempo.",
        ar: "جاءني مشروع في اللحظة الأخيرة ولم أستطع تركه دون إنجازه. كنت آمل أن أنتهي منه بسرعة، لكن استغرق الأمر أكثر من المتوقع"
      },
      alibi: {
        en: "Screenshot of emails or task list",
        fr: "Capture d'écran des e-mails ou de la liste des tâches",
        es: "Captura de pantalla de correos electrónicos o lista de tareas",
        ar: "لقطة شاشة لرسائل البريد الإلكتروني أو قائمة المهام"
      }
    },
    {
      text: {
        en: "I forgot to charge my phone",
        fr: "J'ai oublié de charger mon téléphone",
        es: "Olvidé cargar mi teléfono",
        ar: "نسيت شحن هاتفي"
      },
      backstory: {
        en: "My phone died while I was out, and I didn't realize it until I got home. Without it, I couldn't see any messages or calls, and by the time I charged it, it was too late.",
        fr: "Mon téléphone s'est éteint alors que j'étais dehors, et je ne m'en suis rendu compte qu'en rentrant chez moi. Sans lui, je n'ai pas vu tes messages, et quand je l'ai rechargé, il était trop tard.",
        es: "Mi teléfono se quedó sin batería mientras estaba fuera, y no me di cuenta hasta que llegué a casa. No pude ver mensajes ni llamadas y, cuando lo cargué, ya era tarde.",
        ar: "نفدت بطارية هاتفي أثناء وجودي بالخارج ولم أدرك ذلك إلا بعد وصولي إلى المنزل. لم أتمكن من رؤية الرسائل أو المكالمات، وبحلول الوقت الذي قمت فيه بشحنه، كان الأوان قد فات"
      },
      alibi: {
        en: "Screenshot of low battery warning",
        fr: "Capture d'écran de l'avertissement de batterie faible",
        es: "Captura de pantalla del aviso de batería baja",
        ar: "لقطة شاشة لتحذير البطارية المنخفضة"
      }
    },
    {
      text: {
        en: "I had a headache",
        fr: "J'avais mal à la tête",
        es: "Tenía dolor de cabeza",
        ar: "كنت أعاني من صداع"
      },
      backstory: {
        en: "A mild headache started in the afternoon, and I thought it would go away. I took some medicine and waited, but it didn't help, and I couldn't focus on anything.",
        fr: "J'ai ressenti un léger mal de tête dans l'après-midi, et j'ai pensé qu'il passerait. J'ai pris un médicament et attendu, mais rien n'y faisait.",
        es: "Me empezó un leve dolor de cabeza por la tarde y pensé que se iría. Tomé un medicamento y esperé, pero no mejoró y no podía concentrarme en nada.",
        ar: "شعرت بصداع خفيف في فترة الظهيرة واعتقدت أنه سيزول. تناولت دواء وانتظرت، لكنه لم يتحسن ولم أستطع التركيز على أي شيء"
      },
      alibi: {
        en: "Picture of medicine",
        fr: "Photo du médicament",
        es: "Foto del medicamento",
        ar: "صورة للدواء"
      }
    },
    {
      text: {
        en: "I got stuck in traffic",
        fr: "J'étais coincé dans les embouteillages",
        es: "Me quedé atrapado en el tráfico",
        ar: "علقت في زحمة المرور"
      },
      backstory: {
        en: "I left on time, but an unexpected traffic jam kept me stuck for ages. I kept thinking it would clear up, but it just got worse.",
        fr: "Je suis parti à l'heure, mais un embouteillage imprévu m'a retenu pendant des heures. Je pensais que ça se débloquerait, mais la situation n'a fait qu'empirer.",
        es: "Salí a tiempo, pero un embotellamiento inesperado me mantuvo atrapado por horas. Pensé que se despejaría, pero solo empeoró.",
        ar: "خرجت في الوقت المناسب، لكن زحمة المرور المفاجئة أبقتني عالقًا لساعات. كنت أعتقد أن الزحمة ستخف، لكنها زادت سوءًا"
      },
      alibi: {
        en: "Screenshot of traffic app",
        fr: "Capture d'écran d'une application de trafic routier",
        es: "Captura de pantalla de la app del tráfico",
        ar: "لقطة شاشة من تطبيق المرور"
      }
    },
    {
      text: {
        en: "I lost track of time",
        fr: "J'ai perdu la notion du temps",
        es: "Perdí la noción del tiempo",
        ar: "فقدت الإحساس بالوقت"
      },
      backstory: {
        en: "I got absorbed in a TV show, and before I knew it, hours had passed. I genuinely thought I had more time until I checked the clock.",
        fr: "Je me suis plongé dans une série télé, et avant de m'en rendre compte, des heures s'étaient écoulées. Je pensais avoir encore du temps jusqu'à ce que je regarde l'heure.",
        es: "Me absorbí viendo una serie y, cuando me di cuenta, habían pasado horas. Realmente pensé que tenía más tiempo hasta que miré el reloj.",
        ar: "كنت منشغلًا في مشاهدة مسلسل، وعندما نظرت إلى الساعة، اكتشفت أن الساعات مرت بسرعة. كنت أعتقد أن لدي وقتًا أكثر"
      },
      alibi: {
        en: "Screenshot of TV episode history",
        fr: "Capture d'écran de l'historique des épisodes regardés",
        es: "Captura de pantalla del historial de episodios de TV",
        ar: "لقطة شاشة من سجل مشاهدة الحلقات"
      }
    },
    {
      text: {
        en: "I had a family obligation",
        fr: "J'avais une obligation familiale",
        es: "Tenía un compromiso familiar",
        ar: "كان لدي التزام عائلي"
      },
      backstory: {
        en: "My parents needed my help with something unexpected, and I couldn't say no. I thought it would take a few minutes, but it turned into hours.",
        fr: "Mes parents avaient besoin de mon aide pour quelque chose d'inattendu, et je ne pouvais pas refuser. Je pensais que ce serait rapide, mais ça a duré des heures.",
        es: "Mis padres me pidieron ayuda con algo inesperado y no podía decirles que no. Pensé que serían unos minutos, pero se convirtieron en horas.",
        ar: "احتاج والداي إلى مساعدتي في شيء غير متوقع ولم أستطع أن أقول لا. توقعت أن يستغرق الأمر بضع دقائق لكنه امتد لساعات"
      },
      alibi: {
        en: "Picture of family gathering",
        fr: "Photo de la réunion de famille",
        es: "Foto de la reunión familiar",
        ar: "صورة من الاجتماع العائلي"
      }
    },
    {
      text: {
        en: "I wasn't feeling social",
        fr: "Je ne me sentais pas d'humeur sociale",
        es: "No me sentía social",
        ar: "لم أكن في مزاج اجتماعي"
      },
      backstory: {
        en: "I just felt mentally drained and wasn't in the right mindset to be around people. I thought I could shake it off, but it didn't happen.",
        fr: "J'étais mentalement épuisé et je ne me sentais pas prêt à voir du monde. J'ai pensé que ça passerait, mais je n'ai pas réussi à me motiver.",
        es: "Estaba mentalmente agotado y no me sentía en el estado adecuado para estar rodeado de gente. Pensé que me animaría, pero no sucedió.",
        ar: "شعرت بالإرهاق العقلي ولم أكن في المزاج المناسب لرؤية الناس. ظننت أنني سأتحسن لاحقًا، لكنني لم أشعر بالرغبة في الخروج"
      },
      alibi: {
        en: "Screenshot of a self-care article",
        fr: "Capture d'écran d'un article sur le bien-être",
        es: "Captura de pantalla de un artículo de autocuidado",
        ar: "لقطة شاشة لمقال عن العناية الذاتية"
      }
    },
    {
      text: {
        en: "I had to babysit",
        fr: "J'ai dû garder des enfants",
        es: "Tuve que cuidar niños",
        ar: "اضطررت لرعاية الأطفال"
      },
      backstory: {
        en: "My sibling asked me last minute to watch their kids, and I couldn't say no. It was only supposed to be for an hour, but it stretched way longer.",
        fr: "Mon frère m'a demandé à la dernière minute de garder ses enfants, et je n'ai pas pu dire non. Ça ne devait durer qu'une heure, mais ça s'est prolongé.",
        es: "Mi hermano me pidió a última hora que cuidara a sus hijos, y no pude decir que no. Se suponía que sería una hora, pero se alargó mucho más.",
        ar: "طلب مني أخي أو أختي رعاية أطفاله في اللحظة الأخيرة، ولم أتمكن من الرفض. كان من المفترض أن يستغرق الأمر ساعة فقط، لكنه طال أكثر من المتوقع"
      },
      alibi: {
        en: "Picture with the kids",
        fr: "Photo avec les enfants",
        es: "Foto con los niños",
        ar: "صورة مع الأطفال"
      }
    },
    {
      text: {
        en: "I forgot our plans",
        fr: "J'ai oublié nos plans",
        es: "Olvidé nuestros planes",
        ar: "نسيت خططنا"
      },
      backstory: {
        en: "My calendar reminder didn't go off, and I completely forgot about our plans until you mentioned it. I felt so bad when I realized.",
        fr: "Mon rappel de calendrier ne s'est pas déclenché, et j'ai complètement oublié nos plans jusqu'à ce que tu me le rappelles.",
        es: "Mi recordatorio del calendario no sonó, y olvidé completamente nuestros planes hasta que me lo recordaste. Me sentí fatal cuando me di cuenta.",
        ar: "لم يعمل التذكير الموجود في التقويم الخاص بي، ونسيت تمامًا خططنا حتى أخبرتني. شعرت بالأسف عندما أدركت ذلك"
      },
      alibi: {
        en: "Screenshot of missed calendar alert",
        fr: "Capture d'écran de l'alerte manquée",
        es: "Captura de pantalla de la alerta perdida en el calendario",
        ar: "لقطة شاشة للتذكير المفقود في التقويم"
      }
    }
  ],
  plausible: [
    {
      text: {
        en: "My car broke down",
        fr: "Ma voiture est tombée en panne",
        es: "Mi coche se averió",
        ar: "تعطلت سيارتي"
      },
      backstory: {
        en: "On the way to meet you, my car suddenly wouldn't start. I called roadside assistance, but they took forever, and I had no way to get there on time.",
        fr: "Sur le chemin pour te rejoindre, ma voiture ne voulait plus démarrer. J'ai appelé l'assistance routière, mais ils ont mis trop de temps à arriver.",
        es: "Camino a nuestro encuentro, mi coche dejó de funcionar de repente. Llamé a la asistencia vial, pero tardaron demasiado y no pude llegar a tiempo.",
        ar: "أثناء طريقي إليك، توقفت سيارتي فجأة عن العمل. اتصلت بخدمة المساعدة على الطريق، لكنهم استغرقوا وقتًا طويلًا للوصول"
      },
      alibi: {
        en: "Picture of the car or service receipt",
        fr: "Photo de la voiture ou reçu de réparation",
        es: "Foto del coche o recibo del servicio",
        ar: "صورة للسيارة أو إيصال الإصلاح"
      }
    },
    {
      text: {
        en: "I wasn't feeling well",
        fr: "Je ne me sentais pas bien",
        es: "No me sentía bien",
        ar: "لم أشعر أنني بحالة جيدة"
      },
      backstory: {
        en: "I started feeling nauseous earlier in the day and hoped it would pass, but it just got worse. I didn't want to risk feeling worse while out.",
        fr: "J'ai commencé à me sentir nauséeux plus tôt dans la journée et j'espérais que ça passerait, mais ça a empiré. Je ne voulais pas prendre de risque en sortant.",
        es: "Me empecé a sentir mareado durante el día y esperaba que pasara, pero solo empeoró. No quería arriesgarme a sentirme peor estando fuera.",
        ar: "شعرت بالغثيان في وقت سابق من اليوم واعتقدت أنه سيزول، لكنه أصبح أسوأ. لم أرغب في المخاطرة بالخروج والشعور بالسوء"
      },
      alibi: {
        en: "Screenshot of medicine purchase",
        fr: "Capture d'écran d'un achat de médicaments",
        es: "Captura de pantalla de la compra de medicamentos",
        ar: "لقطة شاشة من شراء الأدوية"
      }
    },
    {
      text: {
        en: "Work asked me to stay late",
        fr: "Mon travail m'a retenu tard",
        es: "Me pidieron quedarme en el trabajo",
        ar: "طُلب مني البقاء في العمل لوقت متأخر"
      },
      backstory: {
        en: "My boss suddenly needed me to stay and finish something urgent. I couldn't say no, and by the time I was done, I was too exhausted.",
        fr: "Mon patron m'a soudainement demandé de rester pour finir quelque chose d'urgent. Quand j'ai terminé, j'étais trop fatigué pour sortir.",
        es: "Mi jefe me pidió de repente que me quedara para terminar algo urgente. No pude decir que no, y cuando terminé, estaba demasiado agotado.",
        ar: "فجأة طلب مني مديري البقاء لإنهاء أمر عاجل. لم أتمكن من الرفض، وعندما أنهيت العمل كنت مرهقًا جدًا"
      },
      alibi: {
        en: "Screenshot of work email",
        fr: "Capture d'écran d'un e-mail professionnel",
        es: "Captura de pantalla de un correo del trabajo",
        ar: "لقطة شاشة من بريد إلكتروني للعمل"
      }
    },
    {
      text: {
        en: "I lost my wallet",
        fr: "J'ai perdu mon portefeuille",
        es: "Perdí mi cartera",
        ar: "أضعت محفظتي"
      },
      backstory: {
        en: "I was ready to leave, but I couldn't find my wallet anywhere. I searched for it everywhere and finally found it too late to leave.",
        fr: "J'étais prêt à partir, mais je ne retrouvais plus mon portefeuille. J'ai cherché partout et je l'ai finalement retrouvé trop tard.",
        es: "Estaba listo para salir, pero no encontraba mi cartera por ningún lado. La busqué por toda la casa y, cuando la encontré, ya era muy tarde.",
        ar: "كنت مستعدًا للخروج، لكنني لم أجد محفظتي في أي مكان. بحثت عنها لفترة طويلة وعندما وجدتها كان الوقت قد تأخر"
      },
      alibi: {
        en: "Picture of found wallet",
        fr: "Photo du portefeuille retrouvé",
        es: "Foto de la cartera encontrada",
        ar: "صورة للمحفظة بعد العثور عليها"
      }
    },
    {
      text: {
        en: "My phone broke",
        fr: "Mon téléphone s'est cassé",
        es: "Se rompió mi teléfono",
        ar: "تحطم هاتفي"
      },
      backstory: {
        en: "My phone slipped from my hand and cracked badly, and I had to rush to get it repaired, which took much longer than expected.",
        fr: "Il est tombé et s'est fissuré, et j'ai dû le faire réparer en urgence, ce qui a pris beaucoup plus de temps que prévu.",
        es: "Se me cayó de la mano y se rompió la pantalla, así que tuve que ir a repararlo, lo que tomó mucho más tiempo de lo esperado.",
        ar: "سقط الهاتف من يدي وتحطم بالكامل، واضطررت للذهاب لإصلاحه، واستغرق ذلك وقتًا أطول مما توقعت"
      },
      alibi: {
        en: "Picture of cracked phone",
        fr: "Photo du téléphone cassé",
        es: "Foto del teléfono roto",
        ar: "صورة للهاتف المكسور"
      }
    }
  ],
  ridiculous: [
    {
      text: {
        en: "My cat wouldn't let me leave",
        fr: "Mon chat ne voulait pas me laisser partir",
        es: "Mi gato no me dejaba irme",
        ar: "لم يسمح لي قطتي بالمغادرة"
      },
      backstory: {
        en: "My cat sat on my lap and refused to move. Every time I tried to get up, they clung onto me, and I felt guilty moving them.",
        fr: "Mon chat s'est installé sur mes genoux et refusait de bouger. Chaque fois que j'essayais de me lever, il s'accrochait à moi.",
        es: "Mi gato se sentó en mi regazo y se negó a moverse. Cada vez que intentaba levantarme, se aferraba a mí, y me sentí culpable de moverlo.",
        ar: "جلست قطتي في حضني ورفضت التحرك. في كل مرة حاولت النهوض، تشبثت بي ولم أستطع إخراجها"
      },
      alibi: {
        en: "Picture of cat on lap",
        fr: "Photo du chat sur mes genoux",
        es: "Foto del gato en el regazo",
        ar: "صورة للقط في حضني"
      }
    },
    {
      text: {
        en: "I got stuck in my jacket",
        fr: "Je suis resté coincé dans ma veste",
        es: "Me quedé atrapado en mi chaqueta",
        ar: "علقت في سترتي"
      },
      backstory: {
        en: "While putting on my jacket, the zipper got stuck, and I couldn't get it off or zip it up. I struggled for a long time and gave up.",
        fr: "En mettant ma veste, la fermeture éclair s'est coincée et je ne pouvais ni l'enlever ni la fermer.",
        es: "Mientras me ponía la chaqueta, la cremallera se atascó, y no pude quitármela ni subirla. Luché con ella durante mucho tiempo y me rendí.",
        ar: "أثناء ارتداء سترتي، علقت السحاب ولم أتمكن من خلعها أو إغلاقها. حاولت لفترة طويلة ثم استسلمت"
      },
      alibi: {
        en: "Picture of stuck zipper",
        fr: "Photo de la fermeture bloquée",
        es: "Foto de la cremallera atascada",
        ar: "صورة للسحاب العالق"
      }
    },
    {
      text: {
        en: "I was caught in a surprise parade",
        fr: "J'ai été coincé dans un défilé surprise",
        es: "Me atrapó un desfile sorpresa",
        ar: "علقت في موكب مفاجئ"
      },
      backstory: {
        en: "I stepped out to head to our meeting and suddenly found myself in the middle of a random street parade. It took forever to find my way out.",
        fr: "Je suis sorti de chez moi et me suis retrouvé au milieu d'un défilé de rue, il m'a fallu une éternité pour en sortir.",
        es: "Salí de casa para encontrarte y, de repente, me vi en medio de un desfile callejero. Me tomó una eternidad salir de allí.",
        ar: "خرجت متجهًا للقائك ووجدت نفسي في وسط موكب مفاجئ، استغرق الأمر وقتًا طويلًا للخروج منه"
      },
      alibi: {
        en: "Picture of parade",
        fr: "Photo du défilé",
        es: "Foto del desfile",
        ar: "صورة للموكب"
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
        en: "I went outside to get some fresh air, and the next thing I knew, I woke up much later with no memory of what happened.",
        fr: "Je suis sorti pour prendre l'air, et la prochaine chose dont je me souviens, c'est de me réveiller des heures plus tard sans souvenir de ce qui s'est passé.",
        es: "Salí a tomar aire fresco y lo siguiente que supe es que desperté horas después sin recordar qué pasó.",
        ar: "خرجت لأستنشق بعض الهواء النقي، وفجأة وجدت نفسي أستيقظ بعد ساعات دون أن أتذكر ما حدث"
      },
      alibi: {
        en: "Screenshot of UFO sighting news",
        fr: "Capture d'écran d'un article sur les OVNIs",
        es: "Captura de pantalla de una noticia sobre OVNIs",
        ar: "لقطة شاشة من خبر عن الأجسام الطائرة"
      }
    },
    {
      text: {
        en: "I joined a reality show by mistake",
        fr: "J'ai accidentellement participé à une émission de télé-réalité",
        es: "Entré por error en un reality show",
        ar: "اشتركت في برنامج تلفزيون الواقع بالخطأ"
      },
      backstory: {
        en: "I walked into what I thought was a restaurant, and it turned out to be a live reality show taping, and I couldn't leave.",
        fr: "Je suis entré dans ce que je pensais être un restaurant, mais c'était en fait un tournage d'émission, et je n'ai pas pu partir.",
        es: "Caminaba hacia el restaurante y entré en lo que pensé que era la entrada, pero resultó ser la grabación de un reality show.",
        ar: "دخلت إلى مكان ظننت أنه مطعم، لكنه كان تصويرًا مباشرًا لبرنامج تلفزيوني ولم أستطع المغادرة"
      },
      alibi: {
        en: "Screenshot of reality show footage",
        fr: "Capture d'écran de l'émission en direct",
        es: "Captura de pantalla del programa en vivo",
        ar: "لقطة شاشة من العرض التلفزيوني"
      }
    },
    {
      text: {
        en: "My doppelgänger showed up",
        fr: "Mon sosie est apparu",
        es: "Mi doble apareció",
        ar: "ظهر شخص يشبهني تمامًا"
      },
      backstory: {
        en: "I saw someone who looked exactly like me and got so distracted that I spent hours following them.",
        fr: "J'ai vu quelqu'un qui me ressemblait exactement et j'ai passé des heures à le suivre.",
        es: "Vi a alguien idéntico a mí en la calle y me distraje siguiéndolo por horas.",
        ar: "رأيت شخصًا يشبهني تمامًا وأصبت بالذهول لدرجة أنني قضيت ساعات في متابعته"
      },
      alibi: {
        en: "Picture of lookalike from a distance",
        fr: "Photo de mon \"double\" à distance",
        es: "Foto del \"doble\" desde lejos",
        ar: "صورة للشخص المشابه من بعيد"
      }
    }
  ]
};