function countMatches(INPUT, QUERY){
    const output = [];

    for (const queryItem of QUERY) {
        let count = 0;
        for (const inputItem of INPUT) {
            if (queryItem === inputItem) {
                count++;
            }
        }
        output.push(count);
    }
    return output;
}

const INPUT = ["xc", "dz", "bbb", "dz"];
const QUERY = ["bbb", "ac", "dz"];
const result = countMatches(INPUT, QUERY);
console.log(result);

