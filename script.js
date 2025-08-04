// const hi = "https://api.dictionaryapi.dev/words/love/translate/french";

function getdata() {
  return new Promise((resolve, reject) => {
    fetch("https://api.dictionaryapi.dev/words/love/translate/french")
      .then((r) => {
        resolve(r);
      })
      .catch((e) => {
        reject(e);
      });
  });
}

console.log("heyyyyy");

function something() {
  console.log("welcome broo");
}

getdata().then((r) => {
  console.log(r);
});
something();

