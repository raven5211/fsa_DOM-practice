/*
const h1 = document.querySelector("h1");
h1.innerHTML = "something else";
*/
/////////////////////////////////////////////////////
/*
const h1 = document.querySelector("h1");
let time = 0;
setInterval(() => {
  time++;
  const hours = Math.floor(time / 3600);
  const mins = Math.floor(time / 60);
  const secs = Math.floor(time % 60);
  h1.innerHTML = `${hours}:${mins}:${secs}`;
}, 1000);
*/
/////////////////////////////////////////////////
/*
const data = [1, 2, 3];

function render() {
  const ul = document.querySelector("ul");
  const html = data.map((element) => `<li>${element}</li>`);
  ul.innerHTML = html.join("");
}

function createNumber() {
  return Math.round(Math.random() * 10);
}

const i = setInterval(() => {
  data.push(createNumber());
  render();

  if (data.length >= 10) {
    clearInterval(i);
  }
}, 1000);
*/
/////////////////////////////////////////////////////////////
class Shape {
  constructor(color, size, geometry) {
    this.color = color;
    this.size = size;
    this.geometry = geometry;
  }
}

function randomNum(max) {
  return Math.floor(Math.random() * max);
}

function randomShape() {
  const colors = ["red", "green", "blue", "yellow"];
  const sizes = ["sm", "med", "lg"];
  const geometries = ["sqr", "circ", "dmnd"];

  const newColor = colors[randomNum(colors.length)];
  const newSize = sizes[randomNum(sizes.length)];
  const newGeometry = geometries[randomNum(geometries.length)];
  return new Shape(newColor, newSize, newGeometry);
}

function render(container, shapes) {
  const html = shapes.map((shape) => {
    return `<div class="${shape.size} ${shape.color} ${shape.geometry}"></div>`;
  });
  container.innerHTML = html.join("");
}

const container = document.querySelector(".container");
const shapes = [];

const i = setInterval(() => {
  shapes.push(randomShape());
  render(container, shapes);

  if (shapes.length >= 100) {
    clearInterval(i);
  }
}, 1000);
