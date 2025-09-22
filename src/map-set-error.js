//const str = 'Donic'
const timo = {
    fname: 'Timo',
    lname: 'Boll',
    age: 38,
    brand: 'Donic'
}
const map = new Map(Object.entries(timo));
console.log(map)

const mapEntries = map.entries()
console.log(mapEntries)
const mapArray = Array.from(mapEntries)
console.log(mapArray)
//console.log(Array.from(str));
console.log(map.get('lname'))
console.log(map.has("lname"));
console.log(map.delete("name"));
//console.log(map.delete("brand"));
console.log(map.set('country', 'German'))
console.log(map.set(timo, "Rate = 12000"));
console.log(map);

for (const element of map) {
    console.log(element)
}