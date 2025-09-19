const result = document.getElementById("result");

const colorChanger = () => {
  const element = document.getElementById("colorSelect");
  const color = element.value;

  if (color) {

    document.body.style.backgroundColor = color;
    sessionStorage.setItem("backgroundColor", color);
  
  }
};

const colorsaved = sessionStorage.getItem("backgroundColor");
if (colorsaved) {
  document.body.style.backgroundColor = colorsaved;
  document.getElementById("colorSelect").value = colorsaved;
}