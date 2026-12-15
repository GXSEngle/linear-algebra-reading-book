import { describe, expect, it } from 'vitest';
import {
  addVectors,
  areLinearlyIndependent,
  assertVectorGroup,
  coordinatesInBasis,
  dependenceRelation,
  dot,
  findMaximalIndependentSet,
  gramSchmidt,
  isOrthogonalSet,
  isOrthonormalSet,
  isZeroVector,
  linearCombination,
  matrixToVectors,
  norm,
  normalize,
  projection,
  projectionCoefficient,
  rankOfVectors,
  rref,
  scaleVector,
  solveLinearSystem,
  vectorEqual,
  vectorsToMatrix,
  type Vector,
} from '@/lib/vectors';
import { rank, transpose } from '@/lib/math';

const close = (actual: number, expected: number, digits = 8) => {
  expect(Number(actual.toFixed(digits))).toBe(Number(expected.toFixed(digits)));
};

const closeVector = (actual: Vector, expected: Vector, digits = 8) => {
  expect(actual.length).toBe(expected.length);
  actual.forEach((value, i) => close(value, expected[i], digits));
};

describe('vector arithmetic and inner product', () => {
  it('computes dot products, norms and unit vectors', () => {
    expect(dot([1, 2, 3], [4, -1, 2])).toBe(8);
    close(norm([3, 4]), 5);
    closeVector(normalize([3, 4])!, [0.6, 0.8]);
    expect(normalize([0, 0])).toBeNull();
    expect(isZeroVector([0, 0])).toBe(true);
    expect(isZeroVector([1e-12, 0])).toBe(true);
  });

  it('adds, subtracts and scales vectors; linear combinations match direct sums', () => {
    expect(addVectors([1, 2], [3, -1])).toEqual([4, 1]);
    expect(addVectors([1, 2], [3, -1])).not.toEqual([3, 1]);
    expect(scaleVector(2, [1, -3])).toEqual([2, -6]);
    const combo = linearCombination(
      [[2, 1], [1, 3], [-1, 2]],
      [3, -2, 1],
    );
    expect(combo).toEqual([3, -1]);
    expect(vectorEqual(combo, [3, -1])).toBe(true);
    expect(linearCombination([], [])).toEqual([]);
  });

  it('rejects vectors of different dimensions and mismatched coefficients', () => {
    expect(() => addVectors([1, 2], [1, 2, 3])).toThrow();
    expect(() => linearCombination([[1, 0]], [1, 2])).toThrow();
    expect(() => assertVectorGroup([[1, 0], [1, 2, 3]])).toThrow();
    expect(() => dot([1], [1, 2])).toThrow();
  });

  it('computes projections onto a direction', () => {
    close(projectionCoefficient([3, 4], [1, 0]), 3);
    expect(projection([3, 4], [1, 0])).toEqual([3, 0]);
    closeVector(projection([1, 2], [1, 1]), [1.5, 1.5]);
    expect(() => projection([1, 1], [0, 0])).toThrow();
  });
});

