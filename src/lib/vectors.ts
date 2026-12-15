/**
 * Vector-space helpers for chapter 3. Everything is deterministic and uses the
 * same tiny tolerance/tidy conventions as src/lib/math.ts.
 *
 * Conventions
 * - A "vector group" is an array of column vectors: number[][] with one entry
 *   per vector. All vectors in a group must have the same dimension.
 * - `vectorsToMatrix(group)` builds the matrix whose COLUMNS are the vectors,
 *   which is the convention used for linear dependence and maximal independent
 *   subsets (pivot columns of the RREF).
 */
import {
  EPS,
  tidy,
  type Matrix,
  type Vector,
  type RowOperation,
} from './math';

export type { Matrix, Vector };

function clean(x: number): number {
  const t = tidy(x, 10);
  return Object.is(t, -0) ? 0 : t;
}

function cleanVector(v: number[]): number[] {
  return v.map(clean);
}

function cleanMatrix(m: Matrix): Matrix {
  return m.map(cleanVector);
}

/** Validate a non-empty vector group; all vectors must share one dimension. */
export function assertVectorGroup(vectors: Vector[]): void {
  if (!Array.isArray(vectors)) throw new Error('向量组必须是数组');
  if (vectors.length === 0) return;
  if (!Array.isArray(vectors[0]) || vectors[0].length === 0) {
    throw new Error('每个向量至少要有 1 个分量');
  }
  const dim = vectors[0].length;
  for (const v of vectors) {
    if (!Array.isArray(v) || v.length !== dim) {
      throw new Error('同一向量组中的向量必须维数相同');
    }
    if (v.some((x) => !Number.isFinite(x))) throw new Error('向量分量必须是有限数');
  }
}

export function isZeroVector(v: Vector, tolerance = EPS): boolean {
  return v.every((x) => Math.abs(x) <= tolerance);
}

export function vectorEqual(a: Vector, b: Vector, tolerance = 1e-8): boolean {
  if (a.length !== b.length) return false;
  return a.every((x, i) => Math.abs(x - b[i]) <= tolerance);
}

export function addVectors(a: Vector, b: Vector): Vector {
  if (a.length !== b.length) throw new Error('维数不同的向量不能相加');
  return a.map((x, i) => clean(x + b[i]));
}

export function subtractVectors(a: Vector, b: Vector): Vector {
  if (a.length !== b.length) throw new Error('维数不同的向量不能相减');
  return a.map((x, i) => clean(x - b[i]));
}

export function scaleVector(k: number, v: Vector): Vector {
  return v.map((x) => clean(k * x));
}

/** Linear combination k1*v1 + ... + km*vm. */
export function linearCombination(vectors: Vector[], coefficients: number[]): Vector {
  assertVectorGroup(vectors);
  if (vectors.length !== coefficients.length) {
    throw new Error('系数个数必须与向量个数一致');
  }
  if (vectors.length === 0) return [];
  const dim = vectors[0].length;
  const out = new Array<number>(dim).fill(0);
  for (let i = 0; i < vectors.length; i += 1) {
    const c = coefficients[i];
    for (let j = 0; j < dim; j += 1) out[j] += c * vectors[i][j];
  }
  return cleanVector(out);
}

export function dot(a: Vector, b: Vector): number {
  if (a.length !== b.length) throw new Error('维数不同的向量不能作内积');
  return clean(a.reduce((sum, x, i) => sum + x * b[i], 0));
}

export function norm(v: Vector): number {
  return Math.sqrt(Math.max(0, dot(v, v)));
}

export function normalize(v: Vector): Vector | null {
  const length = norm(v);
  if (length <= EPS) return null;
  return cleanVector(v.map((x) => x / length));
}

export function distance(a: Vector, b: Vector): number {
  return norm(subtractVectors(a, b));
}

/** Scalar projection coefficient of v onto the direction of onto. */
export function projectionCoefficient(v: Vector, onto: Vector): number {
  const denom = dot(onto, onto);
  if (denom <= EPS) throw new Error('不能向零向量投影');
  return clean(dot(v, onto) / denom);
}

export function projection(v: Vector, onto: Vector): Vector {
  return scaleVector(projectionCoefficient(v, onto), onto);
}

