// Leçon de chaque niveau : objectif, exemple résolu pas à pas, puis une question dont la première réponse est la bonne.
const LESSONS = {
    fr: {
        levels: [
            {
                goal: 'Retrouver une table de multiplication à partir du résultat.',
                problem: 'Monstre <b>42</b>, armes 5 et 7',
                steps: ["5 × 8 = 40 et 5 × 9 = 45. On saute 42, donc l'arme 5 ne marche pas.", "7 × 6 = 42. L'arme 7 marche !", 'Le monstre garde le quotient : 42 ÷ 7 = 6. Il faut maintenant attaquer un 6, et continuer jusqu\'à 1.'],
                ask: 'Quelle arme touche le monstre 24 ?',
                options: [['8', 'Oui, 8 × 3 = 24. Il restera un monstre 3.'], ['5', 'La table de 5 finit par 0 ou 5, pas par 4.'], ['7', '7 × 3 = 21 et 7 × 4 = 28 : on saute 24.']]
            },
            {
                goal: 'Savoir si un grand nombre se divise, sans poser la division.',
                problem: 'Monstre <b>135</b>, armes 2, 3 et 5',
                steps: ['Regarde le dernier chiffre : 5. Le nombre est impair, donc 2 ne marche pas. Il finit par 0 ou 5, donc 5 marche.', 'Additionne les chiffres : 1 + 3 + 5 = 9. Comme 9 est dans la table de 3, 135 aussi. L\'arme 3 marche.', 'Si vraiment aucune arme ne marche, comme pour 77 ici, utilise le bouclier.'],
                ask: 'Quelle arme touche le monstre 123 ?',
                options: [['3', 'Oui : 1 + 2 + 3 = 6, et 6 est dans la table de 3.'], ['2', '123 finit par 3 : il est impair.'], ['5', '123 ne finit ni par 0 ni par 5.']]
            },
            {
                goal: 'Battre chaque monstre avec le moins de coups possible.',
                problem: 'Monstre <b>72</b>, armes 2, 3, 4 et 8',
                steps: ["Avec l'arme 2, il reste 36 : encore beaucoup de travail.", "Avec l'arme 8, il reste 9. C'est bien plus rapide !", 'Puis 9 ÷ 3 = 3 et 3 ÷ 3 = 1. Trois coups en tout : 72 = 8 × 3 × 3.', "Avant d'attaquer, cherche une multiplication courte qui donne le nombre."],
                ask: 'Comment battre 48 en deux coups ?',
                options: [['8 puis 6', 'Oui, car 8 × 6 = 48.'], ['4 puis 6', '4 × 6 = 24 : il reste encore un 2.'], ['2 puis 8', '2 × 8 = 16 : il reste encore un 3.']]
            },
            {
                goal: 'Décomposer un nombre en produit de nombres premiers.',
                problem: 'Monstre <b>84</b>, armes 2, 3 et 7',
                steps: ['Un nombre premier ne se divise que par 1 et par lui-même : 2, 3, 5, 7, 11, 13…', 'Commence par le plus petit : 84 ÷ 2 = 42, puis 42 ÷ 2 = 21.', '21 est impair. On passe à 3 : 21 ÷ 3 = 7. Et 7 est premier.', "Donc 84 = 2 × 2 × 3 × 7. L'ordre des coups ne change rien au nombre de coups."],
                ask: 'Quelle est la décomposition de 90 ?',
                options: [['2 × 3 × 3 × 5', 'Oui, et tous ces nombres sont premiers.'], ['2 × 5 × 9', "Le produit est bon, mais 9 = 3 × 3 n'est pas premier."], ['2 × 3 × 5', 'Ce produit vaut 30. Il manque un 3.']]
            }
        ],
        news: { '3.5': 'Nouvelle arme : 11. Pense à 11, 22, 33, 44, 55…', '3.7': 'Nouvelle arme : 13. Pense à 13, 26, 39, 52, 65…' }
    },
    en: {
        levels: [
            {
                goal: 'Find the times table when you only know the answer.',
                problem: 'Monster <b>42</b>, weapons 5 and 7',
                steps: ['5 × 8 = 40 and 5 × 9 = 45. We jump over 42, so weapon 5 does not work.', '7 × 6 = 42. Weapon 7 works!', 'The monster keeps the quotient: 42 ÷ 7 = 6. Now attack a 6, and keep going down to 1.'],
                ask: 'Which weapon hits monster 24?',
                options: [['8', 'Yes, 8 × 3 = 24. A monster 3 will be left.'], ['5', 'The 5 times table ends in 0 or 5, not in 4.'], ['7', '7 × 3 = 21 and 7 × 4 = 28: we jump over 24.']]
            },
            {
                goal: 'Tell whether a big number can be divided, without doing the division.',
                problem: 'Monster <b>135</b>, weapons 2, 3 and 5',
                steps: ['Look at the last digit: 5. The number is odd, so 2 does not work. It ends in 0 or 5, so 5 works.', 'Add up the digits: 1 + 3 + 5 = 9. As 9 is in the 3 times table, so is 135. Weapon 3 works.', 'If no weapon works at all, as with 77 here, use the shield.'],
                ask: 'Which weapon hits monster 123?',
                options: [['3', 'Yes: 1 + 2 + 3 = 6, and 6 is in the 3 times table.'], ['2', '123 ends in 3: it is odd.'], ['5', '123 does not end in 0 or 5.']]
            },
            {
                goal: 'Beat each monster in as few hits as possible.',
                problem: 'Monster <b>72</b>, weapons 2, 3, 4 and 8',
                steps: ['With weapon 2, 36 is left: still a lot of work.', 'With weapon 8, 9 is left. Much faster!', 'Then 9 ÷ 3 = 3 and 3 ÷ 3 = 1. Three hits in all: 72 = 8 × 3 × 3.', 'Before attacking, look for a short multiplication that makes the number.'],
                ask: 'How can you beat 48 in two hits?',
                options: [['8 then 6', 'Yes, because 8 × 6 = 48.'], ['4 then 6', '4 × 6 = 24: a 2 is still left.'], ['2 then 8', '2 × 8 = 16: a 3 is still left.']]
            },
            {
                goal: 'Break a number down into prime numbers.',
                problem: 'Monster <b>84</b>, weapons 2, 3 and 7',
                steps: ['A prime number can only be divided by 1 and by itself: 2, 3, 5, 7, 11, 13…', 'Start with the smallest: 84 ÷ 2 = 42, then 42 ÷ 2 = 21.', '21 is odd. Move on to 3: 21 ÷ 3 = 7. And 7 is prime.', 'So 84 = 2 × 2 × 3 × 7. The order of the hits does not change how many you need.'],
                ask: 'What is 90 as a product of primes?',
                options: [['2 × 3 × 3 × 5', 'Yes, and all these numbers are prime.'], ['2 × 5 × 9', 'The product is right, but 9 = 3 × 3 is not prime.'], ['2 × 3 × 5', 'This product is 30. A 3 is missing.']]
            }
        ],
        news: { '3.5': 'New weapon: 11. Think of 11, 22, 33, 44, 55…', '3.7': 'New weapon: 13. Think of 13, 26, 39, 52, 65…' }
    },
    es: {
        levels: [
            {
                goal: 'Encontrar la tabla de multiplicar a partir del resultado.',
                problem: 'Monstruo <b>42</b>, armas 5 y 7',
                steps: ['5 × 8 = 40 y 5 × 9 = 45. Nos saltamos el 42, así que el arma 5 no sirve.', '7 × 6 = 42. ¡El arma 7 sirve!', 'El monstruo se queda con el cociente: 42 ÷ 7 = 6. Ahora ataca un 6 y sigue hasta llegar a 1.'],
                ask: '¿Qué arma le da al monstruo 24?',
                options: [['8', 'Sí, 8 × 3 = 24. Quedará un monstruo 3.'], ['5', 'La tabla del 5 acaba en 0 o 5, no en 4.'], ['7', '7 × 3 = 21 y 7 × 4 = 28: nos saltamos el 24.']]
            },
            {
                goal: 'Saber si un número grande se puede dividir sin hacer la división.',
                problem: 'Monstruo <b>135</b>, armas 2, 3 y 5',
                steps: ['Mira la última cifra: 5. El número es impar, así que el 2 no sirve. Acaba en 0 o 5, así que el 5 sirve.', 'Suma las cifras: 1 + 3 + 5 = 9. Como 9 está en la tabla del 3, 135 también. El arma 3 sirve.', 'Si de verdad ningún arma sirve, como con 77 aquí, usa el escudo.'],
                ask: '¿Qué arma le da al monstruo 123?',
                options: [['3', 'Sí: 1 + 2 + 3 = 6, y 6 está en la tabla del 3.'], ['2', '123 acaba en 3: es impar.'], ['5', '123 no acaba ni en 0 ni en 5.']]
            },
            {
                goal: 'Vencer a cada monstruo con los mínimos golpes.',
                problem: 'Monstruo <b>72</b>, armas 2, 3, 4 y 8',
                steps: ['Con el arma 2 queda 36: todavía mucho trabajo.', 'Con el arma 8 queda 9. ¡Mucho más rápido!', 'Luego 9 ÷ 3 = 3 y 3 ÷ 3 = 1. Tres golpes en total: 72 = 8 × 3 × 3.', 'Antes de atacar, busca una multiplicación corta que dé el número.'],
                ask: '¿Cómo vencer a 48 en dos golpes?',
                options: [['8 y luego 6', 'Sí, porque 8 × 6 = 48.'], ['4 y luego 6', '4 × 6 = 24: todavía queda un 2.'], ['2 y luego 8', '2 × 8 = 16: todavía queda un 3.']]
            },
            {
                goal: 'Descomponer un número en factores primos.',
                problem: 'Monstruo <b>84</b>, armas 2, 3 y 7',
                steps: ['Un número primo solo se divide por 1 y por sí mismo: 2, 3, 5, 7, 11, 13…', 'Empieza por el más pequeño: 84 ÷ 2 = 42 y 42 ÷ 2 = 21.', '21 es impar. Pasamos al 3: 21 ÷ 3 = 7. Y 7 es primo.', 'Así que 84 = 2 × 2 × 3 × 7. El orden de los golpes no cambia cuántos necesitas.'],
                ask: '¿Cuál es la descomposición de 90?',
                options: [['2 × 3 × 3 × 5', 'Sí, y todos esos números son primos.'], ['2 × 5 × 9', 'El producto es correcto, pero 9 = 3 × 3 no es primo.'], ['2 × 3 × 5', 'Ese producto da 30. Falta un 3.']]
            }
        ],
        news: { '3.5': 'Arma nueva: 11. Piensa en 11, 22, 33, 44, 55…', '3.7': 'Arma nueva: 13. Piensa en 13, 26, 39, 52, 65…' }
    }
};
