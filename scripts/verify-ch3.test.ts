/**
 * Verification suite for chapter 3 (vector spaces): exam paper structure,
 * marks, difficulty, answer fields, practice layers, and independent
 * cross-checks with the shared math helpers.
 *
 * Run: npx vitest run scripts/verify-ch3.test.ts
 */
import { describe, expect, it } from 'vitest';
import { EXAM3 } from '@/content/ch3/exam-data';
import { PRACTICE_LAYERS } from '@/content/ch3/practice-data';
import { gradeExpression, numbersMatch } from '@/lib/grading';
import { determinant, matrixEqual, rank as matrixRank, transpose, type Matrix } from '@/lib/math';
import {
  coordinatesInBasis,
  findMaximalIndependentSet,
  gramSchmidt,
  linearCombination,
  projection,
  rankOfVectors,
  rref,
  vectorsToMatrix,
  vectorEqual,
  type Vector,
} from '@/lib/vectors';
import type { ExamChoiceQuestion, ExamField, ExamQuestion } from '@/components/exam/types';
import type { Question } from '@/components/quiz/types';

const allExamQuestions: ExamQuestion[] = EXAM3.parts.flatMap((part) => part.questions);
const allPracticeQuestions: Question[] = PRACTICE_LAYERS.flatMap((layer) => layer.questions);
const allWritten = PRACTICE_LAYERS.flatMap((layer) => layer.written);

function examQuestion(id: string): ExamQuestion {
  const found = allExamQuestions.find((question) => question.id === id);
  if (!found) throw new Error(`exam question not found: ${id}`);
  return found;
}

function examChoice(id: string): ExamChoiceQuestion {
  const question = examQuestion(id);
  if (question.type !== 'choice') throw new Error(`${id} is not a choice question`);
  return question;
}

function examField(id: string, fieldId: string): ExamField {
  const question = examQuestion(id);
  if (question.type === 'choice') throw new Error(`${id} has no fields`);
  const found = question.fields.find((field) => field.id === fieldId);
  if (!found) throw new Error(`field not found: ${id}/${fieldId}`);
  return found;
}

function numericField(id: string, fieldId: string): number {
  const field = examField(id, fieldId);
  if (field.kind !== 'numeric') throw new Error(`${id}/${fieldId} is not numeric`);
  return field.answer;
}

function matrixField(id: string, fieldId: string): Matrix {
  const field = examField(id, fieldId);
  if (field.kind !== 'matrix') throw new Error(`${id}/${fieldId} is not matrix`);
  return field.answer;
}

function multiField(id: string, fieldId: string): number[] {
  const field = examField(id, fieldId);
  if (field.kind !== 'multiNumeric') throw new Error(`${id}/${fieldId} is not multiNumeric`);
  return field.blanks.map((blank) => blank.answer);
}

function expressionField(id: string, fieldId: string): string {
  const field = examField(id, fieldId);
  if (field.kind !== 'expression') throw new Error(`${id}/${fieldId} is not expression`);
  return field.expected;
}

function practiceQuestion(id: string): Question {
  const found = allPracticeQuestions.find((question) => question.id === id);
  if (!found) throw new Error(`practice question not found: ${id}`);
  return found;
}

function practiceMatrix(id: string): Matrix {
  const question = practiceQuestion(id);
  if (question.type !== 'matrix') throw new Error(`${id} is not a matrix question`);
  return question.answer;
}

function practiceNumeric(id: string): number {
  const question = practiceQuestion(id);
  if (question.type !== 'numeric') throw new Error(`${id} is not numeric`);
  return question.answer;
}

function practiceMulti(id: string): number[] {
  const question = practiceQuestion(id);
  if (question.type !== 'multiNumeric') throw new Error(`${id} is not multiNumeric`);
  return question.blanks.map((blank) => blank.answer);
}

function practiceExpression(id: string): string {
  const question = practiceQuestion(id);
  if (question.type !== 'expression') throw new Error(`${id} is not expression`);
  return question.expected;
}

function examAutoMax(question: ExamQuestion): number {
  if (question.type === 'choice') return question.points;
  return question.fields.reduce((sum, field) => sum + field.points, 0);
}

function examSelfMax(question: ExamQuestion): number {
  return question.type === 'comprehensive' ? question.selfPoints : 0;
}

function expectNumbers(actual: number[] | null, expected: number[]): void {
  expect(actual).not.toBeNull();
  const values = actual as number[];
  expect(values).toHaveLength(expected.length);
  values.forEach((value, index) => {
    expect(numbersMatch(value, expected[index], 1e-8)).toBe(true);
  });
}

