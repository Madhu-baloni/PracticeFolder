function clicked() {
  document.body.addEventListener("click", function () {
    console.log(this);
  });
}