/** Build a matrix whose columns are the vectors (n×m for m vectors in R^n). */
export function vectorsToMatrix(vectors: Vector[], asColumns = true): Matrix {
  assertVectorGroup(vectors);
  if (vectors.length === 0) return [];
  const dim = vectors[0].length;
  if (asColumns) {
    return Array.from({ length: dim }, (_, i) => vectors.map((v) => v[i]));
  }
  return vectors.map((v) => [...v]);
}

/** Extract the rows (asColumns=false) or columns (asColumns=true) as vectors. */
export function matrixToVectors(matrix: Matrix, asColumns = true): Vector[] {
  if (matrix.length === 0) return [];
  if (asColumns) {
    const cols = matrix[0].length;
    return Array.from({ length: cols }, (_, j) => matrix.map((row) => row[j]));
  }
  return matrix.map((row) => [...row]);
}

export interface RrefResult {
  matrix: Matrix;
  /** Zero-based pivot columns. */
  pivots: number[];
  rank: number;
  operations: RowOperation[];
}

/**
 * Reduced row-echelon form by Gauss–Jordan elimination with partial pivoting.
 * Kept here because RREF is the natural tool for dependence relations,
 * maximal independent subsets and coordinates.
 */
export function rref(input: Matrix, tolerance = 1e-10): RrefResult {
  if (!Array.isArray(input) || input.length === 0) {
    return { matrix: [], pivots: [], rank: 0, operations: [] };
  }
  const rows = input.length;
  const cols = input[0].length;
  const a = input.map((row) => row.map((x) => clean(x)));
  const pivots: number[] = [];
  const operations: RowOperation[] = [];
  let r = 0;

  for (let c = 0; c < cols && r < rows; c += 1) {
    let best = r;
    for (let i = r + 1; i < rows; i += 1) {
      if (Math.abs(a[i][c]) > Math.abs(a[best][c])) best = i;
    }
    if (Math.abs(a[best][c]) <= tolerance) continue;
    if (best !== r) {
      [a[best], a[r]] = [a[r], a[best]];
      operations.push({ type: 'swap', i: best, j: r });
    }
    const pivot = a[r][c];
    if (Math.abs(pivot - 1) > 1e-12) {
      a[r] = a[r].map((x) => clean(x / pivot));
      operations.push({ type: 'scale', i: r, k: clean(1 / pivot) });
    }
    for (let i = 0; i < rows; i += 1) {
      if (i === r || Math.abs(a[i][c]) <= 1e-12) continue;
      const factor = a[i][c];
      a[i] = a[i].map((x, j) => clean(x - factor * a[r][j]));
      operations.push({ type: 'add', target: i, source: r, k: clean(-factor) });
    }
    pivots.push(c);
    r += 1;
  }
  return { matrix: cleanMatrix(a), pivots, rank: pivots.length, operations };
}

export interface DependenceResult {
  dependent: boolean;
  /** Nonzero coefficient vector c with c1*v1 + ... + cm*vm = 0. */
  coefficients: number[] | null;
  rank: number;
  pivots: number[];
}

/**
 * Decide linear dependence and, when dependent, return one explicit nonzero
 * relation. Uses the free column of the RREF (the last free column is chosen
 * as 1 so the relation is easy to verify by hand).
 */
export function dependenceRelation(vectors: Vector[]): DependenceResult {
  assertVectorGroup(vectors);
  const m = vectors.length;
  if (m === 0) return { dependent: false, coefficients: null, rank: 0, pivots: [] };
  const matrix = vectorsToMatrix(vectors, true);
  const reduced = rref(matrix);
  if (reduced.rank >= m) {
    return { dependent: false, coefficients: null, rank: reduced.rank, pivots: reduced.pivots };
  }
  const free = Array.from({ length: m }, (_, i) => i).filter((i) => !reduced.pivots.includes(i));
  const freeCol = free[free.length - 1];
  const coefficients = new Array<number>(m).fill(0);
  coefficients[freeCol] = 1;
  reduced.pivots.forEach((pivotCol, rowIndex) => {
    coefficients[pivotCol] = clean(-reduced.matrix[rowIndex][freeCol]);
  });
  return {
    dependent: true,
    coefficients: cleanVector(coefficients),
    rank: reduced.rank,
    pivots: reduced.pivots,
  };
}