function collectText(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string' || typeof value === 'number') {
    out.push(String(value));
  } else if (Array.isArray(value)) {
    value.forEach((item) => collectText(item, out));
  } else if (value && typeof value === 'object') {
    Object.values(value as Record<string, unknown>).forEach((item) => {
      if (typeof item !== 'function') collectText(item, out);
    });
  }
  return out;
}

const E1 = [1, 0, 0];
const E2 = [0, 1, 0];
const E3 = [0, 0, 1];
const add = (a: Vector, b: Vector): Vector => a.map((value, index) => value + b[index]);
const sub = (a: Vector, b: Vector): Vector => a.map((value, index) => value - b[index]);

/* ================================================================== exam */

describe('chapter 3 exam — structure, marks and difficulty', () => {
  it('has four parts and 18 questions: 7 choice + 5 fill + 4 calc + 2 comprehensive', () => {
    expect(EXAM3.parts.map((part) => part.label)).toEqual(['一', '二', '三', '四']);
    expect(EXAM3.parts.map((part) => part.title)).toEqual(['选择题', '填空题', '计算题', '综合题']);
    expect(EXAM3.parts.map((part) => part.questions.length)).toEqual([7, 5, 4, 2]);
    expect(allExamQuestions).toHaveLength(18);
    expect(new Set(allExamQuestions.map((question) => question.id)).size).toBe(18);
    expect(EXAM3.durationMinutes).toBe(120);
    expect(EXAM3.totalPoints).toBe(100);
  });

  it('scores exactly 100 points: 90 auto + 10 self-assessment', () => {
    const auto = allExamQuestions.reduce((sum, question) => sum + examAutoMax(question), 0);
    const self = allExamQuestions.reduce((sum, question) => sum + examSelfMax(question), 0);
    expect(auto).toBe(90);
    expect(self).toBe(10);
    expect(auto + self).toBe(100);
    expect(
      EXAM3.parts[0].questions.every((question) => question.type === 'choice' && question.points === 4),
    ).toBe(true);
    expect(
      EXAM3.parts[1].questions.every((question) => question.type === 'fill' && question.points === 4),
    ).toBe(true);
    expect(EXAM3.parts[2].questions.every((question) => question.points === 8)).toBe(true);
    expect(
      EXAM3.parts[3].questions.every(
        (question) => question.type === 'comprehensive' && question.points === 10,
      ),
    ).toBe(true);
  });

  it('matches the requested 40% basic / 40% improvement / 20% comprehensive split by marks', () => {
    const byDifficulty: Record<string, number> = { 基础: 0, 提高: 0, 综合: 0 };
    for (const question of allExamQuestions) {
      byDifficulty[question.difficulty ?? '基础'] += question.points;
    }
    expect(byDifficulty).toEqual({ 基础: 40, 提高: 40, 综合: 20 });
  });

  it('every question has the required metadata, fields, answer/reference and rubric', () => {
    for (const question of allExamQuestions) {
      expect(question.id.startsWith('ch3-exam-')).toBe(true);
      expect(question.topic).toBeTruthy();
      expect(question.difficulty).toBeTruthy();
      expect(question.prompt).toBeTruthy();
      if (question.type === 'choice') {
        expect(question.options.length).toBeGreaterThanOrEqual(4);
        expect(question.correct).toBeGreaterThanOrEqual(0);
        expect(question.correct).toBeLessThan(question.options.length);
        expect(question.explanation).toBeTruthy();
      } else {
        expect(question.fields.length).toBeGreaterThan(0);
        const fieldIds = question.fields.map((field) => field.id);
        expect(new Set(fieldIds).size).toBe(fieldIds.length);
        for (const field of question.fields) {
          expect(field.points).toBeGreaterThan(0);
        }
        if (question.type === 'fill') {
          expect(question.explanation).toBeTruthy();
          expect(question.fields.reduce((sum, field) => sum + field.points, 0)).toBe(4);
        } else {
          expect(question.answer).toBeTruthy();
          expect(question.steps).toBeTruthy();
          if (question.type === 'calc') {
            expect(question.fields.reduce((sum, field) => sum + field.points, 0)).toBe(8);
          } else {
            expect(question.selfPoints).toBe(5);
            expect(question.fields.reduce((sum, field) => sum + field.points, 0)).toBe(5);
            expect(question.rubric.length).toBeGreaterThanOrEqual(3);
            expect(question.rubric.join(' ').trim().length).toBeGreaterThan(0);
          }
        }
      }
    }
  });

  it('covers the required fill field kinds: numeric / matrix / multiNumeric / expression', () => {
    const kinds = new Set(
      EXAM3.parts[1].questions.flatMap((question) =>
        question.type === 'fill' ? question.fields.map((field) => field.kind) : [],
      ),
    );
    for (const kind of ['numeric', 'matrix', 'multiNumeric', 'expression']) {
      expect(kinds.has(kind as ExamField['kind'])).toBe(true);
    }
  });
});

