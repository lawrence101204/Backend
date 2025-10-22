const getData = async () => {
    const responsePhil= fetch("https://restcountries.com/v3.1/name/philippines");
    const responseThai = fetch("https://restcountries.com/v3.1/name/thailand");
    const responsekorea = fetch("https://restcountries.com/v3.1/name/korea");
    const responseJapan = fetch("https://restcountries.com/v3.1/name/japan");

    const dataPhil = await responsePhil;
    const dataThai = await responseThai;
    const dataKorea = await responsekorea;
    const dataJapan = await responseJapan;

    return [
      await dataPhil.json(),
      await dataThai.json(),
      await dataKorea.json(),
      await dataJapan.json()
    ];
}
getData().then((data) => {
   console.log(data[0]);
   console.log(data[1]);
   console.log(data[2]);
   console.log(data[3]);
})