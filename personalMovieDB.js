const personalMovieDB = {
  count: 0,
  movies: {},
  actors: {},
  genres: [],
  privat: false,
};
function showMyDB(hidden) {
  if (!hidden) {
    console.log(personalMovieDB);
  }
}
showMyDB(personalMovieDB.privat);
  function writeYourGenres() {
  for (let i = 1; i <= 3; i++) {
    const answer = prompt(`Ваш любимый жанр под номером ${i}`);
    personalMovieDB.genres[i - 1] = answer;
  }
}
writeYourGenres();
console.log(personalMovieDB.genres);