describe('chapter 3 exam — choice answers', () => {
  it('records the designed choice letters and explains the key traps', () => {
    // A, B, B, B, A, A, B
    expect(
      EXAM3.parts[0].questions.map((question) =>
        question.type === 'choice' ? question.correct : -1,
      ),
    ).toEqual([0, 2, 1, 1, 0, 0, 1]);
    for (const question of EXAM3.parts[0].questions) {
      if (question.type === 'choice') {
        expect(question.explanation).toBeTruthy();
        expect(question.pitfall).toBeTruthy();
      }
    }
  });

  it('C1: only the first transformed group is linearly independent', () => {
    const independent = [add(E1, E2), add(E2, E3), add(E3, E1)];
    const b = [sub(E1, E2), sub(E2, E3), sub(E3, E1)];
    const c = [add(E1, E2), add(E2, E3), add(add(E1, E2), add(E2, E3))];
    const d: Vector[] = [
      [1, 2, 0],
      [0, 2, 3],
      [1, 4, 3],
    ];
    expect(rankOfVectors(independent)).toBe(3);
    expect(rankOfVectors(b)).toBe(2);
    expect(rankOfVectors(c)).toBe(2);
    expect(rankOfVectors(d)).toBe(2);
    expect(examChoice('ch3-exam-c1').correct).toBe(0);
  });

  it('C2/C7: representation uniqueness and the row-rank = column-rank theorem', () => {
    expect(examChoice('ch3-exam-c2').correct).toBe(2);
    expect(examChoice('ch3-exam-c7').correct).toBe(1);
    const a: Matrix = [
      [1, 2, 0, 1],
      [2, 4, 1, 3],
      [3, 6, 1, 4],
    ];
    expect(matrixRank(a)).toBe(2);
    expect(matrixRank(transpose(a))).toBe(2);
  });

  it('C3: the four vectors have rank 3 and pivot columns 1, 2, 4', () => {
    const vectors: Vector[] = [
      [1, 0, 1],
      [0, 1, 1],
      [1, 1, 2],
      [1, 2, 1],
    ];
    expect(rankOfVectors(vectors)).toBe(3);
    expect(findMaximalIndependentSet(vectors).indices).toEqual([0, 1, 3]);
    expect(rankOfVectors([vectors[0], vectors[1], vectors[2]])).toBe(2);
    expect(examChoice('ch3-exam-c3').correct).toBe(1);
  });

  it('C4: the generated subspace has dimension 2', () => {
    expect(rankOfVectors([[1, 2, 3], [2, 4, 6], [1, 0, 1]])).toBe(2);
    expect(examChoice('ch3-exam-c4').correct).toBe(1);
  });

  it('C5: (4,3) = 1·(2,1) + 2·(1,1)', () => {
    const coordinates = coordinatesInBasis([4, 3], [[2, 1], [1, 1]]);
    expect(coordinates.ok).toBe(true);
    expectNumbers(coordinates.coordinates, [1, 2]);
    expect(examChoice('ch3-exam-c5').correct).toBe(0);
  });

  it('C6: the Gram–Schmidt projection coefficient of (1,0,1) onto (1,1,0) is 1/2', () => {
    const result = gramSchmidt([[1, 1, 0], [1, 0, 1]]);
    expect(result.steps[1].projections[0].coefficient).toBeCloseTo(1 / 2, 9);
    expectNumbers(result.steps[1].orthogonal, [1 / 2, -1 / 2, 1]);
    expect(examChoice('ch3-exam-c6').correct).toBe(0);
  });
});

