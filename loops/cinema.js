for (let row = 1; row <= 4; row++) {
  let seats = "";

  for (let seat = 1; seat <= 5; seat++) {
    seats += `${seat} `;
  }

  console.log(`Ряд ${row}: ${seats}`);
}
