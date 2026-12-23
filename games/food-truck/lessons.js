// Leçon de chaque niveau : objectif, exemple résolu pas à pas, puis une question dont la première réponse est la bonne.
const LESSONS = {
    fr: {
        levels: [
            {
                goal: 'Adapter une recette au nombre de clients.',
                problem: 'Recette pour 10 crêpes : 4 œufs. On attend <b>30 clients</b>.',
                steps: ['Chaque client achète 1 crêpe : il faut donc 30 crêpes.', '30, c\'est 3 fois 10. Il faut faire 3 fois la recette.', '3 × 4 = 12 œufs. Fais pareil pour chaque ingrédient.'],
                ask: 'Pour 4 burgers, il faut 2 tomates. Combien en faut-il pour 12 burgers ?',
                options: [['6', 'Oui : 12 = 3 × 4, donc 3 × 2 = 6 tomates.'], ['10', 'Tu as ajouté 8. Il faut multiplier : 12, c\'est 3 fois 4.'], ['24', '2 tomates suffisent pour 4 burgers, pas pour un seul.']]
            },
            {
                goal: 'Acheter par paquets et comparer les bénéfices.',
                problem: 'Il faut <b>14 œufs</b>, vendus par boîtes de 6',
                steps: ['2 boîtes font 12 œufs : il en manque. 3 boîtes font 18 œufs : cela suffit. On arrondit au-dessus.', 'Quel prix choisir ? À 3 €, 20 clients : 20 × 3 = 60 €. Avec 20 € de courses, le bénéfice est de 40 €.', 'À 2,50 €, 26 clients : 26 × 2,50 = 65 €. Mais il faut 30 € de courses : le bénéfice est de 35 €.', 'Ici, vendre à 3 € est plus rentable, même avec moins de clients. Compare toujours les bénéfices.'],
                ask: 'Il faut 700 g de farine, en sacs de 500 g. Combien de sacs ?',
                options: [['2', 'Oui : 1 000 g, donc il y en a assez.'], ['1', '500 g ne suffisent pas : il manque 200 g.'], ['3', '1 500 g, c\'est trop. Avec 2 sacs tu as déjà 1 000 g.']]
            },
            {
                goal: 'Calculer avec des pourcentages.',
                problem: 'Prévision : <b>40 clients</b>, et la pluie en fait partir 25 %',
                steps: ['25 %, c\'est un quart. Le quart de 40 est 10.', '40 − 10 = 30 clients. Fais tes courses pour 30.', 'Pour une promotion de −20 % dès 3 paquets à 5 € : 3 × 5 = 15 €. 10 % de 15 font 1,50, donc 20 % font 3 €.', 'Tu paies 15 − 3 = 12 €. Parfois, un paquet de plus coûte donc moins cher !'],
                ask: '60 clients sont prévus, et le soleil en amène 10 % de plus. Combien en attends-tu ?',
                options: [['66', 'Oui : 10 % de 60 font 6, et 60 + 6 = 66.'], ['70', 'Tu as ajouté 10. Mais 10 % de 60, cela fait 6.'], ['54', "Tu as enlevé 10 %. Ici, il y a plus de monde."]]
            },
            {
                goal: 'Utiliser une moyenne et enchaîner deux pourcentages.',
                problem: 'Ventes : <b>12, 18, 15</b>. On attend la moyenne.',
                steps: ['Additionne : 12 + 18 + 15 = 45.', 'Partage par le nombre de jours : 45 ÷ 3 = 15 clients.', 'Deux changements à la suite se calculent dans l\'ordre. 20 clients + 50 % donnent 30. Puis −50 % se calcule sur 30 : il en reste 15.', 'On ne revient pas à 20, car les deux pourcentages ne portent pas sur le même nombre.'],
                ask: '40 clients, puis +25 %, puis −20 %. Combien à la fin ?',
                options: [['40', 'Oui : 40 + 10 = 50, puis 50 − 10 = 40.'], ['42', 'Tu as calculé +5 %. On ne peut pas soustraire les pourcentages.'], ['50', "C'est après la hausse. Il faut encore enlever 20 % de 50."]]
            }
        ],
        news: {
            '0.5': 'Nouveau : des moitiés de recette. Pour la moitié des clients, prends la moitié de chaque ingrédient.',
            '1.2': 'Nouveau : tu choisis le prix. Calcule le bénéfice pour chacun.',
            '1.8': 'Nouveau : les clients se lisent sur un graphique.',
            '2.1': "Nouveau : une promotion. Regarde à partir de combien de paquets elle s'applique.",
            '3.1': 'Nouveau : deux changements à la suite. Le second se calcule sur le résultat du premier.'
        }
    },
    en: {
        levels: [
            {
                goal: 'Scale a recipe to the number of customers.',
                problem: 'Recipe for 10 pancakes: 4 eggs. We expect <b>30 customers</b>.',
                steps: ['Each customer buys 1 pancake, so you need 30 pancakes.', '30 is 3 times 10. You need 3 times the recipe.', '3 × 4 = 12 eggs. Do the same for each ingredient.'],
                ask: '4 burgers need 2 tomatoes. How many for 12 burgers?',
                options: [['6', 'Yes: 12 = 3 × 4, so 3 × 2 = 6 tomatoes.'], ['10', 'You added 8. You need to multiply: 12 is 3 times 4.'], ['24', '2 tomatoes are enough for 4 burgers, not just one.']]
            },
            {
                goal: 'Buy in packs and compare profits.',
                problem: 'You need <b>14 eggs</b>, sold in boxes of 6',
                steps: ['2 boxes make 12 eggs: not enough. 3 boxes make 18 eggs: that works. Always round up.', 'Which price? At €3, 20 customers: 20 × 3 = €60. With €20 of shopping, the profit is €40.', 'At €2.50, 26 customers: 26 × 2.50 = €65. But the shopping costs €30: the profit is €35.', 'Here, selling at €3 earns more, even with fewer customers. Always compare profits.'],
                ask: 'You need 700 g of flour, in 500 g bags. How many bags?',
                options: [['2', 'Yes: 1,000 g, so there is enough.'], ['1', '500 g is not enough: 200 g are missing.'], ['3', '1,500 g is too much. With 2 bags you already have 1,000 g.']]
            },
            {
                goal: 'Calculate with percentages.',
                problem: 'Forecast: <b>40 customers</b>, and rain drives 25% away',
                steps: ['25% is a quarter. A quarter of 40 is 10.', '40 − 10 = 30 customers. Do your shopping for 30.', 'For a −20% deal from 3 packs at €5: 3 × 5 = €15. 10% of 15 is 1.50, so 20% is €3.', 'You pay 15 − 3 = €12. So one more pack can sometimes cost less!'],
                ask: '60 customers are forecast, and sunshine brings 10% more. How many do you expect?',
                options: [['66', 'Yes: 10% of 60 is 6, and 60 + 6 = 66.'], ['70', 'You added 10. But 10% of 60 is 6.'], ['54', 'You took 10% away. Here, more people come.']]
            },
            {
                goal: 'Use an average and apply two percentages in a row.',
                problem: 'Sales: <b>12, 18, 15</b>. Expect the average.',
                steps: ['Add them up: 12 + 18 + 15 = 45.', 'Divide by the number of days: 45 ÷ 3 = 15 customers.', 'Two changes in a row are worked out in order. 20 customers + 50% makes 30. Then −50% applies to 30: 15 are left.', 'We do not get back to 20, because the two percentages are not taken of the same number.'],
                ask: '40 customers, then +25%, then −20%. How many in the end?',
                options: [['40', 'Yes: 40 + 10 = 50, then 50 − 10 = 40.'], ['42', 'You worked out +5%. You cannot subtract the percentages.'], ['50', 'That is after the increase. You still need to take 20% off 50.']]
            }
        ],
        news: {
            '0.5': 'New: half recipes. For half the customers, use half of each ingredient.',
            '1.2': 'New: you choose the price. Work out the profit for each one.',
            '1.8': 'New: read the number of customers on a chart.',
            '2.1': 'New: a deal. Check how many packs you need to get it.',
            '3.1': 'New: two changes in a row. The second applies to the result of the first.'
        }
    },
    es: {
        levels: [
            {
                goal: 'Adaptar una receta al número de clientes.',
                problem: 'Receta para 10 crepes: 4 huevos. Esperamos <b>30 clientes</b>.',
                steps: ['Cada cliente compra 1 crepe: hacen falta 30 crepes.', '30 es 3 veces 10. Hay que hacer 3 veces la receta.', '3 × 4 = 12 huevos. Haz lo mismo con cada ingrediente.'],
                ask: 'Para 4 hamburguesas hacen falta 2 tomates. ¿Cuántos para 12 hamburguesas?',
                options: [['6', 'Sí: 12 = 3 × 4, así que 3 × 2 = 6 tomates.'], ['10', 'Has sumado 8. Hay que multiplicar: 12 es 3 veces 4.'], ['24', '2 tomates bastan para 4 hamburguesas, no para una sola.']]
            },
            {
                goal: 'Comprar por paquetes y comparar los beneficios.',
                problem: 'Hacen falta <b>14 huevos</b>, en cajas de 6',
                steps: ['2 cajas son 12 huevos: faltan. 3 cajas son 18 huevos: basta. Se redondea hacia arriba.', '¿Qué precio elegir? A 3 €, 20 clientes: 20 × 3 = 60 €. Con 20 € de compra, el beneficio es de 40 €.', 'A 2,50 €, 26 clientes: 26 × 2,50 = 65 €. Pero la compra cuesta 30 €: el beneficio es de 35 €.', 'Aquí conviene vender a 3 €, aunque haya menos clientes. Compara siempre los beneficios.'],
                ask: 'Hacen falta 700 g de harina, en bolsas de 500 g. ¿Cuántas bolsas?',
                options: [['2', 'Sí: 1000 g, así que hay suficiente.'], ['1', '500 g no bastan: faltan 200 g.'], ['3', '1500 g es demasiado. Con 2 bolsas ya tienes 1000 g.']]
            },
            {
                goal: 'Calcular con porcentajes.',
                problem: 'Previsión: <b>40 clientes</b>, y la lluvia echa a un 25 %',
                steps: ['25 % es un cuarto. Un cuarto de 40 es 10.', '40 − 10 = 30 clientes. Haz la compra para 30.', 'Para una oferta de −20 % desde 3 paquetes de 5 €: 3 × 5 = 15 €. El 10 % de 15 es 1,50, así que el 20 % son 3 €.', 'Pagas 15 − 3 = 12 €. ¡A veces un paquete más cuesta menos!'],
                ask: 'Se prevén 60 clientes, y el sol atrae a un 10 % más. ¿Cuántos esperas?',
                options: [['66', 'Sí: el 10 % de 60 es 6, y 60 + 6 = 66.'], ['70', 'Has sumado 10. Pero el 10 % de 60 es 6.'], ['54', 'Has quitado un 10 %. Aquí viene más gente.']]
            },
            {
                goal: 'Usar una media y aplicar dos porcentajes seguidos.',
                problem: 'Ventas: <b>12, 18, 15</b>. Se espera la media.',
                steps: ['Suma: 12 + 18 + 15 = 45.', 'Divide entre el número de días: 45 ÷ 3 = 15 clientes.', 'Dos cambios seguidos se calculan en orden. 20 clientes + 50 % son 30. Luego −50 % se calcula sobre 30: quedan 15.', 'No volvemos a 20, porque los dos porcentajes no se aplican al mismo número.'],
                ask: '40 clientes, luego +25 % y luego −20 %. ¿Cuántos al final?',
                options: [['40', 'Sí: 40 + 10 = 50, y 50 − 10 = 40.'], ['42', 'Has calculado +5 %. No se pueden restar los porcentajes.'], ['50', 'Eso es después de la subida. Falta quitar el 20 % de 50.']]
            }
        ],
        news: {
            '0.5': 'Nuevo: medias recetas. Para la mitad de clientes, usa la mitad de cada ingrediente.',
            '1.2': 'Nuevo: tú eliges el precio. Calcula el beneficio con cada uno.',
            '1.8': 'Nuevo: los clientes se leen en un gráfico.',
            '2.1': 'Nuevo: una oferta. Mira desde cuántos paquetes se aplica.',
            '3.1': 'Nuevo: dos cambios seguidos. El segundo se calcula sobre el resultado del primero.'
        }
    }
};