describe('chapter 3 exam — fill-in answers', () => {
  it('F1: the three vectors are dependent exactly when a = 2', () => {
    const vectorsAt = (a: number): Vector[] => [
      [1, 1, 1],
      [1, 2, a],
      [2, 3, 3],
    ];
    expect(rankOfVectors(vectorsAt(2))).toBe(2);
    expect(rankOfVectors(vectorsAt(0))).toBe(3);
    for (const a of [-2, 0, 1, 2, 3]) {
      const matrix = vectorsToMatrix(vectorsAt(a), true);
      expect(determinant(matrix)).toBeCloseTo(2 - a, 9);
    }
    expect(numericField('ch3-exam-f1', 'f1')).toBe(2);
  });

  it('F2: the dependence relation with k3 = 1 is (1,1,-1)', () => {
    const vectors: Vector[] = [
      [1, 0, 1],
      [0, 1, 1],
      [1, 1, 2],
    ];
    const relation = [1, 1, -1];
    expect(vectorEqual(linearCombination(vectors, relation), [0, 0, 0], 1e-9)).toBe(true);
    expect(matrixField('ch3-exam-f2', 'f2')).toEqual([[1], [1], [-1]]);
  });

  it('F3: r(A) = r(Aᵀ) = 2', () => {
    const a: Matrix = [
      [1, 2, 0, 1],
      [2, 4, 1, 3],
      [3, 6, 1, 4],
    ];
    expect(matrixRank(a)).toBe(2);
    expect(matrixRank(transpose(a))).toBe(2);
    expect(multiField('ch3-exam-f3', 'f3')).toEqual([2, 2]);
  });

  it('F4: orthogonalizing (1,0,1) against (1,1,1) gives (1/3,-2/3,1/3)', () => {
    const result = gramSchmidt([
      [1, 1, 1],
      [1, 0, 1],
    ]);
    expectNumbers(result.steps[1].orthogonal, [1 / 3, -2 / 3, 1 / 3]);
    expect(
      result.steps[1].orthogonal.reduce(
        (sum, value, index) => sum + value * result.steps[0].orthogonal[index],
        0,
      ),
    ).toBeCloseTo(0, 9);
    expect(multiField('ch3-exam-f4', 'f4')).toEqual([1 / 3, -2 / 3, 1 / 3]);
  });

  it('F5: n dependent columns force r(A) ≤ n−1, and n−1 is attained', () => {
    expect(expressionField('ch3-exam-f5', 'f5')).toBe('n-1');
    for (const candidate of ['n-1', 'n - 1', 'n+(-1)', 'n-1*1']) {
      expect(gradeExpression(candidate, 'n-1').correct).toBe(true);
    }
    expect(gradeExpression('n', 'n-1').correct).toBe(false);
    expect(gradeExpression('n-2', 'n-1').correct).toBe(false);
    for (const n of [2, 3, 4, 5]) {
      const diagonal: Matrix = Array.from({ length: n }, (_, i) =>
        Array.from({ length: n }, (_, j) => (i === j && i < n - 1 ? 1 : 0)),
      );
      expect(matrixRank(diagonal)).toBe(n - 1);
    }
  });
});

describe('chapter 3 exam — calculation answers', () => {
  it('K1: rank 3, pivot columns 1/2/4, and α3 = α1 + α2', () => {
    const vectors: Vector[] = [
      [1, 2, 1],
      [2, 1, 0],
      [3, 3, 1],
      [1, 1, 1],
    ];
    expect(rankOfVectors(vectors)).toBe(3);
    expect(findMaximalIndependentSet(vectors).indices).toEqual([0, 1, 3]);
    expect(numericField('ch3-exam-k1', 'rank')).toBe(3);
    expect(multiField('ch3-exam-k1', 'coeff')).toEqual([1, 1, 0]);
    expect(
      vectorEqual(
        linearCombination([vectors[0], vectors[1], vectors[3]], [1, 1, 0]),
        vectors[2],
        1e-9,
      ),
    ).toBe(true);
    const reduced = rref(vectorsToMatrix(vectors, true)).matrix;
    expect(matrixEqual(reduced, [[1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 0, 1]], 1e-9)).toBe(true);
  });

  it('K2: coordinates of β and α3, and equivalence of the two groups', () => {
    const alpha1: Vector = [1, 2, 1];
    const alpha2: Vector = [2, 1, 0];
    const alpha3: Vector = [1, 0, 1];
    const beta: Vector = [1, 3, 3];
    const betaCoordinates = coordinatesInBasis(beta, [alpha1, alpha2, alpha3]);
    expect(betaCoordinates.ok).toBe(true);
    expectNumbers(betaCoordinates.coordinates, [2, -1, 1]);
    const alpha3Coordinates = coordinatesInBasis(alpha3, [alpha1, alpha2, beta]);
    expect(alpha3Coordinates.ok).toBe(true);
    expectNumbers(alpha3Coordinates.coordinates, [-2, 1, 1]);
    expect(multiField('ch3-exam-k2', 'beta-coord')).toEqual([2, -1, 1]);
    expect(multiField('ch3-exam-k2', 'alpha3-coord')).toEqual([-2, 1, 1]);
    expect(rankOfVectors([alpha1, alpha2, alpha3])).toBe(3);
    expect(rankOfVectors([alpha1, alpha2, beta])).toBe(3);
    expect(numericField('ch3-exam-k2', 'equiv')).toBe(1);
  });

  it('K3: dim W = 2, β is outside W, and γ has coordinates (2,-1)', () => {
    const alpha1: Vector = [1, 1, 0];
    const alpha2: Vector = [0, 1, 1];
    const alpha3: Vector = [1, 2, 1];
    expect(rankOfVectors([alpha1, alpha2, alpha3])).toBe(2);
    expect(vectorEqual(alpha3, add(alpha1, alpha2), 1e-9)).toBe(true);
    const beta = [2, 1, 1];
    const betaCoordinates = coordinatesInBasis(beta, [alpha1, alpha2]);
    expect(betaCoordinates.ok).toBe(false);
    expect(betaCoordinates.reason).toBe('not-in-span');
    const gammaCoordinates = coordinatesInBasis([2, 1, -1], [alpha1, alpha2]);
    expect(gammaCoordinates.ok).toBe(true);
    expectNumbers(gammaCoordinates.coordinates, [2, -1]);
    expect(numericField('ch3-exam-k3', 'dim')).toBe(2);
    expect(numericField('ch3-exam-k3', 'member')).toBe(0);
    expect(multiField('ch3-exam-k3', 'gamma-coord')).toEqual([2, -1]);
  });

  it('K4: Gram–Schmidt on the given basis produces the designed β2 and β3', () => {
    const vectors: Vector[] = [
      [1, 1, 0],
      [1, 0, 1],
      [1, 1, 1],
    ];
    const result = gramSchmidt(vectors);
    expect(result.independent).toBe(true);
    expectNumbers(result.steps[1].orthogonal, [1 / 2, -1 / 2, 1]);
    expectNumbers(result.steps[2].orthogonal, [-1 / 3, 1 / 3, 1 / 3]);
    expect(multiField('ch3-exam-k4', 'beta2')).toEqual([1 / 2, -1 / 2, 1]);
    expect(multiField('ch3-exam-k4', 'beta3')).toEqual([-1 / 3, 1 / 3, 1 / 3]);
    expect(
      result.steps[1].orthogonal.reduce(
        (sum, value, index) => sum + value * result.steps[0].orthogonal[index],
        0,
      ),
    ).toBeCloseTo(0, 9);
    expect(
      result.steps[2].orthogonal.reduce(
        (sum, value, index) => sum + value * result.steps[1].orthogonal[index],
        0,
      ),
    ).toBeCloseTo(0, 9);
  });
});