export function areLinearlyIndependent(vectors: Vector[]): boolean {
  assertVectorGroup(vectors);
  if (vectors.length === 0) return true;
  return rref(vectorsToMatrix(vectors, true)).rank === vectors.length;
}

export function rankOfVectors(vectors: Vector[]): number {
  assertVectorGroup(vectors);
  if (vectors.length === 0) return 0;
  return rref(vectorsToMatrix(vectors, true)).rank;
}

export interface MaximalIndependentResult {
  /** Zero-based indices of a maximal linearly independent subset. */
  indices: number[];
  rank: number;
  pivotColumns: number[];
}

/** Pivot columns of the RREF form a maximal linearly independent subset. */
export function findMaximalIndependentSet(vectors: Vector[]): MaximalIndependentResult {
  assertVectorGroup(vectors);
  if (vectors.length === 0) return { indices: [], rank: 0, pivotColumns: [] };
  const reduced = rref(vectorsToMatrix(vectors, true));
  return { indices: [...reduced.pivots], rank: reduced.rank, pivotColumns: [...reduced.pivots] };
}

export interface LinearSystemSolution {
  consistent: boolean;
  rankA: number;
  rankAugmented: number;
  /** One particular solution (free variables set to 0), if consistent. */
  particular: Vector | null;
  /** Basis of the null space (homogeneous solutions). */
  nullBasis: Vector[];
  freeColumns: number[];
  rrefMatrix: Matrix;
  pivots: number[];
}

/** Solve A x = b for a general (possibly non-square) system via RREF. */
export function solveLinearSystem(A: Matrix, b: Vector): LinearSystemSolution {
  if (A.length === 0) throw new Error('系数矩阵不能为空');
  if (A.length !== b.length) throw new Error('系数矩阵行数必须等于常数项个数');
  const cols = A[0].length;
  if (A.some((row) => row.length !== cols)) throw new Error('系数矩阵各行长度必须一致');
  const augmented: Matrix = A.map((row, i) => [...row, b[i]]);
  const reduced = rref(augmented);
  const pivots = reduced.pivots.filter((p) => p < cols);
  const rankA = pivots.length;
  const rankAugmented = reduced.rank;
  const consistent = rankA === rankAugmented;
  if (!consistent) {
    return {
      consistent: false,
      rankA,
      rankAugmented,
      particular: null,
      nullBasis: [],
      freeColumns: [],
      rrefMatrix: reduced.matrix,
      pivots,
    };
  }
  const freeColumns = Array.from({ length: cols }, (_, i) => i).filter((i) => !pivots.includes(i));
  const particular = new Array<number>(cols).fill(0);
  pivots.forEach((pivotCol, rowIndex) => {
    particular[pivotCol] = clean(reduced.matrix[rowIndex][cols]);
  });
  const nullBasis = freeColumns.map((freeCol) => {
    const vec = new Array<number>(cols).fill(0);
    vec[freeCol] = 1;
    pivots.forEach((pivotCol, rowIndex) => {
      vec[pivotCol] = clean(-reduced.matrix[rowIndex][freeCol]);
    });
    return vec;
  });
  return {
    consistent: true,
    rankA,
    rankAugmented,
    particular: cleanVector(particular),
    nullBasis,
    freeColumns,
    rrefMatrix: reduced.matrix,
    pivots,
  };
}

export interface CoordinateResult {
  ok: boolean;
  coordinates: number[] | null;
  basisRank: number;
  augmentedRank: number;
  /** 'ok' | 'dependent-basis' | 'not-in-span' | 'dimension-mismatch' */
  reason: 'ok' | 'dependent-basis' | 'not-in-span' | 'dimension-mismatch';
}

/**
 * Coordinates of `vector` in `basis` (a list of column vectors). Returns ok
 * only when the basis is linearly independent and the vector is in its span.
 */
