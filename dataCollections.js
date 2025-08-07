// R-ALAB 308.4.1: Working with Data Collections

// Part 1

const csvData = `ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26`;

// Part 2

const rows = csvData.split('\n');
const twoDimensionalArray = rows.map(row => row.split(','));
const numColumns = twoDimensionalArray[0].length;
console.log(twoDimensionalArray);
console.log(numColumns);

// Part 3

const headers = twoDimensionalArray[0].map(h => h.toLowerCase());
const objectsArray = twoDimensionalArray.slice(1).map(row => {
  const obj = {};
  for (let i = 0; i < headers.length; i++) {
    obj[headers[i]] = row[i];
  }
  return obj;
});
console.log(objectsArray);

// Part 4

objectsArray.pop();
objectsArray.splice(1, 0, { id: "48", name: "Barry", occupation: "Runner", age: "25" });
objectsArray.push({ id: "7", name: "Bilbo", occupation: "None", age: "111" });
console.log(objectsArray);

let totalAge = 0;
for (let i = 0; i < objectsArray.length; i++) {
  totalAge += Number(objectsArray[i].age);
}
const averageAge = totalAge / objectsArray.length;
console.log(averageAge);

// Part 5

const csvHeaders = Object.keys(objectsArray[0]);
const csvRows = [csvHeaders.join(",")];
for (const obj of objectsArray) {
  const row = csvHeaders.map(key => obj[key]);
  csvRows.push(row.join(","));
}
const finalCsv = csvRows.join("\n");
console.log(finalCsv);