describe('chapter 3 exam — comprehensive answers', () => {
  it('Z1: determinant factorization, ranks at a=1/a=-2, and the relation (1,1,1)', () => {
    const vectorsAt = (a: number): Vector[] => [
      [1, 1, a],
      [1, a, 1],
      [a, 1, 1],
    ];
    for (const a of [-3, -2, -1, 0, 1, 2, 3]) {
      const det = determinant(vectorsToMatrix(vectorsAt(a), true));
      expect(det).toBeCloseTo(-((a - 1) ** 2) * (a + 2), 9);
    }
    expect(rankOfVectors(vectorsAt(1))).toBe(1);
    expect(rankOfVectors(vectorsAt(-2))).toBe(2);
    expect(rankOfVectors(vectorsAt(0))).toBe(3);
    const relation = [1, 1, 1];
    expect(
      vectorEqual(linearCombination(vectorsAt(-2), relation), [0, 0, 0], 1e-9),
    ).toBe(true);
    expect(numericField('ch3-exam-z1', 'rank-a1')).toBe(1);
    expect(numericField('ch3-exam-z1', 'rank-am2')).toBe(2);
    expect(matrixField('ch3-exam-z1', 'relation')).toEqual([[1], [1], [1]]);
    const question = examQuestion('ch3-exam-z1');
    expect(question.type === 'comprehensive' && question.selfPoints).toBe(5);
    expect(question.type === 'comprehensive' && question.rubric.length).toBeGreaterThanOrEqual(3);
  });

  it('Z2: β group is independent, equivalent to the α group, and x has coordinates (1,2,3)', () => {
    const alpha1: Vector = [1, 0, 0];
    const alpha2: Vector = [0, 1, 0];
    const alpha3: Vector = [0, 0, 1];
    const beta1 = add(alpha1, alpha2);
    const beta2 = add(alpha2, alpha3);
    const beta3 = add(alpha3, alpha1);
    expect(rankOfVectors([beta1, beta2, beta3])).toBe(3);
    const coordinates = coordinatesInBasis([4, 3, 5], [beta1, beta2, beta3]);
    expect(coordinates.ok).toBe(true);
    expectNumbers(coordinates.coordinates, [1, 2, 3]);
    // β group can be represented by the standard basis, and the standard basis
    // can be represented by the β group: the two groups are equivalent.
    for (const beta of [beta1, beta2, beta3] as Vector[]) {
      expect(coordinatesInBasis(beta, [alpha1, alpha2, alpha3]).ok).toBe(true);
    }
    for (const alpha of [alpha1, alpha2, alpha3] as Vector[]) {
      expect(coordinatesInBasis(alpha, [beta1, beta2, beta3]).ok).toBe(true);
    }
    expect(numericField('ch3-exam-z2', 'indep')).toBe(1);
    expect(multiField('ch3-exam-z2', 'x-coord')).toEqual([1, 2, 3]);
    const question = examQuestion('ch3-exam-z2');
    expect(question.type === 'comprehensive' && question.selfPoints).toBe(5);
    expect(question.type === 'comprehensive' && question.rubric.length).toBeGreaterThanOrEqual(3);
  });
});

