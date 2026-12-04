// task 1
const we = {
  are: {
    the: {
      best: "Koda",
    },
  },
};
console.log(we.are.the.best);

// task 2
const hello = {
  world: "Hello World",
};
console.log(hello.world);

// task 3
const obj = {
  str: [
    null,
    null,
    null,
    [
      null,
      [
        null,
        null,
        {
          man: [
            {
              tech: {
                academy: "Tech Academy",
              },
            },
          ],
        },
      ],
    ],
  ],
};
console.log(obj.str[3][1][2].man[0].tech.academy);

// task 4
const my = [
  {
    favourite: [
      null,
      null,
      null,
      {
        fruit: {
          is: "Apple",
        },
      },
    ],
  },
];
console.log(my[0].favourite[3].fruit.is);

// task 5
const num = {
  first: [10, 20, 30],
  second: [4, 8, 12],
};
console.log(num.first[1] + num.second[2]);

// task 6
const celsius = 100;
const fahrenheit = (celsius * 9) / 5 + 32;
const kelvin = celsius + 273.15;
const reaumur = (celsius * 4) / 5;
console.log(celsius + " C = " + fahrenheit + " F");
console.log(celsius + " C = " + kelvin + " K");
console.log(celsius + " C = " + reaumur + " R");