export function coordinatesInBasis(vector: Vector, basis: Vector[]): CoordinateResult {
  if (basis.length === 0) {
    const zero = isZeroVector(vector);
    return {
      ok: zero,
      coordinates: zero ? [] : null,
      basisRank: 0,
      augmentedRank: zero ? 0 : 1,
      reason: zero ? 'ok' : 'not-in-span',
    };
  }
  assertVectorGroup(basis);
  const dim = basis[0].length;
  if (vector.length !== dim) {
    return { ok: false, coordinates: null, basisRank: 0, augmentedRank: 0, reason: 'dimension-mismatch' };
  }
  const basisMatrix = vectorsToMatrix(basis, true); // dim × k
  const k = basis.length;
  const basisRref = rref(basisMatrix);
  const basisRank = basisRref.rank;
  if (basisRank < k) {
    const augmented = basisMatrix.map((row, i) => [...row, vector[i]]);
    const augRank = rref(augmented).rank;
    return { ok: false, coordinates: null, basisRank, augmentedRank: augRank, reason: 'dependent-basis' };
  }
  const augmented = basisMatrix.map((row, i) => [...row, vector[i]]);
  const reduced = rref(augmented);
  if (reduced.rank > basisRank) {
    return { ok: false, coordinates: null, basisRank, augmentedRank: reduced.rank, reason: 'not-in-span' };
  }
  // Basis is independent, so the first k columns are the pivot columns (in order).
  const coordinates = Array.from({ length: k }, (_, i) => clean(reduced.matrix[i][k]));
  return { ok: true, coordinates, basisRank, augmentedRank: reduced.rank, reason: 'ok' };
}

export interface GramSchmidtStep {
  input: Vector;
  projections: Array<{ basisIndex: number; coefficient: number }>;
  orthogonal: Vector;
  norm: number;
  normalized: Vector | null;
}

export interface GramSchmidtResult {
  steps: GramSchmidtStep[];
  /** Orthogonal vectors in input order (zero for dependent inputs). */
  orthogonal: Vector[];
  /** Unit vectors for the nonzero orthogonal vectors, in order. */
  normalized: Vector[];
  independent: boolean;
  rank: number;
}

/**
 * Gram–Schmidt orthogonalisation. Dependent inputs (remainder zero) are kept
 * as zero vectors in `orthogonal` so callers can show why they were discarded.
 */
export function gramSchmidt(vectors: Vector[]): GramSchmidtResult {
  assertVectorGroup(vectors);
  const steps: GramSchmidtStep[] = [];
  const orthogonal: Vector[] = [];
  for (const input of vectors) {
    const projections: Array<{ basisIndex: number; coefficient: number }> = [];
    let remainder: Vector = [...input];
    for (let i = 0; i < orthogonal.length; i += 1) {
      const u = orthogonal[i];
      if (norm(u) <= 1e-9) continue;
      const coefficient = projectionCoefficient(input, u);
      projections.push({ basisIndex: i, coefficient });
      remainder = subtractVectors(remainder, scaleVector(coefficient, u));
    }
    remainder = cleanVector(remainder);
    const length = norm(remainder);
    const normalized = length > 1e-9 ? cleanVector(remainder.map((x) => x / length)) : null;
    steps.push({ input: [...input], projections, orthogonal: remainder, norm: length, normalized });
    orthogonal.push(remainder);
  }
  const nonzero = orthogonal.filter((v) => norm(v) > 1e-9);
  return {
    steps,
    orthogonal,
    normalized: nonzero.map((v) => normalize(v)!).filter(Boolean),
    independent: nonzero.length === vectors.length,
    rank: nonzero.length,
  };
}

export function isOrthogonalSet(vectors: Vector[], tolerance = 1e-8): boolean {
  assertVectorGroup(vectors);
  for (let i = 0; i < vectors.length; i += 1) {
    for (let j = i + 1; j < vectors.length; j += 1) {
      if (Math.abs(dot(vectors[i], vectors[j])) > tolerance) return false;
    }
  }
  return true;
}

export function isOrthonormalSet(vectors: Vector[], tolerance = 1e-8): boolean {
  if (!isOrthogonalSet(vectors, tolerance)) return false;
  return vectors.every((v) => Math.abs(norm(v) - 1) <= tolerance);
}
