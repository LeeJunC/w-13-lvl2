// Parsons
//Goal output: `[ 'Pen', 'Bag' ]` — names of in-stock products.

const available = products.filter((product) => product.inStock);  //A
const names = available.map((product) => product.name);           //B
console.log(names);                                               //C