/* ============================================================== practice */

describe('chapter 3 practice — structure and coverage', () => {
  it('has five layers with 4/4/4/3/2 auto questions and 0/0/0/1/2 written tasks', () => {
    expect(PRACTICE_LAYERS.map((layer) => layer.code)).toEqual(['L1', 'L2', 'L3', 'L4', 'L5']);
    expect(PRACTICE_LAYERS.map((layer) => layer.questions.length)).toEqual([4, 4, 4, 3, 2]);
    expect(PRACTICE_LAYERS.map((layer) => layer.written.length)).toEqual([0, 0, 0, 1, 2]);
    expect(allPracticeQuestions).toHaveLength(17);
    expect(allWritten).toHaveLength(3);
    const ids = [
      ...allPracticeQuestions.map((question) => question.id),
      ...allWritten.map((question) => question.id),
    ];
    expect(new Set(ids).size).toBe(20);
    for (const id of ids) expect(id.startsWith('ch3-practice-')).toBe(true);
  });

  it('covers all eight question types, including matrix, expression, multiNumeric and order', () => {
    const types = new Set(allPracticeQuestions.map((question) => question.type));
    expect(types.size).toBeGreaterThanOrEqual(7);
    for (const type of [
      'single',
      'multiple',
      'boolean',
      'numeric',
      'expression',
      'multiNumeric',
      'matrix',
      'order',
    ]) {
      expect(types.has(type as Question['type'])).toBe(true);
    }
    expect(allPracticeQuestions.filter((question) => question.type === 'matrix').length).toBeGreaterThanOrEqual(1);
    expect(allPracticeQuestions.filter((question) => question.type === 'expression').length).toBeGreaterThanOrEqual(1);
  });

  it('gives every question a layer tag, explanation and pitfall; written tasks have complete fields', () => {
    for (const layer of PRACTICE_LAYERS) {
      for (const question of layer.questions) {
        expect(question.layer).toBe(layer.code);
        expect(question.tag).toBeTruthy();
        expect(question.prompt).toBeTruthy();
        expect(question.explanation).toBeTruthy();
        expect(question.pitfall).toBeTruthy();
      }
      for (const question of layer.written) {
        expect(question.id.startsWith('ch3-practice-')).toBe(true);
        expect(question.label).toBeTruthy();
        expect(question.title).toBeTruthy();
        expect(question.prompt).toBeTruthy();
        expect(question.answer).toBeTruthy();
        expect(question.steps).toBeTruthy();
        expect(question.pitfall).toBeTruthy();
        expect(question.points).toBeGreaterThan(0);
      }
    }
    // At least two parameter/abstract written tasks are present.
    expect(allWritten.filter((question) => (question.tag ?? '').length > 0).length).toBe(3);
    expect(allWritten.filter((question) => ['参数讨论', '证明'].includes(question.tag ?? '')).length).toBeGreaterThanOrEqual(2);
  });

  it('L3-4 order question has a valid, non-trivial start order', () => {
    const question = practiceQuestion('ch3-practice-l3-4');
    if (question.type !== 'order') throw new Error('expected an order question');
    expect(question.items).toHaveLength(4);
    expect([...question.correctOrder].sort((a, b) => a - b)).toEqual([0, 1, 2, 3]);
    expect(question.startOrder).toBeTruthy();
    if (question.startOrder) {
      expect([...question.startOrder].sort((a, b) => a - b)).toEqual([0, 1, 2, 3]);
      expect(question.startOrder).not.toEqual(question.correctOrder);
    }
  });
});