describe('RREF, dependence and rank', () => {
  it('reduces a 3×3 matrix to RREF and reports pivots', () => {
    const result = rref([[1, 2, 3], [2, 4, 6], [1, 1, 1]]);
    expect(result.rank).toBe(2);
    expect(result.pivots).toEqual([0, 1]);
    expect(result.matrix[0].slice(0, 2)).toEqual([1, 0]);
    expect(result.matrix[1].slice(0, 2)).toEqual([0, 1]);
    expect(result.matrix[2].every((x) => Math.abs(x) < 1e-9)).toBe(true);
  });

  it('detects independent and dependent vector groups', () => {
    expect(areLinearlyIndependent([[1, 0], [0, 1]])).toBe(true);
    expect(areLinearlyIndependent([[1, 2], [2, 4]])).toBe(false);
    expect(areLinearlyIndependent([[1, 2, 3], [0, 1, 1], [1, 0, 1]])).toBe(false);
    expect(areLinearlyIndependent([])).toBe(true);
    expect(rankOfVectors([[1, 2], [2, 4], [3, 1]])).toBe(2);
    expect(rankOfVectors([])).toBe(0);
  });

  it('returns a nonzero dependence relation whose combination is zero', () => {
    const vectors = [[1, 0], [0, 1], [1, 1]];
    const result = dependenceRelation(vectors);
    expect(result.dependent).toBe(true);
    expect(result.rank).toBe(2);
    expect(result.coefficients).not.toBeNull();
    closeVector(linearCombination(vectors, result.coefficients!), [0, 0]);
    expect(result.coefficients!.some((c) => Math.abs(c) > 1e-9)).toBe(true);
  });

  it('handles proportional and zero vectors', () => {
    const proportional = dependenceRelation([[1, 2], [2, 4]]);
    expect(proportional.dependent).toBe(true);
    closeVector(linearCombination([[1, 2], [2, 4]], proportional.coefficients!), [0, 0]);
    const zero = dependenceRelation([[0, 0]]);
    expect(zero.dependent).toBe(true);
    expect(zero.rank).toBe(0);
    expect(zero.coefficients).toEqual([1]);
    expect(dependenceRelation([[1, 0], [0, 1]]).dependent).toBe(false);
  });

  it('agrees with the matrix rank of the column matrix and its transpose (row rank)', () => {
    const vectors = [[1, 2, 3], [2, 4, 6], [1, 1, 1], [0, 1, 2]];
    const columnMatrix = vectorsToMatrix(vectors, true);
    expect(rankOfVectors(vectors)).toBe(rank(columnMatrix));
    expect(rank(columnMatrix)).toBe(2);
    expect(rank(transpose(columnMatrix))).toBe(2);
    expect(rankOfVectors(matrixToVectors(columnMatrix, false))).toBe(2);
  });

  it('finds a maximal independent subset from pivot columns', () => {
    const vectors = [[1, 0], [0, 1], [1, 1], [0, 1]];
    const result = findMaximalIndependentSet(vectors);
    expect(result.indices).toEqual([0, 1]);
    expect(result.rank).toBe(2);
    expect(areLinearlyIndependent(result.indices.map((i) => vectors[i]))).toBe(true);
    const vectors2 = [[1, 2, 1], [2, 4, 2], [1, 0, 1]];
    const result2 = findMaximalIndependentSet(vectors2);
    expect(result2.rank).toBe(2);
    expect(result2.indices).toEqual([0, 2]);
    expect(areLinearlyIndependent(result2.indices.map((i) => vectors2[i]))).toBe(true);
  });

  it('round-trips vectors and matrices in both orientations', () => {
    const vectors = [[1, 2], [3, 4], [5, 6]];
    expect(vectorsToMatrix(vectors, true)).toEqual([[1, 3, 5], [2, 4, 6]]);
    expect(vectorsToMatrix(vectors, false)).toEqual(vectors);
    expect(matrixToVectors([[1, 3, 5], [2, 4, 6]], true)).toEqual(vectors);
    expect(matrixToVectors([[1, 3, 5], [2, 4, 6]], false)).toEqual([[1, 3, 5], [2, 4, 6]]);
  });
});

describe('coordinates in a basis', () => {
  it('finds coordinates in the standard basis and in a nonstandard basis', () => {
    expect(coordinatesInBasis([3, -2], [[1, 0], [0, 1]])).toMatchObject({
      ok: true,
      coordinates: [3, -2],
    });
    const basis = [[1, 1], [1, -1]];
    const result = coordinatesInBasis([3, 1], basis);
    expect(result.ok).toBe(true);
    expect(result.coordinates).toEqual([2, 1]);
    closeVector(
      linearCombination(basis, result.coordinates!),
      [3, 1],
    );
    const half = coordinatesInBasis([1, 0], basis);
    closeVector(half.coordinates!, [0.5, 0.5]);
  });

  it('reports dependent bases, vectors outside the span, and dimension mismatches', () => {
    const dependent = coordinatesInBasis([1, 0], [[1, 0], [2, 0]]);
    expect(dependent.ok).toBe(false);
    expect(dependent.reason).toBe('dependent-basis');
    expect(dependent.coordinates).toBeNull();

    const notInSpan = coordinatesInBasis([1, 2, 3], [[1, 0, 0], [0, 1, 0]]);
    expect(notInSpan.ok).toBe(false);
    expect(notInSpan.reason).toBe('not-in-span');

    const inSubspace = coordinatesInBasis([1, 2, 0], [[1, 0, 0], [0, 1, 0]]);
    expect(inSubspace).toMatchObject({ ok: true, coordinates: [1, 2] });

    const mismatch = coordinatesInBasis([1, 2, 3], [[1, 0], [0, 1]]);
    expect(mismatch.ok).toBe(false);
    expect(mismatch.reason).toBe('dimension-mismatch');
  });

  it('handles the zero vector and empty basis', () => {
    expect(coordinatesInBasis([0, 0], [[1, 0], [0, 1]])).toMatchObject({ ok: true, coordinates: [0, 0] });
    expect(coordinatesInBasis([0, 0], [])).toMatchObject({ ok: true, coordinates: [] });
    expect(coordinatesInBasis([1, 0], [])).toMatchObject({ ok: false, reason: 'not-in-span' });
  });
});

