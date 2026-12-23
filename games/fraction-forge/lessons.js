// Leçon de chaque niveau : objectif, exemple résolu pas à pas, puis une question dont la première réponse est la bonne.
// {3/4} s'affiche comme une vraie fraction.
const LESSONS = {
    fr: {
        levels: [
            {
                goal: "Assembler des morceaux et voir que deux fractions peuvent valoir la même chose.",
                problem: 'Moule de {3/4}, lingots {1/2} et {1/4}',
                steps: ['Le moule est partagé en quarts. Il faut en remplir 3.', '{1/2} remplit la moitié du moule, soit 2 quarts : {1/2} = {2/4}.', 'Il manque 1 quart : ajoute {1/4}. {2/4} + {1/4} = {3/4}, le moule est plein !', 'La scie ÷2 coupe un lingot en 2 morceaux égaux : {1/2} devient {1/4} et {1/4}.'],
                ask: "On coupe {1/3} avec la scie ÷2. Combien vaut chaque morceau ?",
                options: [['{1/6}', "Oui : 2 morceaux dans chaque tiers, donc 6 dans l'entier."], ['{2/3}', "C'est plus grand que {1/3}. Un morceau coupé est plus petit."], ['{1/5}', 'On multiplie 3 par 2, on ne les additionne pas.']]
            },
            {
                goal: 'Fabriquer des quantités plus grandes que 1.',
                problem: 'Moule de {5/4}, lingots {3/4} et {1/2}',
                steps: ['{4/4}, c\'est 1 lingot entier. Donc {5/4} = 1 + {1/4}.', 'Compte tout en quarts : {1/2} = {2/4}.', '{3/4} + {2/4} = {5/4}. Pas besoin de couper.'],
                ask: "1 + {2/3}, cela fait combien de tiers ?",
                options: [['{5/3}', 'Oui : 1 vaut 3 tiers, et 3 + 2 = 5.'], ['{3/3}', "{3/3} vaut exactement 1. Il faut encore ajouter 2 tiers."], ['{12/3}', '{12/3} vaut 4. Ici, 1 vaut 3 tiers.']]
            },
            {
                goal: 'Calculer sans voir le remplissage, avec des nombres à virgule et des pourcentages.',
                problem: 'Commande de <b>0,7</b>, lingots {1/2} et {1/5}',
                steps: ['0,7, ce sont 7 dixièmes : {7/10}. Et 70 %, c\'est la même quantité.', 'Compte tout en dixièmes : {1/2} = {5/10} et {1/5} = {2/10}.', '{5/10} + {2/10} = {7/10}. La commande est juste.'],
                ask: 'Quelle fraction vaut 75 % ?',
                options: [['{3/4}', 'Oui : 75 sur 100, ou 3 parts sur 4.'], ['{7/5}', '{7/5} est plus grand que 1, alors que 75 % est plus petit que 100 %.'], ['{1/75}', '75 %, cela veut dire 75 sur 100.']]
            },
            {
                goal: 'Trouver un dénominateur commun et comprendre des commandes à calculer.',
                problem: 'Commande de {3/4} − {1/3}',
                steps: ['Cherche un nombre qui est dans la table de 4 et dans celle de 3 : 12.', '{3/4} = {9/12} et {1/3} = {4/12}.', '{9/12} − {4/12} = {5/12}. Il faut donc forger {5/12}.', "Ici, tu n'as aucune coupe de trop : calcule avant de scier."],
                ask: 'Combien valent les {2/3} de {3/4} ?',
                options: [['{1/2}', 'Oui : 2 × 3 = 6 et 3 × 4 = 12, et {6/12} = {1/2}.'], ['{5/7}', "Tu as additionné les nombres. « De » veut dire multiplier."], ['{6/7}', 'Le haut est bon, mais il faut aussi multiplier en bas : 3 × 4.']]
            }
        ],
        news: {
            '0.2': 'Nouveau : les scies. Choisis une scie, puis le lingot à couper.',
            '1.2': 'Nouveau : une commande peut être écrite avec un entier et une fraction, par exemple 2 et {1/4}.',
            '1.7': 'Nouveau : des commandes à virgule. 0,1 = {1/10}.',
            '2.3': 'Nouveau : des pourcentages. 50 % = {1/2} et 10 % = {1/10}.',
            '3.1': 'Nouveau : la commande est une soustraction. Calcule-la d\'abord.',
            '3.4': 'Nouveau : « de » veut dire multiplier. {1/2} de {3/4} = {3/8}.'
        }
    },
    en: {
        levels: [
            {
                goal: 'Put pieces together and see that two fractions can be worth the same.',
                problem: 'Mould of {3/4}, ingots {1/2} and {1/4}',
                steps: ['The mould is split into quarters. You need to fill 3 of them.', '{1/2} fills half of the mould, which is 2 quarters: {1/2} = {2/4}.', 'One quarter is missing: add {1/4}. {2/4} + {1/4} = {3/4}, the mould is full!', 'The ÷2 saw cuts an ingot into 2 equal pieces: {1/2} becomes {1/4} and {1/4}.'],
                ask: 'We cut {1/3} with the ÷2 saw. How big is each piece?',
                options: [['{1/6}', 'Yes: 2 pieces in each third, so 6 in the whole.'], ['{2/3}', 'That is bigger than {1/3}. A cut piece is smaller.'], ['{1/5}', 'Multiply 3 by 2, do not add them.']]
            },
            {
                goal: 'Make amounts bigger than 1.',
                problem: 'Mould of {5/4}, ingots {3/4} and {1/2}',
                steps: ['{4/4} is 1 whole ingot. So {5/4} = 1 + {1/4}.', 'Count everything in quarters: {1/2} = {2/4}.', '{3/4} + {2/4} = {5/4}. No need to cut.'],
                ask: 'How many thirds are there in 1 + {2/3}?',
                options: [['{5/3}', 'Yes: 1 is 3 thirds, and 3 + 2 = 5.'], ['{3/3}', '{3/3} is exactly 1. You still need to add 2 thirds.'], ['{12/3}', '{12/3} is 4. Here, 1 is 3 thirds.']]
            },
            {
                goal: 'Calculate without seeing the mould fill up, with decimals and percentages.',
                problem: 'Order of <b>0.7</b>, ingots {1/2} and {1/5}',
                steps: ['0.7 is 7 tenths: {7/10}. And 70% is the same amount.', 'Count everything in tenths: {1/2} = {5/10} and {1/5} = {2/10}.', '{5/10} + {2/10} = {7/10}. The order is right.'],
                ask: 'Which fraction equals 75%?',
                options: [['{3/4}', 'Yes: 75 out of 100, or 3 parts out of 4.'], ['{7/5}', '{7/5} is bigger than 1, but 75% is smaller than 100%.'], ['{1/75}', '75% means 75 out of 100.']]
            },
            {
                goal: 'Find a common denominator and work out orders.',
                problem: 'Order of {3/4} − {1/3}',
                steps: ['Look for a number in both the 4 and the 3 times tables: 12.', '{3/4} = {9/12} and {1/3} = {4/12}.', '{9/12} − {4/12} = {5/12}. So you need to forge {5/12}.', 'You have no spare cuts here: calculate before you saw.'],
                ask: 'How much is {2/3} of {3/4}?',
                options: [['{1/2}', 'Yes: 2 × 3 = 6 and 3 × 4 = 12, and {6/12} = {1/2}.'], ['{5/7}', 'You added the numbers. "Of" means multiply.'], ['{6/7}', 'The top is right, but you must multiply the bottom too: 3 × 4.']]
            }
        ],
        news: {
            '0.2': 'New: saws. Pick a saw, then the ingot to cut.',
            '1.2': 'New: an order can be a whole number and a fraction, such as 2 and {1/4}.',
            '1.7': 'New: decimal orders. 0.1 = {1/10}.',
            '2.3': 'New: percentages. 50% = {1/2} and 10% = {1/10}.',
            '3.1': 'New: the order is a subtraction. Work it out first.',
            '3.4': 'New: "of" means multiply. {1/2} of {3/4} = {3/8}.'
        }
    },
    es: {
        levels: [
            {
                goal: 'Juntar trozos y ver que dos fracciones pueden valer lo mismo.',
                problem: 'Molde de {3/4}, lingotes {1/2} y {1/4}',
                steps: ['El molde está dividido en cuartos. Hay que llenar 3.', '{1/2} llena la mitad del molde, es decir, 2 cuartos: {1/2} = {2/4}.', 'Falta 1 cuarto: añade {1/4}. {2/4} + {1/4} = {3/4}, ¡el molde está lleno!', 'La sierra ÷2 corta un lingote en 2 trozos iguales: {1/2} se convierte en {1/4} y {1/4}.'],
                ask: 'Cortamos {1/3} con la sierra ÷2. ¿Cuánto vale cada trozo?',
                options: [['{1/6}', 'Sí: 2 trozos en cada tercio, o sea 6 en el entero.'], ['{2/3}', 'Es mayor que {1/3}. Un trozo cortado es más pequeño.'], ['{1/5}', 'Hay que multiplicar 3 por 2, no sumarlos.']]
            },
            {
                goal: 'Fabricar cantidades mayores que 1.',
                problem: 'Molde de {5/4}, lingotes {3/4} y {1/2}',
                steps: ['{4/4} es 1 lingote entero. Así que {5/4} = 1 + {1/4}.', 'Cuenta todo en cuartos: {1/2} = {2/4}.', '{3/4} + {2/4} = {5/4}. No hace falta cortar.'],
                ask: '¿Cuántos tercios son 1 + {2/3}?',
                options: [['{5/3}', 'Sí: 1 son 3 tercios, y 3 + 2 = 5.'], ['{3/3}', '{3/3} vale exactamente 1. Falta sumar 2 tercios.'], ['{12/3}', '{12/3} vale 4. Aquí, 1 son 3 tercios.']]
            },
            {
                goal: 'Calcular sin ver cómo se llena el molde, con decimales y porcentajes.',
                problem: 'Pedido de <b>0,7</b>, lingotes {1/2} y {1/5}',
                steps: ['0,7 son 7 décimos: {7/10}. Y 70 % es la misma cantidad.', 'Cuenta todo en décimos: {1/2} = {5/10} y {1/5} = {2/10}.', '{5/10} + {2/10} = {7/10}. El pedido es correcto.'],
                ask: '¿Qué fracción equivale a 75 %?',
                options: [['{3/4}', 'Sí: 75 de cada 100, o 3 partes de 4.'], ['{7/5}', '{7/5} es mayor que 1, pero 75 % es menor que 100 %.'], ['{1/75}', '75 % quiere decir 75 de cada 100.']]
            },
            {
                goal: 'Encontrar un denominador común y calcular los pedidos.',
                problem: 'Pedido de {3/4} − {1/3}',
                steps: ['Busca un número que esté en la tabla del 4 y en la del 3: 12.', '{3/4} = {9/12} y {1/3} = {4/12}.', '{9/12} − {4/12} = {5/12}. Hay que forjar {5/12}.', 'Aquí no te sobra ningún corte: calcula antes de serrar.'],
                ask: '¿Cuánto son {2/3} de {3/4}?',
                options: [['{1/2}', 'Sí: 2 × 3 = 6 y 3 × 4 = 12, y {6/12} = {1/2}.'], ['{5/7}', 'Has sumado los números. «De» quiere decir multiplicar.'], ['{6/7}', 'Arriba está bien, pero abajo también se multiplica: 3 × 4.']]
            }
        ],
        news: {
            '0.2': 'Nuevo: las sierras. Elige una sierra y luego el lingote que quieres cortar.',
            '1.2': 'Nuevo: un pedido puede tener un entero y una fracción, por ejemplo 2 y {1/4}.',
            '1.7': 'Nuevo: pedidos con decimales. 0,1 = {1/10}.',
            '2.3': 'Nuevo: porcentajes. 50 % = {1/2} y 10 % = {1/10}.',
            '3.1': 'Nuevo: el pedido es una resta. Calcúlala primero.',
            '3.4': 'Nuevo: «de» quiere decir multiplicar. {1/2} de {3/4} = {3/8}.'
        }
    }
};