describe('chapter 3 practice — auto-graded answers', () => {
  it('L1: definition, property judgments and the basis/dimension boundary', () => {
    const q1 = practiceQuestion('ch3-practice-l1-1');
    const q2 = practiceQuestion('ch3-practice-l1-2');
    const q3 = practiceQuestion('ch3-practice-l1-3');
    const q4 = practiceQuestion('ch3-practice-l1-4');
    expect(q1.type === 'single' && q1.correct).toBe(1);
    expect(q2.type === 'multiple' && q2.correct).toEqual([0, 1, 2, 3]);
    expect(q3.type === 'boolean' && q3.answer).toBe(false);
    expect(q4.type === 'single' && q4.correct).toBe(3);
  });

  it('L2: linear combination, rank, coordinates and projection compute correctly', () => {
    expect(matrixEqual(practiceMatrix('ch3-practice-l2-1'), [[2], [3], [-1]], 1e-9)).toBe(true);
    expect(practiceNumeric('ch3-practice-l2-2')).toBe(2);
    expect(matrixRank([[1, 2, 3], [2, 4, 6], [1, 1, 0]])).toBe(2);
    expect(rankOfVectors([[1, 2, 1], [2, 4, 1], [3, 6, 0]])).toBe(2);
    const coordinates = coordinatesInBasis([4, 7], [[1, 2], [2, 3]]);
    expect(coordinates.ok).toBe(true);
    expectNumbers(coordinates.coordinates, [2, 1]);
    expect(practiceMulti('ch3-practice-l2-3')).toEqual([2, 1]);
    const projected = projection([1, 2, 0], [2, 1, 0]);
    expect(projected[0]).toBeCloseTo(8 / 5, 9);
    expect(numbersMatch(practiceNumeric('ch3-practice-l2-4'), projected[0], 1e-9)).toBe(true);
  });

  it('L3: representation inequality, parameter rank, expression bound and Gram–Schmidt order', () => {
    const q1 = practiceQuestion('ch3-practice-l3-1');
    expect(q1.type === 'single' && q1.correct).toBe(0);
    expect(practiceMulti('ch3-practice-l3-2')).toEqual([2, 3]);
    const rankAt = (a: number): number =>
      rankOfVectors([[1, 2, 0], [2, 1, 1], [1, a, 1]]);
    expect(rankAt(-1)).toBe(2);
    expect(rankAt(0)).toBe(3);
    expect(practiceExpression('ch3-practice-l3-3')).toBe('n');
    expect(gradeExpression('n', 'n').correct).toBe(true);
    expect(gradeExpression('n*1', 'n').correct).toBe(true);
    expect(gradeExpression('n-1', 'n').correct).toBe(false);
    const order = practiceQuestion('ch3-practice-l3-4');
    if (order.type !== 'order') throw new Error('expected an order question');
    expect(order.correctOrder).toEqual([0, 1, 2, 3]);
    expect(order.items).toHaveLength(4);
  });

  it('L4: maximal independent set, RREF, and the three-vector Gram–Schmidt computation', () => {
    const q1 = practiceQuestion('ch3-practice-l4-1');
    expect(q1.type === 'single' && q1.correct).toBe(2);
    const vectors: Vector[] = [
      [1, 2, 0],
      [2, 4, 0],
      [0, 1, 1],
      [1, 3, 1],
    ];
    const reduced = rref(vectorsToMatrix(vectors, true)).matrix;
    expect(matrixEqual(practiceMatrix('ch3-practice-l4-2'), reduced, 1e-9)).toBe(true);
    const result = gramSchmidt([[1, 2, 0], [0, 1, 1], [1, 1, 1]]);
    expectNumbers(result.steps[1].orthogonal, [-2 / 5, 1 / 5, 1]);
    expectNumbers(result.steps[2].orthogonal, [2 / 3, -1 / 3, 1 / 3]);
    expect(practiceMulti('ch3-practice-l4-3')).toEqual([-0.4, 0.2, 1, 1 / 3]);
    expect(practiceMulti('ch3-practice-l4-3')[3]).toBeCloseTo(result.steps[2].orthogonal[2], 9);
  });

  it('L5: the rank upper bound n and the abstract multiple-choice statements', () => {
    expect(practiceExpression('ch3-practice-l5-1')).toBe('n');
    expect(gradeExpression('n', 'n').correct).toBe(true);
    expect(gradeExpression('n-1', 'n').correct).toBe(false);
    // Five vectors in R^3 have rank at most 3, while the rank can still equal 3.
    const five: Vector[] = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
      [1, 1, 0],
      [2, 3, 5],
    ];
    expect(rankOfVectors(five)).toBe(3);
    const q2 = practiceQuestion('ch3-practice-l5-2');
    expect(q2.type === 'multiple' && q2.correct).toEqual([0, 1, 2, 3]);
  });
});

