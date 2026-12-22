// Leçon de chaque niveau : objectif, exemple résolu pas à pas, puis une question dont la première réponse est la bonne.
// {3/4} s'affiche comme une vraie fraction.
const LESSONS = {
    fr: {
        levels: [
            {
                goal: 'Placer un nombre sur une ligne graduée.',
                problem: 'Trouver <b>63</b> sur une ligne de 0 à 100',
                steps: ['Regarde les nombres écrits, puis compte les traits. Ici, il y a 10 traits de 0 à 100 : chacun vaut 10.', '63 est entre 60 (6e trait) et 70 (7e trait).', '63 est plus près de 60 : place-toi juste au-dessus. Les flèches ▲ ▼ règlent finement.'],
                ask: 'Une ligne va de 0 à 500 et chaque trait vaut 50. Que vaut le 3e trait ?',
                options: [['150', 'Oui : 3 × 50 = 150.'], ['3', 'On compte bien 3 traits, mais chacun vaut 50.'], ['300', 'Chaque trait vaut 50, et non 100.']]
            },
            {
                goal: 'Placer des nombres à virgule et des fractions.',
                problem: 'Trouver <b>3,7</b>',
                steps: ['3,7 est plus grand que 3 et plus petit que 4.', "Imagine l'espace entre 3 et 4 coupé en 10 parts égales. Il faut monter de 7 parts.", 'Pour une fraction, sors les entiers : {5/4} = 1 + {1/4}, un peu au-dessus de 1. C\'est aussi 1,25.'],
                ask: 'Où se trouve 0,45 ?',
                options: [['Entre 0,4 et 0,5', 'Oui, exactement au milieu.'], ['Entre 4 et 5', '0,45 est plus petit que 1.'], ['Entre 0,5 et 0,6', '0,45 est plus petit que 0,5, car 0,5 = 0,50.']]
            },
            {
                goal: 'Utiliser les nombres négatifs et lire des coordonnées.',
                problem: 'Trouver <b>−7</b>, puis le point <b>(2 ; −3)</b>',
                steps: ['0 est la surface. −7 se trouve 7 sous la surface.', '−7 est plus bas que −3 : il est donc plus petit.', "Pour (2 ; −3), pars de 0. Le premier nombre se lit à l'horizontale : va à 2, vers la droite.", 'Le second se lit à la verticale : descends de 3.'],
                ask: 'Comment aller en (−4 ; 3) depuis 0 ?',
                options: [['4 à gauche, 3 en haut', 'Oui : négatif veut dire vers la gauche, puis on monte.'], ['3 à droite, 4 en bas', "Tu as inversé les deux nombres. On commence par l'horizontale."], ['4 à droite, 3 en haut', 'Regarde le signe : −4 est à gauche de 0.']]
            },
            {
                goal: 'Calculer avec des nombres négatifs.',
                problem: '<b>−5 + 8</b>, puis <b>4 − (−6)</b>',
                steps: ['−5 + 8 : pars de −5 et monte de 8. Tu passes 0 et tu arrives à 3.', 'Ajouter un négatif, c\'est descendre : 2 + (−6) = −4.', 'Soustraire un négatif, c\'est monter : 4 − (−6) = 4 + 6 = 10.', 'Multiplier : deux signes différents donnent un négatif, −3 × 4 = −12. Deux signes pareils donnent un positif, −3 × (−4) = 12.'],
                ask: 'Combien vaut 2 − (−5) ?',
                options: [['7', 'Oui : enlever −5, c\'est ajouter 5.'], ['−3', "Cela, c'est 2 − 5. Ici, on enlève un nombre négatif."], ['−7', "On part de 2 et on monte de 5 : on reste au-dessus de 0."]]
            }
        ],
        news: {
            '1.4': 'Nouveau : des fractions. {3/2} = 1 + {1/2} = 1,5.',
            '2.2': "Nouveau : deux nombres pour une position. D'abord l'horizontale, ensuite la verticale.",
            '3.1': 'Nouveau : des soustractions. Enlever un nombre négatif, c\'est monter.',
            '3.5': 'Nouveau : des multiplications. Deux signes différents donnent un résultat négatif.',
            '3.9': 'Attention : la multiplication se calcule en premier.'
        }
    },
    en: {
        levels: [
            {
                goal: 'Place a number on a number line.',
                problem: 'Find <b>63</b> on a line from 0 to 100',
                steps: ['Look at the written numbers, then count the marks. Here there are 10 marks from 0 to 100: each is worth 10.', '63 is between 60 (6th mark) and 70 (7th mark).', '63 is closer to 60: go just above it. The ▲ ▼ arrows let you fine-tune.'],
                ask: 'A line goes from 0 to 500 and each mark is worth 50. What is the 3rd mark?',
                options: [['150', 'Yes: 3 × 50 = 150.'], ['3', 'There are 3 marks, but each is worth 50.'], ['300', 'Each mark is worth 50, not 100.']]
            },
            {
                goal: 'Place decimals and fractions.',
                problem: 'Find <b>3.7</b>',
                steps: ['3.7 is bigger than 3 and smaller than 4.', 'Imagine the space between 3 and 4 cut into 10 equal parts. Go up 7 parts.', 'With a fraction, take out the wholes: {5/4} = 1 + {1/4}, a little above 1. It is also 1.25.'],
                ask: 'Where is 0.45?',
                options: [['Between 0.4 and 0.5', 'Yes, exactly in the middle.'], ['Between 4 and 5', '0.45 is smaller than 1.'], ['Between 0.5 and 0.6', '0.45 is smaller than 0.5, because 0.5 = 0.50.']]
            },
            {
                goal: 'Use negative numbers and read coordinates.',
                problem: 'Find <b>−7</b>, then the point <b>(2 ; −3)</b>',
                steps: ['0 is the surface. −7 is 7 below the surface.', '−7 is lower than −3, so it is smaller.', 'For (2 ; −3), start at 0. The first number is read across: go to 2, to the right.', 'The second is read up or down: go down 3.'],
                ask: 'How do you get to (−4 ; 3) from 0?',
                options: [['4 left, 3 up', 'Yes: negative means left, then go up.'], ['3 right, 4 down', 'You swapped the two numbers. Start by going across.'], ['4 right, 3 up', 'Look at the sign: −4 is to the left of 0.']]
            },
            {
                goal: 'Calculate with negative numbers.',
                problem: '<b>−5 + 8</b>, then <b>4 − (−6)</b>',
                steps: ['−5 + 8: start at −5 and go up 8. You pass 0 and reach 3.', 'Adding a negative means going down: 2 + (−6) = −4.', 'Subtracting a negative means going up: 4 − (−6) = 4 + 6 = 10.', 'Multiplying: two different signs give a negative, −3 × 4 = −12. Two matching signs give a positive, −3 × (−4) = 12.'],
                ask: 'What is 2 − (−5)?',
                options: [['7', 'Yes: taking away −5 is the same as adding 5.'], ['−3', 'That is 2 − 5. Here we take away a negative number.'], ['−7', 'Start at 2 and go up 5: you stay above 0.']]
            }
        ],
        news: {
            '1.4': 'New: fractions. {3/2} = 1 + {1/2} = 1.5.',
            '2.2': 'New: two numbers for one position. Across first, then up or down.',
            '3.1': 'New: subtractions. Taking away a negative number means going up.',
            '3.5': 'New: multiplications. Two different signs give a negative result.',
            '3.9': 'Careful: do the multiplication first.'
        }
    },
    es: {
        levels: [
            {
                goal: 'Colocar un número en una recta graduada.',
                problem: 'Encontrar <b>63</b> en una recta de 0 a 100',
                steps: ['Mira los números escritos y cuenta las marcas. Aquí hay 10 marcas de 0 a 100: cada una vale 10.', '63 está entre 60 (6.ª marca) y 70 (7.ª marca).', '63 está más cerca de 60: colócate justo encima. Las flechas ▲ ▼ permiten ajustar.'],
                ask: 'Una recta va de 0 a 500 y cada marca vale 50. ¿Cuánto vale la 3.ª marca?',
                options: [['150', 'Sí: 3 × 50 = 150.'], ['3', 'Hay 3 marcas, pero cada una vale 50.'], ['300', 'Cada marca vale 50, no 100.']]
            },
            {
                goal: 'Colocar decimales y fracciones.',
                problem: 'Encontrar <b>3,7</b>',
                steps: ['3,7 es mayor que 3 y menor que 4.', 'Imagina el espacio entre 3 y 4 cortado en 10 partes iguales. Hay que subir 7 partes.', 'Con una fracción, saca los enteros: {5/4} = 1 + {1/4}, un poco por encima de 1. También es 1,25.'],
                ask: '¿Dónde está 0,45?',
                options: [['Entre 0,4 y 0,5', 'Sí, justo en el medio.'], ['Entre 4 y 5', '0,45 es menor que 1.'], ['Entre 0,5 y 0,6', '0,45 es menor que 0,5, porque 0,5 = 0,50.']]
            },
            {
                goal: 'Usar números negativos y leer coordenadas.',
                problem: 'Encontrar <b>−7</b> y luego el punto <b>(2 ; −3)</b>',
                steps: ['0 es la superficie. −7 está 7 por debajo.', '−7 está más abajo que −3, así que es menor.', 'Para (2 ; −3), sal de 0. El primer número se lee en horizontal: ve a 2, hacia la derecha.', 'El segundo se lee en vertical: baja 3.'],
                ask: '¿Cómo se llega a (−4 ; 3) desde 0?',
                options: [['4 a la izquierda, 3 arriba', 'Sí: negativo quiere decir izquierda, y luego se sube.'], ['3 a la derecha, 4 abajo', 'Has cambiado el orden. Se empieza por la horizontal.'], ['4 a la derecha, 3 arriba', 'Mira el signo: −4 está a la izquierda de 0.']]
            },
            {
                goal: 'Calcular con números negativos.',
                problem: '<b>−5 + 8</b> y luego <b>4 − (−6)</b>',
                steps: ['−5 + 8: sal de −5 y sube 8. Pasas por 0 y llegas a 3.', 'Sumar un negativo es bajar: 2 + (−6) = −4.', 'Restar un negativo es subir: 4 − (−6) = 4 + 6 = 10.', 'Multiplicar: dos signos distintos dan negativo, −3 × 4 = −12. Dos signos iguales dan positivo, −3 × (−4) = 12.'],
                ask: '¿Cuánto es 2 − (−5)?',
                options: [['7', 'Sí: quitar −5 es sumar 5.'], ['−3', 'Eso es 2 − 5. Aquí quitamos un número negativo.'], ['−7', 'Sales de 2 y subes 5: te quedas por encima de 0.']]
            }
        ],
        news: {
            '1.4': 'Nuevo: fracciones. {3/2} = 1 + {1/2} = 1,5.',
            '2.2': 'Nuevo: dos números para una posición. Primero la horizontal, luego la vertical.',
            '3.1': 'Nuevo: restas. Quitar un número negativo es subir.',
            '3.5': 'Nuevo: multiplicaciones. Dos signos distintos dan un resultado negativo.',
            '3.9': 'Atención: la multiplicación se calcula primero.'
        }
    }
};
