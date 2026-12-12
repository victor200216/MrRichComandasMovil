/* Menú copiado de database/mr_rich.sql del proyecto Mr. Rich (solo lectura; la app no se conecta al servidor). */
const MENU = {
 "categorias": [
  {
   "id": 1,
   "nombre": "Salchipapas"
  },
  {
   "id": 2,
   "nombre": "Burguers"
  },
  {
   "id": 3,
   "nombre": "Mr. Perros"
  },
  {
   "id": 4,
   "nombre": "Chuzos"
  },
  {
   "id": 5,
   "nombre": "Asados"
  },
  {
   "id": 6,
   "nombre": "Bebidas"
  },
  {
   "id": 7,
   "nombre": "Adicionales"
  }
 ],
 "productos": [
  {
   "id": 1,
   "cat": 1,
   "nombre": "Salchidesgranado Personal",
   "desc": "Papas a la francesa, lomo de cerdo, pechuga, salchicha americana, maíz, queso fundido, huevo de codorniz, papa ripio y salsas de la casa",
   "precio": 24000
  },
  {
   "id": 2,
   "cat": 1,
   "nombre": "Salchidesgranado 2 Personas",
   "desc": "Papas a la francesa, lomo de cerdo, pechuga, salchicha americana, maíz, queso fundido, huevo de codorniz, papa ripio y salsas de la casa",
   "precio": 42000
  },
  {
   "id": 3,
   "cat": 1,
   "nombre": "Salchiexplosión Personal",
   "desc": "Papas a la francesa, cuadritos de maduro, chorizo asado, salchicha, queso rallado, carne molida en salsa pomodoro con maíz, tocineta, salsa picosa, salsa alioli y tártara",
   "precio": 24000
  },
  {
   "id": 4,
   "cat": 1,
   "nombre": "Salchiexplosión 2 Personas",
   "desc": "Papas a la francesa, cuadritos de maduro, chorizo asado, salchicha, queso rallado, carne molida en salsa pomodoro con maíz, tocineta, salsa picosa, salsa alioli y tártara",
   "precio": 42000
  },
  {
   "id": 5,
   "cat": 1,
   "nombre": "Salchisencilla",
   "desc": "Papas a la francesa, salchicha, queso rallado, papa ripio y salsas de la casa",
   "precio": 15000
  },
  {
   "id": 6,
   "cat": 1,
   "nombre": "Salchimini",
   "desc": "Papas a la francesa, salchicha ranchera, queso rallado, cebolla, huevo de codorniz, papa ripio y salsas de la casa",
   "precio": 9000
  },
  {
   "id": 7,
   "cat": 1,
   "nombre": "Choripollo",
   "desc": "Papas a la francesa, chorizo asado, pollo, lechuga, queso rallado, cebolla, papa ripio, huevo de codorniz y salsas de la casa",
   "precio": 22000
  },
  {
   "id": 8,
   "cat": 1,
   "nombre": "Salchiranch",
   "desc": "Papas a la francesa, salchicha ranchera, queso rallado, lechuga, cebolla, maíz, huevo de codorniz, tocineta, papa ripio y salsas",
   "precio": 20000
  },
  {
   "id": 9,
   "cat": 1,
   "nombre": "Picada Mr.Rich Personal",
   "desc": "Papas a la francesa, plátanos a la francesa, lomo de cerdo, carne de res, pechuga, salchicha, huevo de codorniz, lechuga, cebolla, queso rallado, papa ripio y salsas de la casa",
   "precio": 25000
  },
  {
   "id": 10,
   "cat": 1,
   "nombre": "Picada Mr.Rich 2 Personas",
   "desc": "Papas a la francesa, plátanos a la francesa, lomo de cerdo, carne de res, pechuga, salchicha, huevo de codorniz, lechuga, cebolla, queso rallado, papa ripio y salsas de la casa",
   "precio": 37000
  },
  {
   "id": 11,
   "cat": 1,
   "nombre": "Picada Mr.Rich 4 Personas",
   "desc": "Papas a la francesa, plátanos a la francesa, lomo de cerdo, carne de res, pechuga, salchicha, huevo de codorniz, lechuga, cebolla, queso rallado, papa ripio y salsas de la casa",
   "precio": 50000
  },
  {
   "id": 12,
   "cat": 1,
   "nombre": "Picada Mr.Rich 5 Personas",
   "desc": "Papas a la francesa, plátanos a la francesa, lomo de cerdo, carne de res, pechuga, salchicha, huevo de codorniz, lechuga, cebolla, queso rallado, papa ripio y salsas de la casa",
   "precio": 65000
  },
  {
   "id": 13,
   "cat": 1,
   "nombre": "Picada Mr. Crunchy Personal",
   "desc": "Papas a la francesa, cuadritos de maduro, lomo de cerdo, pechuga apanada, salchicha, tocineta, lechuga, queso rallado, maíz, papa ripio y salsas de la casa",
   "precio": 27000
  },
  {
   "id": 14,
   "cat": 2,
   "nombre": "Mr. Sencilla",
   "desc": "Pan Brioche, 130gr de carne de res, queso mozzarella, jamón, cebolla grillé, tomate y lechuga crespa",
   "precio": 15000
  },
  {
   "id": 15,
   "cat": 2,
   "nombre": "Mr. Sencilla con papas a la francesa",
   "desc": "Pan Brioche, 130gr de carne de res, queso mozzarella, jamón, cebolla grillé, tomate, lechuga crespa y papas a la francesa",
   "precio": 18000
  },
  {
   "id": 16,
   "cat": 2,
   "nombre": "Mr. Ranchera",
   "desc": "Pan Brioche, 130gr de carne de res, queso mozzarella, jamón, tocineta, tomate, pepino caramelizado, cebolla grillé, huevo de codorniz acompañado de papas francesa",
   "precio": 20000
  },
  {
   "id": 17,
   "cat": 2,
   "nombre": "Mr. Crunchy",
   "desc": "Pan Brioche, 130gr de pechuga apanada, queso mozzarella, tocineta, aro de cebolla apanado, pepino caramelizado, tomate y lechuga crespa. Acompañado de papas francesa",
   "precio": 22000
  },
  {
   "id": 18,
   "cat": 2,
   "nombre": "Mr. Dorich",
   "desc": "Pan Brioche, 130gr de carne de res, lonja de pechuga apanada, pepino caramelizado, quesillo, tocineta, cebolla, tomate y lechuga. Acompañado de papas francesa y Doritos",
   "precio": 25000
  },
  {
   "id": 19,
   "cat": 2,
   "nombre": "Mr. Campesina",
   "desc": "Pan Brioche, 130gr de carne de res, pollo esmechado a la miel mostaza, tocineta, queso mozzarella, aro de cebolla apanado, tomate, lechuga, pincho de chorizo maicero de codorniz, acompañado de papas francesa",
   "precio": 25000
  },
  {
   "id": 20,
   "cat": 2,
   "nombre": "Mr. Bomba",
   "desc": "Pan Brioche, carne de hamburguesa, pollo esmechado a la miel mostaza, tocineta, queso mozzarella, aro de cebolla apanado, tomate, lechuga, pincho de chorizo maicero. Acompañado de papas francesa",
   "precio": 24000
  },
  {
   "id": 21,
   "cat": 2,
   "nombre": "Mr. Doble",
   "desc": "Pan Brioche, 2 carnes de res de 130gr, doble queso mozzarella, jamón, tocineta, pepino caramelizado, cebolla grillé. Acompañado de papas francesa",
   "precio": 26000
  },
  {
   "id": 22,
   "cat": 2,
   "nombre": "Mr. Mixta",
   "desc": "Pan Brioche, 130gr de carne de res, lonja de pechuga asada, doble queso mozzarella, jamón, tocineta, lechuga, tomate, cebolla grillé. Acompañado de papas francesa",
   "precio": 26000
  },
  {
   "id": 23,
   "cat": 3,
   "nombre": "Mr. Perro Sencillo",
   "desc": "Pan Perro, salchicha americana, cebolla, lechuga, queso rallado, papa ripio y salsas de la casa",
   "precio": 8000
  },
  {
   "id": 24,
   "cat": 3,
   "nombre": "Mr. Perropollo",
   "desc": "Pan Perro, salchicha americana, cebolla, lechuga, queso rallado, papa ripio, pollo en salsa ranch, maíz y tocineta",
   "precio": 14000
  },
  {
   "id": 25,
   "cat": 3,
   "nombre": "Mr. Perrocarne",
   "desc": "Pan Perro, salchicha americana, cebolla, lechuga, queso rallado, papa ripio, carne de hamburguesa en salsa de la casa, maíz y tocineta",
   "precio": 16000
  },
  {
   "id": 26,
   "cat": 3,
   "nombre": "Mr. Perro Americano",
   "desc": "Pan Perro, salchicha americana, cebolla grillé, maíz dulce, pan ripio, queso fundido y salsas de la casa",
   "precio": 14000
  },
  {
   "id": 27,
   "cat": 4,
   "nombre": "Chuzo Desgranado Personal",
   "desc": "Pan Brioche, 130gr de carne de cerdo, pechuga asada, choripollo, maíz tierno, lechuga, queso costeño, papa ripio y salsa de la casa",
   "precio": 20000
  },
  {
   "id": 28,
   "cat": 5,
   "nombre": "Cerdo con arepa",
   "desc": "Carne de cerdo asada acompañada de arepa",
   "precio": 20000
  },
  {
   "id": 29,
   "cat": 5,
   "nombre": "Cerdo con papas a la francesa",
   "desc": "Carne de cerdo asada acompañada de papas a la francesa",
   "precio": 23000
  },
  {
   "id": 30,
   "cat": 5,
   "nombre": "Pechuga con arepa",
   "desc": "Pechuga de pollo asada acompañada de arepa",
   "precio": 20000
  },
  {
   "id": 31,
   "cat": 5,
   "nombre": "Pechuga papas a la francesa",
   "desc": "Pechuga de pollo asada acompañada de papas a la francesa",
   "precio": 23000
  },
  {
   "id": 32,
   "cat": 6,
   "nombre": "Gaseosa Pet 400ml",
   "desc": "Gaseosa personal 400ml",
   "precio": 4000
  },
  {
   "id": 33,
   "cat": 6,
   "nombre": "Jugo Hit 500ml",
   "desc": "Jugo Hit 500ml",
   "precio": 4000
  },
  {
   "id": 34,
   "cat": 6,
   "nombre": "Agua 600ml",
   "desc": "Botella de agua 600ml",
   "precio": 3000
  },
  {
   "id": 35,
   "cat": 6,
   "nombre": "Ginger",
   "desc": "Lata / Botella de Ginger",
   "precio": 4000
  },
  {
   "id": 36,
   "cat": 6,
   "nombre": "Soda",
   "desc": "Botella de Soda",
   "precio": 3000
  },
  {
   "id": 37,
   "cat": 6,
   "nombre": "Hit 1Lt",
   "desc": "Jugo Hit de 1 Litro",
   "precio": 8000
  },
  {
   "id": 38,
   "cat": 6,
   "nombre": "Gaseosa 1.5Lt",
   "desc": "Gaseosa de 1.5 Litros",
   "precio": 9000
  },
  {
   "id": 39,
   "cat": 7,
   "nombre": "Porción de papas a la francesa",
   "desc": "Porción adicional de papas a la francesa",
   "precio": 6000
  },
  {
   "id": 40,
   "cat": 7,
   "nombre": "200gr de pechuga",
   "desc": "Adicional de 200 gramos de pechuga",
   "precio": 10000
  },
  {
   "id": 41,
   "cat": 7,
   "nombre": "200gr de lomo de cerdo",
   "desc": "Adicional de 200 gramos de lomo de cerdo",
   "precio": 10000
  },
  {
   "id": 42,
   "cat": 7,
   "nombre": "Carne de hamburguesa",
   "desc": "Adicional de carne de hamburguesa",
   "precio": 7000
  },
  {
   "id": 43,
   "cat": 7,
   "nombre": "Salchicha americana",
   "desc": "Adicional de salchicha americana",
   "precio": 5000
  },
  {
   "id": 44,
   "cat": 7,
   "nombre": "Tocineta",
   "desc": "Adicional de tocineta",
   "precio": 4000
  },
  {
   "id": 45,
   "cat": 7,
   "nombre": "Chorizo asado",
   "desc": "Adicional de chorizo asado",
   "precio": 4000
  },
  {
   "id": 46,
   "cat": 7,
   "nombre": "Adicional Mixto (Mozzarella + Tocineta)",
   "desc": "Adicional de queso mozzarella y tocineta a tu hamburguesa favorita",
   "precio": 6000
  }
 ]
};