describe('chapter 3 practice — written tasks and their mathematics', () => {
  it('contains the parameter-discussion task and two L5 proof tasks', () => {
    const l4 = PRACTICE_LAYERS.find((layer) => layer.code === 'L4')!;
    const l5 = PRACTICE_LAYERS.find((layer) => layer.code === 'L5')!;
    expect(l4.written.map((question) => question.id)).toEqual(['ch3-practice-l4-written']);
    expect(l5.written.map((question) => question.id)).toEqual([
      'ch3-practice-l5-written-1',
      'ch3-practice-l5-written-2',
    ]);
  });

  it('L4 written: the parameter matrix is singular exactly at a = 2 with rank 2', () => {
    const matrixAt = (a: number): Matrix => [
      [1, 1, a],
      [1, 0, 1],
      [0, 1, 1],
    ];
    for (const a of [-1, 0, 1, 3]) {
      expect(determinant(matrixAt(a))).toBeCloseTo(a - 2, 9);
      expect(matrixRank(matrixAt(a))).toBe(3);
    }
    expect(determinant(matrixAt(2))).toBeCloseTo(0, 9);
    expect(matrixRank(matrixAt(2))).toBe(2);
  });

  it('L5 written 1: a group represented by another group has no larger rank', () => {
    const second: Vector[] = [
      [1, 2, 0],
      [2, 1, 1],
      [1, 1, 1],
    ];
    const coefficientRows: Vector[] = [
      [1, 0, 0],
      [1, 1, 0],
      [0, -1, 1],
      [2, 1, 1],
    ];
    const first = coefficientRows.map((coefficients) =>
      linearCombination(second, coefficients),
    );
    expect(rankOfVectors(first)).toBeLessThanOrEqual(rankOfVectors(second));
  });

  it('L5 written 2: Gram–Schmidt preserves rank and keeps the same span', () => {
    const original: Vector[] = [
      [1, 2, 0],
      [0, 1, 1],
      [1, 1, 1],
    ];
    const result = gramSchmidt(original);
    expect(result.rank).toBe(rankOfVectors(original));
    expect(result.rank).toBe(3);
    // Every original vector lies in the span of the orthogonal set.
    for (const vector of original) {
      expect(coordinatesInBasis(vector, result.orthogonal).ok).toBe(true);
    }
    // Every orthogonal vector lies in the span of the original set.
    for (const vector of result.orthogonal) {
      expect(coordinatesInBasis(vector, original).ok).toBe(true);
    }
    // The orthogonal vectors are pairwise orthogonal and nonzero.
    for (let i = 0; i < result.orthogonal.length; i += 1) {
      for (let j = i + 1; j < result.orthogonal.length; j += 1) {
        const dot = result.orthogonal[i].reduce(
          (sum, value, index) => sum + value * result.orthogonal[j][index],
          0,
        );
        expect(dot).toBeCloseTo(0, 9);
      }
    }
  });
});

/* ==================================================== scope and originality */

describe('chapter 3 — scope and originality checks', () => {
  it('does not use vocabulary that belongs to chapters 4 or 5', () => {
    const text = collectText([EXAM3, PRACTICE_LAYERS]).join(' ');
    for (const word of [
      '特征值',
      '特征向量',
      '二次型',
      '相似矩阵',
      '对角化',
      '实对称矩阵',
      '基础解系',
      '通解',
      '过渡矩阵',
      '基变换',
      '解空间',
      '线性方程组',
      '正交矩阵',
    ]) {
      expect(text).not.toContain(word);
    }
  });

  it('does not copy the known midterm/exam problem strings from earlier chapters', () => {
    const text = collectText([EXAM3, PRACTICE_LAYERS]).join(' ');
    for (const phrase of [
      'AB=2A+3B',
      'AP=PB',
      'A^{T}A=9E',
      'A^{T}A=4E',
      'AB=3A+5B',
      'AB=2A+B',
      '|A^*|',
    ]) {
      expect(text).not.toContain(phrase);
    }
  });

  it('uses original vector groups and matrices rather than the chapter-2 setups', () => {
    const text = collectText([EXAM3, PRACTICE_LAYERS]).join(' ');
    // The chapter-2 exam's distinctive matrix and product expressions.
    for (const phrase of [
      '134782695',
      '\\begin{pmatrix}4&1\\\\3&1\\end{pmatrix}',
      'A^{T}A=9E',
    ]) {
      expect(text).not.toContain(phrase);
    }
    // Every question id is explicitly scoped to chapter 3.
    expect(allExamQuestions.every((question) => question.id.startsWith('ch3-exam-'))).toBe(true);
    expect(
      [...allPracticeQuestions, ...allWritten].every((question) =>
        question.id.startsWith('ch3-practice-'),
      ),
    ).toBe(true);
  });
});
