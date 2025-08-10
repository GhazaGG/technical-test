function longestWord(word) {
    const words = word.split(' ');
    let longest = '';
    for (const word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }
    return `${longest}: ${longest.length} Character`
}

const sentance = "Saya sangat senang mengerjakan soal algoritma";
const result = longestWord(sentance);
console.log(result);
