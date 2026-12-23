// Leçon de chaque niveau : objectif, exemple résolu pas à pas, puis une question dont la première réponse est la bonne.
const LESSONS = {
    fr: {
        levels: [
            {
                goal: 'Trouver le nombre caché dans une égalité.',
                problem: '🥚 + 8 = 20',
                steps: ['La balance est droite : les deux côtés pèsent pareil.', "Enlève 8 de chaque côté. La balance reste droite, et l'œuf est tout seul.", "20 − 8 = 12, donc l'œuf pèse 12. Vérifie : 12 + 8 = 20."],
                ask: '3 × 🥚 = 15. Combien pèse un œuf ?',
                options: [['5', 'Oui : 15 partagé en 3, cela fait 5.'], ['12', 'Tu as enlevé 3. Ici il y a 3 œufs : il faut partager 15.'], ['45', "Un seul œuf ne peut pas peser plus que les trois ensemble."]]
            },
            {
                goal: "Alléger les deux plateaux, étape par étape, pour isoler l'œuf.",
                problem: '3 × 🥚 + 6 = 27',
                steps: ['Il y a un poids de 6 avec les œufs. Écris 6, puis touche « − » : 27 − 6 = 21.', 'Il reste 3 œufs = 21. Écris 3, puis touche « ÷ » : 21 ÷ 3 = 7.', "L'œuf pèse 7. Vérifie : 3 × 7 + 6 = 27."],
                ask: '2 × 🥚 + 5 = 19. Que fais-tu en premier ?',
                options: [['Enlever 5', 'Oui : il reste 2 × 🥚 = 14, puis on partage en 2.'], ['Partager en 2', "Le poids 5 gêne : 5 et 19 ne se partagent pas bien en 2. Enlève-le d'abord."], ['Enlever 2', "2 est le nombre d'œufs, pas un poids. Il n'y a pas 2 à enlever."]]
            },
            {
                goal: "Résoudre une équation avec x des deux côtés.",
                problem: '5<i>x</i> + 4 = 2<i>x</i> + 16',
                steps: ["<i>x</i> est le poids d'un œuf : 5<i>x</i> veut dire 5 œufs.", 'Écris 2, puis touche « − 🥚 » : 2 œufs partent de chaque côté. Il reste 3<i>x</i> + 4 = 16.', 'Enlève 4 : 3<i>x</i> = 12. Partage en 3 : <i>x</i> = 4.', 'Vérifie : 5 × 4 + 4 = 24 et 2 × 4 + 16 = 24.'],
                ask: '4<i>x</i> + 3 = <i>x</i> + 15. On enlève 1 œuf de chaque côté. Que reste-t-il ?',
                options: [['3<i>x</i> + 3 = 15', "Oui, et il n'y a plus d'œufs que d'un côté."], ['4<i>x</i> + 3 = 15', "L'œuf doit partir des deux côtés, à gauche aussi."], ['3<i>x</i> + 3 = 14', "Tu as aussi enlevé 1 au poids. On enlève un œuf, pas 1."]]
            },
            {
                goal: 'Utiliser les nombres négatifs et les parenthèses dans une équation.',
                problem: '2<i>x</i> − 6 = 10',
                steps: ['Le ballon −6 allège son plateau de 6. Pour l\'annuler, ajoute 6 des deux côtés.', '2<i>x</i> = 16, donc <i>x</i> = 8. Vérifie : 2 × 8 − 6 = 10.', 'Un sac contient plusieurs choses. 3(<i>x</i> + 2), ce sont 3 sacs avec chacun un œuf et un poids de 2.', 'Ouvre les sacs : 3(<i>x</i> + 2) = 3<i>x</i> + 6.', 'Un œuf peut aussi avoir un poids négatif, comme −4.'],
                ask: 'On ouvre 4(<i>x</i> − 3). Que trouve-t-on ?',
                options: [['4<i>x</i> − 12', 'Oui : 4 œufs, et 4 ballons de −3.'], ['4<i>x</i> − 3', 'Il y a un ballon −3 dans chacun des 4 sacs.'], ['<i>x</i> − 12', 'Il y a aussi un œuf dans chacun des 4 sacs.']]
            }
        ],
        news: {
            '0.1': 'Nouveau : plusieurs œufs. Ils pèsent tous la même chose.',
            '0.5': "Nouveau : plusieurs poids sur le même plateau. Additionne-les d'abord.",
            '0.9': "Nouveau : un œuf de chaque côté. Si tu l'enlèves des deux côtés, la balance reste droite.",
            '1.2': 'Nouveau : des œufs des deux côtés. Enlèves-en autant de chaque côté.',
            '1.7': 'Nouveau : le poids peut être un nombre à virgule.',
            '2.4': 'Nouveau : les sacs. Tu peux les partager ou les ouvrir.',
            '3.2': "Nouveau : l'œuf peut avoir un poids négatif. Le bouton ± change le signe."
        }
    },
    en: {
        levels: [
            {
                goal: 'Find the number hidden in an equality.',
                problem: '🥚 + 8 = 20',
                steps: ['The scales are level: both sides weigh the same.', 'Take 8 off each side. The scales stay level, and the egg is alone.', '20 − 8 = 12, so the egg weighs 12. Check: 12 + 8 = 20.'],
                ask: '3 × 🥚 = 15. How much does one egg weigh?',
                options: [['5', 'Yes: 15 shared by 3 is 5.'], ['12', 'You took away 3. There are 3 eggs here: you need to share 15.'], ['45', 'One egg cannot weigh more than all three together.']]
            },
            {
                goal: 'Lighten both pans, step by step, until the egg is alone.',
                problem: '3 × 🥚 + 6 = 27',
                steps: ['A weight of 6 sits with the eggs. Type 6, then tap "−": 27 − 6 = 21.', 'Now 3 eggs = 21. Type 3, then tap "÷": 21 ÷ 3 = 7.', 'The egg weighs 7. Check: 3 × 7 + 6 = 27.'],
                ask: '2 × 🥚 + 5 = 19. What do you do first?',
                options: [['Take away 5', 'Yes: 2 × 🥚 = 14 is left, then share by 2.'], ['Share by 2', 'The 5 is in the way: 5 and 19 do not share nicely by 2. Take it away first.'], ['Take away 2', '2 is the number of eggs, not a weight. There is no 2 to take away.']]
            },
            {
                goal: 'Solve an equation with x on both sides.',
                problem: '5<i>x</i> + 4 = 2<i>x</i> + 16',
                steps: ['<i>x</i> is the weight of one egg: 5<i>x</i> means 5 eggs.', 'Type 2, then tap "− 🥚": 2 eggs leave each side. That leaves 3<i>x</i> + 4 = 16.', 'Take away 4: 3<i>x</i> = 12. Share by 3: <i>x</i> = 4.', 'Check: 5 × 4 + 4 = 24 and 2 × 4 + 16 = 24.'],
                ask: '4<i>x</i> + 3 = <i>x</i> + 15. We take 1 egg off each side. What is left?',
                options: [['3<i>x</i> + 3 = 15', 'Yes, and now only one side has eggs.'], ['4<i>x</i> + 3 = 15', 'The egg must leave both sides, the left one too.'], ['3<i>x</i> + 3 = 14', 'You also took 1 off the weight. We remove an egg, not 1.']]
            },
            {
                goal: 'Use negative numbers and brackets in an equation.',
                problem: '2<i>x</i> − 6 = 10',
                steps: ['The −6 balloon makes its pan 6 lighter. To cancel it, add 6 to both sides.', '2<i>x</i> = 16, so <i>x</i> = 8. Check: 2 × 8 − 6 = 10.', 'A sack holds several things. 3(<i>x</i> + 2) is 3 sacks, each with one egg and a weight of 2.', 'Open the sacks: 3(<i>x</i> + 2) = 3<i>x</i> + 6.', 'An egg can also have a negative weight, such as −4.'],
                ask: 'We open 4(<i>x</i> − 3). What do we find?',
                options: [['4<i>x</i> − 12', 'Yes: 4 eggs, and 4 balloons of −3.'], ['4<i>x</i> − 3', 'There is a −3 balloon in each of the 4 sacks.'], ['<i>x</i> − 12', 'There is also an egg in each of the 4 sacks.']]
            }
        ],
        news: {
            '0.1': 'New: several eggs. They all weigh the same.',
            '0.5': 'New: several weights on one pan. Add them up first.',
            '0.9': 'New: an egg on each side. If you take it off both sides, the scales stay level.',
            '1.2': 'New: eggs on both sides. Take the same number off each side.',
            '1.7': 'New: the weight can be a decimal number.',
            '2.4': 'New: sacks. You can share them or open them.',
            '3.2': 'New: the egg can have a negative weight. The ± button changes the sign.'
        }
    },
    es: {
        levels: [
            {
                goal: 'Encontrar el número escondido en una igualdad.',
                problem: '🥚 + 8 = 20',
                steps: ['La balanza está recta: los dos lados pesan lo mismo.', 'Quita 8 de cada lado. La balanza sigue recta y el huevo se queda solo.', '20 − 8 = 12, así que el huevo pesa 12. Comprueba: 12 + 8 = 20.'],
                ask: '3 × 🥚 = 15. ¿Cuánto pesa un huevo?',
                options: [['5', 'Sí: 15 repartido entre 3 da 5.'], ['12', 'Has quitado 3. Aquí hay 3 huevos: hay que repartir 15.'], ['45', 'Un solo huevo no puede pesar más que los tres juntos.']]
            },
            {
                goal: 'Aligerar los dos platos, paso a paso, hasta dejar solo el huevo.',
                problem: '3 × 🥚 + 6 = 27',
                steps: ['Hay un peso de 6 con los huevos. Escribe 6 y toca «−»: 27 − 6 = 21.', 'Quedan 3 huevos = 21. Escribe 3 y toca «÷»: 21 ÷ 3 = 7.', 'El huevo pesa 7. Comprueba: 3 × 7 + 6 = 27.'],
                ask: '2 × 🥚 + 5 = 19. ¿Qué haces primero?',
                options: [['Quitar 5', 'Sí: queda 2 × 🥚 = 14 y luego se reparte entre 2.'], ['Repartir entre 2', 'El 5 molesta: 5 y 19 no se reparten bien entre 2. Quítalo primero.'], ['Quitar 2', '2 es el número de huevos, no un peso. No hay ningún 2 que quitar.']]
            },
            {
                goal: 'Resolver una ecuación con x en los dos lados.',
                problem: '5<i>x</i> + 4 = 2<i>x</i> + 16',
                steps: ['<i>x</i> es el peso de un huevo: 5<i>x</i> quiere decir 5 huevos.', 'Escribe 2 y toca «− 🥚»: se van 2 huevos de cada lado. Queda 3<i>x</i> + 4 = 16.', 'Quita 4: 3<i>x</i> = 12. Reparte entre 3: <i>x</i> = 4.', 'Comprueba: 5 × 4 + 4 = 24 y 2 × 4 + 16 = 24.'],
                ask: '4<i>x</i> + 3 = <i>x</i> + 15. Quitamos 1 huevo de cada lado. ¿Qué queda?',
                options: [['3<i>x</i> + 3 = 15', 'Sí, y ahora solo hay huevos en un lado.'], ['4<i>x</i> + 3 = 15', 'El huevo debe irse de los dos lados, también del izquierdo.'], ['3<i>x</i> + 3 = 14', 'También has quitado 1 al peso. Quitamos un huevo, no 1.']]
            },
            {
                goal: 'Usar números negativos y paréntesis en una ecuación.',
                problem: '2<i>x</i> − 6 = 10',
                steps: ['El globo −6 aligera su plato en 6. Para anularlo, suma 6 en los dos lados.', '2<i>x</i> = 16, así que <i>x</i> = 8. Comprueba: 2 × 8 − 6 = 10.', 'Un saco contiene varias cosas. 3(<i>x</i> + 2) son 3 sacos, cada uno con un huevo y un peso de 2.', 'Abre los sacos: 3(<i>x</i> + 2) = 3<i>x</i> + 6.', 'Un huevo también puede tener un peso negativo, como −4.'],
                ask: 'Abrimos 4(<i>x</i> − 3). ¿Qué encontramos?',
                options: [['4<i>x</i> − 12', 'Sí: 4 huevos y 4 globos de −3.'], ['4<i>x</i> − 3', 'Hay un globo −3 en cada uno de los 4 sacos.'], ['<i>x</i> − 12', 'También hay un huevo en cada uno de los 4 sacos.']]
            }
        ],
        news: {
            '0.1': 'Nuevo: varios huevos. Todos pesan lo mismo.',
            '0.5': 'Nuevo: varios pesos en el mismo plato. Súmalos primero.',
            '0.9': 'Nuevo: un huevo en cada lado. Si lo quitas de los dos, la balanza sigue recta.',
            '1.2': 'Nuevo: huevos en los dos lados. Quita los mismos de cada lado.',
            '1.7': 'Nuevo: el peso puede ser un número decimal.',
            '2.4': 'Nuevo: los sacos. Puedes repartirlos o abrirlos.',
            '3.2': 'Nuevo: el huevo puede tener un peso negativo. El botón ± cambia el signo.'
        }
    }
};
