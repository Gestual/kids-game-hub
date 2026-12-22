// Leçon de chaque niveau : objectif, exemple résolu pas à pas, puis une question dont la première réponse est la bonne.
const LESSONS = {
    fr: {
        levels: [
            {
                goal: 'Lire des indices et procéder par élimination.',
                problem: 'La personne coupable était <b>dans le jardin</b>. Suspects : Léa, Hugo et Noah.',
                steps: ['« Léa était dans la cuisine. » Une personne n\'est qu\'à un seul endroit : ce n\'est pas Léa.', "« Hugo n'était pas dans le jardin. » Ce n'est pas Hugo non plus.", "Il ne reste que Noah. C'est forcément Noah, même si aucun indice n'en parle !", 'Dans ton carnet, note ✗ et ✓ pour ne rien oublier.'],
                ask: 'La personne coupable avait une lampe. « Tom portait un parapluie. » « Jade n\'avait pas de lampe. » Qui est-ce ?',
                options: [['Zoé', 'Oui : Tom et Jade sont éliminés, il ne reste que Zoé.'], ['Tom', 'Tom avait un parapluie, donc pas la lampe.'], ['Jade', "L'indice dit que Jade n'avait pas de lampe."]]
            },
            {
                goal: "Comprendre ce qu'un texte suggère sans le dire.",
                problem: "« Inès avait <b>de la farine sur les manches</b>. » Où était Inès ?",
                steps: ["Le texte ne donne pas l'endroit. Demande-toi : où trouve-t-on de la farine ?", 'Dans une cuisine ! La farine est un indice caché.', 'Note ✓ pour Inès dans la cuisine, puis ✗ pour les autres suspects dans cette pièce.'],
                ask: '« Tom avait de quoi avancer dans un couloir sans lumière. » Que portait Tom ?',
                options: [['Une lampe de poche', 'Oui : sans lumière, il faut une lampe.'], ['Un parapluie', 'Un parapluie protège de la pluie. Il ne pleut pas dans un couloir.'], ['Une guitare', "Une guitare n'aide pas à voir dans le noir."]]
            },
            {
                goal: 'Relier plusieurs indices et calculer des horaires.',
                problem: '« Malik était dans le jardin. » « La personne qui était dans le jardin portait un parapluie. »',
                steps: ['Le deuxième indice ne cite aucun nom. Mais on sait qui était dans le jardin : Malik.', 'Donc Malik portait le parapluie. Deux indices ensemble en donnent un troisième.', '« La photo a été prise 45 min après 14 h 15 » : 14 h 15 + 45 min = 15 h.'],
                ask: 'Une photo est prise 30 min avant 16 h 30. À quelle heure ?',
                options: [['16 h', 'Oui : 16 h 30 moins 30 min, cela fait 16 h.'], ['17 h', "C'est 30 min après. Ici, on dit avant."], ['15 h 30', "C'est une heure avant, et non 30 min."]]
            },
            {
                goal: 'Trouver le témoignage qui ne peut pas être vrai.',
                problem: '1. « Tom était dans la cuisine. »<br>2. « Zoé était dans la cuisine. »<br>3. « Tom n\'était pas dans le jardin. »',
                steps: ['Un seul témoignage est faux. Et deux suspects ne sont jamais au même endroit.', '1 et 2 ne peuvent pas être vrais ensemble : le faux est donc 1 ou 2.', 'Alors 3 est forcément vrai. Appuie-toi dessus.', "Ensuite, suppose que 1 est faux et regarde si tout colle. Sinon, c'est 2."],
                ask: '1. « Jade était dans le garage. »<br>2. « Jade n\'était pas dans le garage. »<br>3. « Noah était dans le jardin. »<br>Lequel est vrai à coup sûr ?',
                options: [['Le 3', 'Oui : le faux est 1 ou 2, donc 3 est vrai.'], ['Le 1', '1 et 2 se contredisent. Un des deux est faux, mais on ne sait pas encore lequel.'], ['Le 2', '1 et 2 se contredisent. Un des deux est faux, mais on ne sait pas encore lequel.']]
            }
        ],
        news: {
            '0.3': 'Nouveau : deux choses à trouver pour chaque suspect. Sers-toi du carnet.',
            '0.4': 'Nouveau : « La personne qui… » Cherche de qui on parle grâce à un autre indice.',
            '0.6': 'Nouveau : des photos prises à des heures différentes.',
            '1.3': 'Nouveau : « avant ». Range les photos de la plus tôt à la plus tard.',
            '1.6': "Nouveau : « ou ». Une seule des deux possibilités est vraie."
        }
    },
    en: {
        levels: [
            {
                goal: 'Read clues and rule people out.',
                problem: 'The guilty person was <b>in the garden</b>. Suspects: Léa, Hugo and Noah.',
                steps: ['"Léa was in the kitchen." A person is only in one place: it is not Léa.', '"Hugo was not in the garden." It is not Hugo either.', 'Only Noah is left. It must be Noah, even though no clue mentions that name!', 'In your notebook, mark ✗ and ✓ so you do not forget anything.'],
                ask: 'The guilty person had a torch. "Tom was carrying an umbrella." "Jade did not have a torch." Who is it?',
                options: [['Zoé', 'Yes: Tom and Jade are ruled out, only Zoé is left.'], ['Tom', 'Tom had an umbrella, so not the torch.'], ['Jade', 'The clue says that Jade did not have a torch.']]
            },
            {
                goal: 'Understand what a text hints at without saying it.',
                problem: '"Inès had <b>flour on both sleeves</b>." Where was Inès?',
                steps: ['The text does not name the place. Ask yourself: where do you find flour?', 'In a kitchen! The flour is a hidden clue.', 'Mark ✓ for Inès in the kitchen, then ✗ for the other suspects in that room.'],
                ask: '"Tom had something to help in a corridor with no lights." What was Tom carrying?',
                options: [['A torch', 'Yes: with no lights, you need a torch.'], ['An umbrella', 'An umbrella keeps the rain off. It does not rain in a corridor.'], ['A guitar', 'A guitar does not help you see in the dark.']]
            },
            {
                goal: 'Link several clues and work out times.',
                problem: '"Malik was in the garden." "The person who was in the garden was carrying an umbrella."',
                steps: ['The second clue gives no name. But we know who was in the garden: Malik.', 'So Malik was carrying the umbrella. Two clues together give a third one.', '"The photo was taken 45 min after 2:15 pm": 2:15 + 45 min = 3 pm.'],
                ask: 'A photo is taken 30 min before 4:30 pm. At what time?',
                options: [['4 pm', 'Yes: 4:30 minus 30 min is 4 pm.'], ['5 pm', 'That is 30 min after. Here it says before.'], ['3:30 pm', 'That is one hour before, not 30 min.']]
            },
            {
                goal: 'Find the statement that cannot be true.',
                problem: '1. "Tom was in the kitchen."<br>2. "Zoé was in the kitchen."<br>3. "Tom was not in the garden."',
                steps: ['Exactly one statement is false. And two suspects are never in the same place.', '1 and 2 cannot both be true: so the false one is 1 or 2.', 'Then 3 must be true. Build on it.', 'Next, suppose 1 is false and see if everything fits. If not, it is 2.'],
                ask: '1. "Jade was in the garage."<br>2. "Jade was not in the garage."<br>3. "Noah was in the garden."<br>Which one is certainly true?',
                options: [['Number 3', 'Yes: the false one is 1 or 2, so 3 is true.'], ['Number 1', '1 and 2 contradict each other. One of them is false, but we do not know which yet.'], ['Number 2', '1 and 2 contradict each other. One of them is false, but we do not know which yet.']]
            }
        ],
        news: {
            '0.3': 'New: two things to find for each suspect. Use the notebook.',
            '0.4': 'New: "The person who…" Use another clue to find out who that is.',
            '0.6': 'New: photos taken at different times.',
            '1.3': 'New: "before". Put the photos in order, earliest to latest.',
            '1.6': 'New: "or". Only one of the two possibilities is true.'
        }
    },
    es: {
        levels: [
            {
                goal: 'Leer pistas e ir descartando.',
                problem: 'La persona culpable estaba <b>en el jardín</b>. Sospechosos: Léa, Hugo y Noah.',
                steps: ['«Léa estaba en la cocina.» Una persona solo está en un sitio: no es Léa.', '«Hugo no estaba en el jardín.» Tampoco es Hugo.', 'Solo queda Noah. ¡Tiene que ser Noah, aunque ninguna pista lo nombre!', 'En tu cuaderno, marca ✗ y ✓ para no olvidar nada.'],
                ask: 'La persona culpable tenía una linterna. «Tom llevaba un paraguas.» «Jade no tenía linterna.» ¿Quién es?',
                options: [['Zoé', 'Sí: Tom y Jade quedan descartados, solo queda Zoé.'], ['Tom', 'Tom tenía un paraguas, así que no la linterna.'], ['Jade', 'La pista dice que Jade no tenía linterna.']]
            },
            {
                goal: 'Entender lo que un texto sugiere sin decirlo.',
                problem: '«Inès tenía <b>harina en las mangas</b>.» ¿Dónde estaba Inès?',
                steps: ['El texto no dice el lugar. Pregúntate: ¿dónde hay harina?', '¡En una cocina! La harina es una pista escondida.', 'Marca ✓ para Inès en la cocina y ✗ para los demás sospechosos en ese lugar.'],
                ask: '«Tom tenía algo para avanzar por un pasillo sin luz.» ¿Qué llevaba Tom?',
                options: [['Una linterna', 'Sí: sin luz hace falta una linterna.'], ['Un paraguas', 'Un paraguas protege de la lluvia. En un pasillo no llueve.'], ['Una guitarra', 'Una guitarra no ayuda a ver en la oscuridad.']]
            },
            {
                goal: 'Unir varias pistas y calcular horas.',
                problem: '«Malik estaba en el jardín.» «La persona que estaba en el jardín llevaba un paraguas.»',
                steps: ['La segunda pista no dice ningún nombre. Pero sabemos quién estaba en el jardín: Malik.', 'Así que Malik llevaba el paraguas. Dos pistas juntas dan una tercera.', '«La foto se hizo 45 min después de las 14:15»: 14:15 + 45 min = 15:00.'],
                ask: 'Una foto se hace 30 min antes de las 16:30. ¿A qué hora?',
                options: [['16:00', 'Sí: 16:30 menos 30 min son las 16:00.'], ['17:00', 'Eso es 30 min después. Aquí dice antes.'], ['15:30', 'Eso es una hora antes, no 30 min.']]
            },
            {
                goal: 'Encontrar el testimonio que no puede ser verdad.',
                problem: '1. «Tom estaba en la cocina.»<br>2. «Zoé estaba en la cocina.»<br>3. «Tom no estaba en el jardín.»',
                steps: ['Solo un testimonio es falso. Y dos sospechosos nunca están en el mismo sitio.', '1 y 2 no pueden ser verdad a la vez: el falso es 1 o 2.', 'Entonces 3 es verdad seguro. Apóyate en él.', 'Después, supón que 1 es falso y mira si todo encaja. Si no, es 2.'],
                ask: '1. «Jade estaba en el garaje.»<br>2. «Jade no estaba en el garaje.»<br>3. «Noah estaba en el jardín.»<br>¿Cuál es verdad seguro?',
                options: [['El 3', 'Sí: el falso es 1 o 2, así que 3 es verdad.'], ['El 1', '1 y 2 se contradicen. Uno es falso, pero todavía no sabemos cuál.'], ['El 2', '1 y 2 se contradicen. Uno es falso, pero todavía no sabemos cuál.']]
            }
        ],
        news: {
            '0.3': 'Nuevo: dos cosas que averiguar de cada sospechoso. Usa el cuaderno.',
            '0.4': 'Nuevo: «La persona que…» Averigua quién es con otra pista.',
            '0.6': 'Nuevo: fotos hechas a horas distintas.',
            '1.3': 'Nuevo: «antes». Ordena las fotos de la más temprana a la más tardía.',
            '1.6': 'Nuevo: «o». Solo una de las dos posibilidades es verdad.'
        }
    }
};
