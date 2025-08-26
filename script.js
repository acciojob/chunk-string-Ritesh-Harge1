function chunkString(str, length) {
  // Handle null or invalid inputs
  if (!str || length <= 0) return [];

  let chunks = [];
  for (let i = 0; i < str.length; i += length) {
    chunks.push(str.substring(i, i + length));
  }
  return chunks;
}

// ✅ Examples
console.log(chunkString("Hello, world!", 5)); // ["Hello", ", wor", "ld!"]
console.log(chunkString("12345", 2));         // ["12", "34", "5"]
console.log(chunkString("abc", 5));           // ["abc"]
console.log(chunkString("", 3));              // []
console.log(chunkString(null, 3));            // []