describe('linear systems through RREF', () => {
  it('solves a unique 2×2 system and checks the residual', () => {
    const A = [[2, 1], [1, 3]];
    const b = [5, 10];
    const result = solveLinearSystem(A, b);
    expect(result.consistent).toBe(true);
    expect(result.particular).toEqual([1, 3]);
    expect(result.nullBasis).toEqual([]);
    const x = result.particular!;
    expect(addVectors(scaleVector(x[0], [A[0][0], A[1][0]]), scaleVector(x[1], [A[0][1], A[1][1]]))).toEqual(b);
  });

  it('detects inconsistent systems', () => {
    const result = solveLinearSystem([[1, 1], [1, 1]], [1, 2]);
    expect(result.consistent).toBe(false);
    expect(result.particular).toBeNull();
    expect(result.rankA).toBe(1);
    expect(result.rankAugmented).toBe(2);
  });

  it('returns a particular solution plus a null-space basis for infinitely many solutions', () => {
    const A = [[1, 1], [2, 2]];
    const b = [1, 2];
    const result = solveLinearSystem(A, b);
    expect(result.consistent).toBe(true);
    expect(result.particular).toEqual([1, 0]);
    expect(result.nullBasis).toEqual([[-1, 1]]);
    const particular = result.particular!;
    const nullVector = result.nullBasis[0];
    const x = addVectors(particular, nullVector);
    const residual = [
      A[0][0] * x[0] + A[0][1] * x[1],
      A[1][0] * x[0] + A[1][1] * x[1],
    ];
    expect(residual).toEqual(b);
  });

  it('solves overdetermined consistent and underdetermined systems', () => {
    const over = solveLinearSystem([[1, 1], [2, 2], [1, -1]], [1, 2, 0]);
    expect(over.consistent).toBe(true);
    closeVector(over.particular!, [0.5, 0.5]);
    expect(over.rankA).toBe(2);

    const under = solveLinearSystem([[1, 1, 1], [1, -1, 1]], [1, 3]);
    expect(under.consistent).toBe(true);
    expect(under.freeColumns.length).toBe(1);
    const x = under.particular!;
    const first = [x[0] + x[1] + x[2], x[0] - x[1] + x[2]];
    expect(first).toEqual([1, 3]);
    const n = under.nullBasis[0];
    const homogeneous = [n[0] + n[1] + n[2], n[0] - n[1] + n[2]];
    expect(homogeneous).toEqual([0, 0]);
  });
});

describe('Gram–Schmidt and orthogonal sets', () => {
  it('orthogonalises two vectors in R² and produces unit vectors', () => {
    const result = gramSchmidt([[3, 4], [1, 2]]);
    expect(result.independent).toBe(true);
    expect(result.rank).toBe(2);
    closeVector(result.orthogonal[0], [3, 4]);
    closeVector(result.orthogonal[1], [-8 / 25, 6 / 25]);
    close(dot(result.orthogonal[0], result.orthogonal[1]), 0);
    close(norm(result.normalized[0]), 1);
    close(norm(result.normalized[1]), 1);
    close(dot(result.normalized[0], result.normalized[1]), 0);
    expect(isOrthonormalSet(result.normalized)).toBe(true);
  });

  it('orthogonalises three independent vectors in R³', () => {
    const result = gramSchmidt([[1, 1, 0], [1, 0, 1], [0, 1, 1]]);
    expect(result.independent).toBe(true);
    expect(result.rank).toBe(3);
    expect(isOrthogonalSet(result.orthogonal)).toBe(true);
    expect(isOrthonormalSet(result.normalized)).toBe(true);
  });

  it('keeps dependent inputs as zero remainders and flags dependence', () => {
    const result = gramSchmidt([[1, 0], [2, 0], [0, 1]]);
    expect(result.independent).toBe(false);
    expect(result.rank).toBe(2);
    expect(isZeroVector(result.orthogonal[1])).toBe(true);
    expect(result.normalized.length).toBe(2);
    expect(isOrthogonalSet(result.orthogonal)).toBe(true);
  });

  it('recognises orthogonal sets but not arbitrary ones', () => {
    expect(isOrthogonalSet([[1, 0], [0, 1]])).toBe(true);
    expect(isOrthogonalSet([[1, 1], [1, 0]])).toBe(false);
    expect(isOrthogonalSet([[0, 0], [1, 0]])).toBe(true);
    expect(isOrthonormalSet([[1, 0], [0, 1]])).toBe(true);
    expect(isOrthonormalSet([[2, 0], [0, 1]])).toBe(false);
  });
});
