import { TranslatedExcuse } from '../types';
import { ExcuseDatabase } from './types';

export const schoolExcuses: ExcuseDatabase = {
  mild: [
    {
      text: {
        en: "I wasn't feeling well",
        fr: "Je ne me sentais pas bien",
        es: "No me sentía bien",
        ar: "لم أكن أشعر أنني بخير"
      },
      backstory: {
        en: "I woke up with a headache and felt too weak to focus in class. I tried getting ready but felt dizzy, so I decided to stay home and rest.",
        fr: "Je me suis réveillé avec un mal de tête et je me sentais trop faible pour me concentrer en classe. J'ai essayé de me préparer, mais j'ai eu des vertiges, alors j'ai décidé de rester à la maison pour me reposer.",
        es: "Me desperté con dolor de cabeza y me sentí demasiado débil para concentrarme en clase. Intenté prepararme, pero me mareé, así que decidí quedarme en casa y descansar.",
        ar: "استيقظت مع صداع شديد وشعرت بالضعف الشديد لدرجة أنني لم أتمكن من التركيز في المدرسة. حاولت الاستعداد لكنني شعرت بالدوار، فقررت البقاء في المنزل للراحة"
      },
      alibi: {
        en: "Picture of medicine or thermometer",
        fr: "Photo de médicaments ou thermomètre",
        es: "Foto de un medicamento o termómetro",
        ar: "صورة لدواء أو ميزان حرارة"
      }
    },
    {
      text: {
        en: "I missed the bus",
        fr: "J'ai raté le bus",
        es: "Perdí el autobús",
        ar: "فاتتني الحافلة"
      },
      backstory: {
        en: "I was running a little late, and by the time I got to the bus stop, it had already left. I tried calling someone for a ride, but no one was available.",
        fr: "J'étais un peu en retard et quand je suis arrivé à l'arrêt, le bus était déjà parti. J'ai essayé d'appeler quelqu'un pour me déposer, mais personne n'était disponible.",
        es: "Salí un poco tarde y, cuando llegué a la parada, el autobús ya se había ido. Intenté llamar a alguien para que me llevara, pero nadie estaba disponible.",
        ar: "تأخرت قليلاً وعندما وصلت إلى موقف الحافلة، كانت قد غادرت بالفعل. حاولت الاتصال بأحد للحصول على توصيلة، لكن لم يكن أحد متاحاً"
      },
      alibi: {
        en: "Screenshot of bus schedule",
        fr: "Capture d'écran de l'horaire du bus",
        es: "Captura de pantalla del horario del autobús",
        ar: "لقطة شاشة لجدول الحافلات"
      }
    },
    {
      text: {
        en: "I overslept",
        fr: "Je me suis réveillé en retard",
        es: "Me quedé dormido",
        ar: "نمت أكثر من اللازم"
      },
      backstory: {
        en: "I set my alarm but somehow didn't hear it. I only woke up when it was too late to get ready and make it to school on time.",
        fr: "J'avais réglé mon réveil, mais je ne l'ai pas entendu. Je ne me suis réveillé qu'une fois qu'il était trop tard pour me préparer et aller à l'école à temps.",
        es: "Puse la alarma, pero de alguna manera no la escuché. Solo me desperté cuando ya era demasiado tarde para prepararme e ir a la escuela a tiempo.",
        ar: "ضبطت المنبه، لكن بطريقة ما لم أسمعه. استيقظت فقط عندما كان الوقت متأخراً جداً للتحضير والوصول إلى المدرسة"
      },
      alibi: {
        en: "Screenshot of alarm settings",
        fr: "Capture d'écran des paramètres de l'alarme",
        es: "Captura de pantalla de la configuración de la alarma",
        ar: "لقطة شاشة لإعدادات المنبه"
      }
    },
    {
      text: {
        en: "My clothes weren't dry",
        fr: "Mes vêtements n'étaient pas secs",
        es: "Mi ropa no estaba seca",
        ar: "ملابسي لم تجف"
      },
      backstory: {
        en: "I washed my uniform last night, and it didn't dry completely. I couldn't wear wet clothes to school, so I had to wait for them to dry.",
        fr: "J'ai lavé mon uniforme hier soir, mais il n'a pas séché complètement. Je ne pouvais pas aller à l'école avec des vêtements mouillés, alors j'ai dû attendre qu'ils sèchent.",
        es: "Lavé mi uniforme anoche y no se secó completamente. No podía ir a la escuela con la ropa mojada, así que tuve que esperar a que se secara.",
        ar: "غسلت زيي المدرسي الليلة الماضية لكنه لم يجف تماماً. لم أستطع الذهاب بملابس مبللة لذا كان علي الانتظار حتى تجف"
      },
      alibi: {
        en: "Picture of damp clothes",
        fr: "Photo des vêtements humides",
        es: "Foto de la ropa húmeda",
        ar: "صورة للملابس الرطبة"
      }
    },
    {
      text: {
        en: "I had to babysit my sibling",
        fr: "J'ai dû garder mon petit frère/ma petite sœur",
        es: "Tuve que cuidar a mi hermano",
        ar: "كان علي رعاية أخي الصغير"
      },
      backstory: {
        en: "My parents had to leave early for work, and they asked me to take care of my younger sibling until they returned.",
        fr: "Mes parents sont partis tôt pour le travail et m'ont demandé de m'occuper de mon frère/ma sœur jusqu'à leur retour.",
        es: "Mis padres tuvieron que irse temprano al trabajo y me pidieron que cuidara a mi hermano menor hasta que regresaran.",
        ar: "غادر والداي للعمل في وقت مبكر وطلبوا مني العناية بأخي الصغير حتى عودتهم"
      },
      alibi: {
        en: "Picture of sibling at home",
        fr: "Photo de mon frère/ma sœur à la maison",
        es: "Foto de mi hermano en casa",
        ar: "صورة للأخ الصغير في المنزل"
      }
    },
    {
      text: {
        en: "The power went out",
        fr: "Il y a eu une coupure de courant",
        es: "Se fue la luz",
        ar: "انقطعت الكهرباء"
      },
      backstory: {
        en: "I was getting ready when the power suddenly went out, making it impossible to finish getting dressed or access my school materials.",
        fr: "J'étais en train de me préparer quand l'électricité s'est soudainement coupée, m'empêchant de finir de m'habiller ou d'accéder à mon matériel scolaire.",
        es: "Estaba preparándome cuando de repente se cortó la electricidad, lo que hizo imposible terminar de vestirme o acceder a mis materiales escolares.",
        ar: "أثناء استعدادي، انقطعت الكهرباء فجأة مما جعل من المستحيل إنهاء الاستعداد أو الوصول إلى المواد الدراسية"
      },
      alibi: {
        en: "Screenshot of power outage notice",
        fr: "Capture d'écran d'un avis de panne de courant",
        es: "Captura de pantalla de un aviso de apagón",
        ar: "لقطة شاشة لإشعار انقطاع الكهرباء"
      }
    },
    {
      text: {
        en: "I had an important appointment",
        fr: "J'avais un rendez-vous important",
        es: "Tenía una cita importante",
        ar: "كان لدي موعد مهم"
      },
      backstory: {
        en: "I had a dentist appointment that was scheduled months ago, and I couldn't miss it. I thought I'd be back in time but got delayed.",
        fr: "J'avais un rendez-vous chez le dentiste prévu depuis des mois, et je ne pouvais pas le manquer. J'ai pensé que je serais de retour à temps, mais j'ai été retardé.",
        es: "Tenía una cita con el dentista programada hace meses y no podía perderla. Pensé que volvería a tiempo, pero me retrasé.",
        ar: "كان لدي موعد طبيب أسنان محدد منذ أشهر ولم أستطع تأجيله. اعتقدت أنني سأعود في الوقت المناسب لكني تأخرت"
      },
      alibi: {
        en: "Appointment confirmation message",
        fr: "Message de confirmation de rendez-vous",
        es: "Mensaje de confirmación de la cita",
        ar: "رسالة تأكيد الموعد"
      }
    },
    {
      text: {
        en: "I forgot my homework",
        fr: "J'ai oublié mes devoirs",
        es: "Olvidé mi tarea",
        ar: "نسيت واجبي المدرسي"
      },
      backstory: {
        en: "I left my completed homework on my desk at home. Since I couldn't submit it, I thought it was better to stay home and avoid trouble.",
        fr: "J'ai laissé mes devoirs sur mon bureau à la maison. Comme je ne pouvais pas les rendre, j'ai préféré rester à la maison pour éviter d'avoir des ennuis.",
        es: "Dejé mi tarea terminada en mi escritorio en casa. Como no podía entregarla, pensé que era mejor quedarme en casa para evitar problemas.",
        ar: "تركت الواجب المنجز على مكتبي في المنزل. بما أنني لم أستطع تسليمه، فضلت البقاء في المنزل لتجنب المشاكل"
      },
      alibi: {
        en: "Picture of the forgotten homework",
        fr: "Photo des devoirs oubliés",
        es: "Foto de la tarea olvidada",
        ar: "صورة الواجب المنسي"
      }
    },
    {
      text: {
        en: "My pet got sick",
        fr: "Mon animal de compagnie était malade",
        es: "Mi mascota se enfermó",
        ar: "مرض حيواني الأليف"
      },
      backstory: {
        en: "My pet started acting strange in the morning, and I couldn't leave them alone until I was sure they were okay.",
        fr: "Mon animal de compagnie a commencé à agir bizarrement le matin, et je ne pouvais pas le laisser seul avant d'être sûr qu'il allait bien.",
        es: "Mi mascota empezó a actuar de manera extraña en la mañana, y no podía dejarla sola hasta estar seguro de que estaba bien.",
        ar: "بدأ حيواني الأليف بالتصرف بشكل غريب في الصباح ولم أستطع تركه وحده حتى تأكدت من أنه بخير"
      },
      alibi: {
        en: "Vet appointment slip or picture of pet",
        fr: "Facture du vétérinaire ou photo de l'animal malade",
        es: "Recibo de la cita veterinaria o foto de la mascota",
        ar: "إيصال موعد الطبيب البيطري أو صورة للحيوان"
      }
    },
    {
      text: {
        en: "I had a family emergency",
        fr: "J'ai eu une urgence familiale",
        es: "Tuve una emergencia familiar",
        ar: "كانت هناك حالة طوارئ عائلية"
      },
      backstory: {
        en: "A close relative called early in the morning with an urgent situation, and I had to stay back to assist my family.",
        fr: "Un proche a appelé tôt le matin avec une situation urgente, et j'ai dû rester pour aider ma famille.",
        es: "Un pariente cercano llamó temprano en la mañana con una situación urgente, y tuve que quedarme para ayudar a mi familia.",
        ar: "اتصل أحد الأقارب صباحاً بمشكلة طارئة، وكان علي البقاء للمساعدة في حلها"
      },
      alibi: {
        en: "Text messages from a family member",
        fr: "Capture d'écran des messages familiaux",
        es: "Captura de pantalla de mensajes familiares",
        ar: "لقطة شاشة من رسائل العائلة"
      }
    }
  ],
  plausible: [
    {
      text: {
        en: "I had an upset stomach",
        fr: "J'avais mal au ventre",
        es: "Tenía malestar estomacal",
        ar: "كنت أعاني من اضطراب في المعدة"
      },
      backstory: {
        en: "I ate something that didn't sit well with me the night before, and I felt nauseous all morning. I didn't want to risk feeling worse at school.",
        fr: "J'ai mangé quelque chose qui ne m'a pas convenu la veille et je me sentais nauséeux toute la matinée. Je ne voulais pas risquer d'empirer en allant à l'école.",
        es: "Comí algo que me cayó mal la noche anterior, y me sentí con náuseas toda la mañana. No quería arriesgarme a sentirme peor en la escuela.",
        ar: "تناولت طعاماً غير مناسب الليلة الماضية وشعرت بالغثيان طوال الصباح. لم أرغب في المخاطرة والشعور بسوء أكبر في المدرسة"
      },
      alibi: {
        en: "Doctor's note or receipt for medicine",
        fr: "Ordonnance du médecin ou reçu de médicament",
        es: "Nota médica o recibo de medicamento",
        ar: "وصفة طبية أو إيصال شراء دواء"
      }
    },
    {
      text: {
        en: "My internet wasn't working",
        fr: "Ma connexion Internet ne fonctionnait pas",
        es: "Mi internet no funcionaba",
        ar: "الإنترنت لم يكن يعمل"
      },
      backstory: {
        en: "I needed to submit an assignment online before going to school, but the internet was down, and I had to wait for it to come back.",
        fr: "Je devais soumettre un devoir en ligne avant d'aller à l'école, mais Internet était en panne et j'ai dû attendre qu'il revienne.",
        es: "Necesitaba enviar una tarea en línea antes de ir a la escuela, pero el internet estaba caído y tuve que esperar a que regresara.",
        ar: "كان علي تقديم واجب مدرسي عبر الإنترنت قبل الذهاب إلى المدرسة، لكن الإنترنت كان معطلاً، واضطررت للانتظار حتى يعود"
      },
      alibi: {
        en: "Screenshot of internet outage",
        fr: "Capture d'écran de la panne d'Internet",
        es: "Captura de pantalla de la falla de internet",
        ar: "لقطة شاشة لانقطاع الإنترنت"
      }
    },
    {
      text: {
        en: "My shoes were missing",
        fr: "Je ne trouvais pas mes chaussures",
        es: "No encontraba mis zapatos",
        ar: "لم أجد حذائي"
      },
      backstory: {
        en: "I couldn't find my school shoes anywhere, and I spent too much time searching for them. Eventually, I had to give up.",
        fr: "Je ne trouvais pas mes chaussures d'école et j'ai perdu trop de temps à les chercher. Finalement, j'ai abandonné.",
        es: "No podía encontrar mis zapatos escolares en ningún lado y pasé demasiado tiempo buscándolos. Finalmente, tuve que rendirme.",
        ar: "لم أتمكن من العثور على حذائي المدرسي في أي مكان، وقضيت وقتاً طويلاً في البحث عنه، وفي النهاية اضطررت للاستسلام"
      },
      alibi: {
        en: "Picture of empty shoe rack",
        fr: "Photo de l'étagère à chaussures vide",
        es: "Foto de la estantería vacía de zapatos",
        ar: "صورة لرف الأحذية الفارغ"
      }
    },
    {
      text: {
        en: "My backpack broke",
        fr: "Mon sac à dos s'est cassé",
        es: "Se rompió mi mochila",
        ar: "حقيبتي المدرسية تعطلت"
      },
      backstory: {
        en: "As I was leaving, the strap on my backpack snapped, and I couldn't carry all my books properly. I tried fixing it, but it took too long.",
        fr: "En partant, la sangle de mon sac s'est rompue et je ne pouvais pas transporter mes livres correctement. J'ai essayé de le réparer, mais ça a pris trop de temps.",
        es: "Al salir, la correa de mi mochila se rompió y no podía llevar mis libros adecuadamente. Intenté arreglarla, pero tomó demasiado tiempo.",
        ar: "أثناء خروجي، انقطعت حزام حقيبتي ولم أتمكن من حمل كتبي بشكل صحيح. حاولت إصلاحها لكنها استغرقت وقتاً طويلاً"
      },
      alibi: {
        en: "Picture of broken backpack",
        fr: "Photo du sac cassé",
        es: "Foto de la mochila rota",
        ar: "صورة للحقيبة المكسورة"
      }
    },
    {
      text: {
        en: "I had to take care of my grandparent",
        fr: "J'ai dû m'occuper de mon grand-parent",
        es: "Tuve que cuidar a mi abuelo",
        ar: "كان علي الاعتناء بجدي"
      },
      backstory: {
        en: "My grandparent needed help with their medicine and other morning tasks, and I had to stay with them until another family member arrived.",
        fr: "Mon grand-parent avait besoin d'aide pour ses médicaments et d'autres tâches matinales, alors j'ai dû rester jusqu'à ce qu'un autre membre de la famille arrive.",
        es: "Mi abuelo necesitaba ayuda con sus medicinas y tareas matutinas, y tuve que quedarme con él hasta que llegara otro familiar.",
        ar: "كان جدي بحاجة إلى المساعدة في تناول أدويته والقيام ببعض المهام الصباحية، وكان علي البقاء معه حتى وصول فرد آخر من العائلة"
      },
      alibi: {
        en: "Picture of medication schedule",
        fr: "Photo du planning de médicaments",
        es: "Foto del horario de medicamentos",
        ar: "صورة لجدول الأدوية"
      }
    }
  ],
  ridiculous: [
    {
      text: {
        en: "My dog ate my homework",
        fr: "Mon chien a mangé mes devoirs",
        es: "Mi perro se comió mi tarea",
        ar: "كلبي أكل واجبي"
      },
      backstory: {
        en: "I left my homework on the table, and my dog somehow got to it and chewed it up completely.",
        fr: "J'ai laissé mes devoirs sur la table, et mon chien les a complètement déchiquetés.",
        es: "Dejé mi tarea en la mesa, y mi perro de alguna manera la alcanzó y la destrozó por completo.",
        ar: "تركت واجبي المدرسي على الطاولة، لكن كلبي قفز عليها ومزقه تماماً"
      },
      alibi: {
        en: "Picture of torn homework",
        fr: "Photo des devoirs déchirés",
        es: "Foto de la tarea destruida",
        ar: "صورة للواجب الممزق"
      }
    },
    {
      text: {
        en: "I got stuck in my blanket",
        fr: "Je suis resté coincé dans ma couverture",
        es: "Me quedé atrapado en mi cobija",
        ar: "علقت داخل البطانية"
      },
      backstory: {
        en: "My blanket got wrapped around me tightly in the morning, and I struggled for too long to get out of it.",
        fr: "Ma couverture s'est enroulée autour de moi le matin et j'ai mis trop de temps à m'en sortir.",
        es: "Mi cobija se enredó alrededor de mí por la mañana y pasé demasiado tiempo tratando de salir de ella.",
        ar: "أثناء النهوض في الصباح، التفَّت البطانية حولي ولم أتمكن من الخروج منها بسرعة"
      },
      alibi: {
        en: "Picture of tangled blanket",
        fr: "Photo de la couverture enroulée",
        es: "Foto de la cobija enredada",
        ar: "صورة للبطانية العالقة"
      }
    },
    {
      text: {
        en: "I couldn't find my house keys",
        fr: "Je ne trouvais pas mes clés de maison",
        es: "No encontraba las llaves de casa",
        ar: "لم أجد مفاتيح المنزل"
      },
      backstory: {
        en: "I thought they were on the table, but they disappeared. I couldn't leave because I had to lock the house before going.",
        fr: "Je pensais qu'elles étaient sur la table, mais elles avaient disparu. Je ne pouvais pas partir sans fermer la maison.",
        es: "Pensé que estaban en la mesa, pero desaparecieron. No podía salir porque tenía que cerrar la casa antes de irme.",
        ar: "ظننت أن المفاتيح على الطاولة لكنها اختفت فجأة. لم أتمكن من الخروج لأنني كنت بحاجة لقفل المنزل"
      },
      alibi: {
        en: "Picture of empty key hook",
        fr: "Photo du porte-clés vide",
        es: "Foto del gancho de llaves vacío",
        ar: "صورة لتعليقة المفاتيح الفارغة"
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
        en: "I went outside last night, saw strange lights, and suddenly found myself waking up way past school hours. I think they erased my memory.",
        fr: "Je suis sorti pour prendre l'air hier soir, j'ai vu des lumières étranges et je me suis réveillé tard. Je pense qu'ils m'ont effacé la mémoire.",
        es: "Salí anoche a tomar aire fresco, vi luces extrañas y de repente desperté muy tarde. Creo que me borraron la memoria.",
        ar: "خرجت لأستنشق بعض الهواء الليلة الماضية، ورأيت أضواء غريبة ثم استيقظت متأخراً جداً. أعتقد أنهم محوا ذاكرتي"
      },
      alibi: {
        en: "Screenshot of a UFO sighting report",
        fr: "Capture d'écran d'un rapport d'observation d'OVNI",
        es: "Captura de pantalla de un informe de avistamiento de ovnis",
        ar: "لقطة شاشة من تقرير عن ظهور الأجسام الطائرة"
      }
    },
    {
      text: {
        en: "I was mistaken for a celebrity",
        fr: "On m'a pris pour une célébrité",
        es: "Me confundieron con un famoso",
        ar: "اعتقد الناس أنني نجم مشهور"
      },
      backstory: {
        en: "Someone thought I looked like a famous person and started following me around. It took me hours to convince them I wasn't who they thought.",
        fr: "Quelqu'un pensait que je ressemblais à une star et a commencé à me suivre. J'ai mis des heures à les convaincre que ce n'était pas moi.",
        es: "Alguien pensó que me parecía a una celebridad famosa y comenzó a seguirme. Tardé horas en convencerlos de que no era yo.",
        ar: "ظنني بعض الأشخاص أنني شخصية مشهورة وبدأوا بملاحقتي، واستغرق الأمر ساعات لإقناعهم بأنني لست الشخص المطلوب"
      },
      alibi: {
        en: "Picture with a confused stranger",
        fr: "Photo avec un inconnu confus",
        es: "Foto con un desconocido confundido",
        ar: "صورة مع شخص غريب مرتبك"
      }
    },
    {
      text: {
        en: "I fell into a wormhole",
        fr: "Je suis tombé dans un trou de ver",
        es: "Caí en un agujero de gusano",
        ar: "دخلت إلى بعد زمني آخر"
      },
      backstory: {
        en: "While taking a shortcut to school, I stepped into a weird puddle and suddenly lost hours of time. I'm still not sure what happened.",
        fr: "En prenant un raccourci vers l'école, j'ai marché dans une flaque d'eau étrange et j'ai perdu plusieurs heures. Je ne sais toujours pas ce qui s'est passé.",
        es: "Tomé un atajo hacia la escuela, pisé un charco raro y de repente perdí horas de mi vida.",
        ar: "أثناء طريقي للمدرسة، سقطت في حفرة غريبة واختفى الوقت فجأة. لا زلت لا أفهم ماذا حدث"
      },
      alibi: {
        en: "Picture of mysterious puddle",
        fr: "Photo de la mystérieuse flaque d'eau",
        es: "Foto del misterioso charco",
        ar: "صورة للحفرة الغامضة"
      }
    }
  ]
};