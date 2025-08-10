function diagonalMatrix(matrix) {
    let diagonal1Sum = 0;
    let diagonal2Sum = 0;
    const n = matrix.length;

    for (let i = 0; i < n; i++) {
        diagonal1Sum += matrix[i][i];
        diagonal2Sum += matrix[i][n - 1 - i];
    }

    return diagonal1Sum - diagonal2Sum;
}

const matrix = [
    [1, 2, 0],
    [4, 5, 6],
    [7, 8, 9]
];
const result = diagonalMatrix(matrix);
console.log(result);
